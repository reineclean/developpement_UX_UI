import { TeacherRepository } from '../repositories/TeacherRepository.js';

export class TeacherService {
  constructor() {
    this.teacherRepository = new TeacherRepository();
  }

  async getAllTeachers(filters) {
    return await this.teacherRepository.findAll(filters);
  }

  async getTeacherById(id) {
    if (isNaN(Number(id))) {
      const error = new Error("L'identifiant doit être un nombre valide.");
      error.statusCode = 400;
      throw error;
    }

    const teacher = await this.teacherRepository.findById(id);
    if (!teacher) {
      const error = new Error("Teacher Not Found");
      error.statusCode = 404;
      throw error;
    }
    return teacher;
  }

  async createTeacher({ nom, prenom, email, bureau = null }) {
    if (!nom || !prenom || !email) {
      const error = new Error("Les champs 'nom', 'prenom' et 'email' sont obligatoires.");
      error.statusCode = 400;
      throw error;
    }

    const existing = await this.teacherRepository.findByEmail(email);
    if (existing) {
      const error = new Error(`Un enseignant utilise déjà l'email ${email}.`);
      error.statusCode = 409;
      throw error;
    }

    return await this.teacherRepository.create({ nom, prenom, email, bureau });
  }

  async updateTeacher(id, data) {
    await this.getTeacherById(id);

    if (data.email) {
      const existing = await this.teacherRepository.findByEmail(data.email);
      if (existing && existing.id !== Number(id)) {
        const error = new Error(`L'email ${data.email} est déjà utilisé par un autre enseignant.`);
        error.statusCode = 409;
        throw error;
      }
    }

    return await this.teacherRepository.update(id, {
      ...(data.nom && { nom: data.nom }),
      ...(data.prenom && { prenom: data.prenom }),
      ...(data.email && { email: data.email }),
      ...(data.bureau !== undefined && { bureau: data.bureau })
    });
  }

  async deleteTeacher(id) {
    await this.getTeacherById(id);
    return await this.teacherRepository.delete(id);
  }
}