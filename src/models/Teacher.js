import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true
    },
    prenom: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^\S+@\S+\.\S+$/
    },
    bureau: {
      type: String,
      default: null,
      trim: true
    }
  },
  {
    timestamps: true,
    collection: 'teachers'
  }
);

const Teacher = mongoose.model('Teacher', teacherSchema);

export default Teacher;
/*export class Teacher{
    constructor(id , nom, prenom, email, bureau, telephone){
        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.bureau = bureau;
        this.telephone = telephone;
    }
    display(){
        const {nom, prenom, email, bureau, telephone} = this;
        console.log(`Teacher: ${nom} ${prenom} ${email} ${bureau} ${telephone ?? "non enrégistrer"}`);
    }
}*/