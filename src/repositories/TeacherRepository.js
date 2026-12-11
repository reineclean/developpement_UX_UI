import { prisma } from '../utils/prisma.js';

export class TeacherRepository {
  async findAll({ bureau, sort } = {}) {
    const where = bureau ? { bureau } : {};
    const allowedSortFields = ['id', 'nom', 'prenom', 'email', 'bureau', 'createdAt'];
    const orderBy = sort && allowedSortFields.includes(sort)
      ? { [sort]: 'asc' }
      : { id: 'asc' };

    return await prisma.teacher.findMany({
      where,
      orderBy,
      include: { subjects: true } // Inclut les matières associées
    });
  }

  async findById(id) {
    return await prisma.teacher.findUnique({
      where: { id: Number(id) },
      include: { subjects: true }
    });
  }

  async findByEmail(email) {
    return await prisma.teacher.findUnique({
      where: { email }
    });
  }

  async findByOffice(bureau) {
    return await prisma.teacher.findMany({
      where: { bureau }
    });
  }

  async create(data) {
    return await prisma.teacher.create({
      data
    });
  }

  async update(id, data) {
    return await prisma.teacher.update({
      where: { id: Number(id) },
      data
    });
  }

  async delete(id) {
    return await prisma.teacher.delete({
      where: { id: Number(id) }
    });
  }
}