import { Teacher } from '../models/Teacher.js';
export class TeacherService{

    constructor(teachers = []){
       
        this.teachers = [...teachers];
    }
   /* create(teacher){
        this.teachers.push(teacher);
    }*/

    findAll(){
        return[...this.teachers];
    }
    findById(id){
        return this.teachers.find(t => t.id === id);
    }
    findByOffice(bureau) {
    return this.teachers.filter(
      t => t.bureau?.toLowerCase() === bureau.toLowerCase()
    );
  }
    count(){
        return this.teachers.length;
    }
 // POST : Créer et ajouter un enseignant
  create({ nom, prenom, email, bureau = null }) {
    const nextId = this.teachers.length > 0
      ? Math.max(...this.teachers.map(t => t.id)) + 1
      : 1;

    const newTeacher = new Teacher(nextId, nom, prenom, email, bureau);
    this.teachers.push(newTeacher);
    return newTeacher;
  }

  // PUT : Mettre à jour un enseignant existant
  update(id, updatedData) {
    const index = this.teachers.findIndex(t => t.id === Number(id));
    if (index === -1) return null;

    const current = this.teachers[index];
    const updatedTeacher = new Teacher(
      current.id,
      updatedData.nom ?? current.nom,
      updatedData.prenom ?? current.prenom,
      updatedData.email ?? current.email,
      updatedData.bureau !== undefined ? updatedData.bureau : current.bureau
    );

    this.teachers[index] = updatedTeacher;
    return updatedTeacher;
  }
  // DELETE : Supprimer un enseignant
  delete(id) {
    const index = this.teachers.findIndex(t => t.id === Number(id));
    if (index === -1) return null;

    const [deleted] = this.teachers.splice(index, 1);
    return deleted;
  }
}