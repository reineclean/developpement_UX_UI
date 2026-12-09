export class Teacher{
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
}