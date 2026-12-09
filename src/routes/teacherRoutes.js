import { TeacherService } from '../services/TeacherService.js';
import express from 'express';
import { initialTeachers} from '../data/teachers.js';

const router = express.Router();
const teacherService = new TeacherService(initialTeachers);

// Route GET /teachers (avec gestion optionnelle de ?bureau=B105)
router.get('/', (req, res) => {
    const { bureau} = req.query;
    if(bureau){
        const filtered = teacherService.findByOffice(bureau);
        return res.json(filtered);
    }
    res.json(teacherService.findAll());
});
// Route GET /teachers/:id
router.get('/:id', (req, res) => {
  const teacher = teacherService.findById(Number(req.params.id));

  if (!teacher) {
    return res.status(404).json({
      error: `Enseignant avec l'ID ${req.params.id} introuvable.`
    });
  }

  res.json(teacher);
});
// POST /teachers
router.post('/', (req, res) => {
  const { nom, prenom, email, bureau } = req.body;

  if (!nom || !prenom || !email) {
    return res.status(400).json({
      error: "Les champs 'nom', 'prenom' et 'email' sont obligatoires."
    });
  }

  const created = teacherService.create({ nom, prenom, email, bureau });
  res.status(201).json(created);
});

// PUT /teachers/:id
router.put('/:id', (req, res) => {
  const updated = teacherService.update(req.params.id, req.body);

  if (!updated) {
    return res.status(404).json({ error: `Enseignant ID ${req.params.id} introuvable.` });
  }

  res.json(updated);
});

// DELETE /teachers/:id
router.delete('/:id', (req, res) => {
  const deleted = teacherService.delete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: `Enseignant ID ${req.params.id} introuvable.` });
  }

  res.json({
    message: "Enseignant supprimé avec succès.",
    teacher: deleted
  });
});
export default router;