import express from 'express';
import { TeacherService } from '../services/TeacherService.js';

const router = express.Router();
const teacherService = new TeacherService();

// GET /teachers (supporte ?bureau=B105 et ?sort=nom)
router.get('/', async (req, res) => {
  try {
    const { bureau, sort } = req.query;
    const teachers = await teacherService.getAllTeachers({ bureau, sort });
    res.json(teachers);
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message || "Internal Server Error" });
  }
});

// GET /teachers/:id
router.get('/:id', async (req, res) => {
  try {
    const teacher = await teacherService.getTeacherById(req.params.id);
    res.json(teacher);
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message || "Internal Server Error" });
  }
});

// POST /teachers
router.post('/', async (req, res) => {
  try {
    const created = await teacherService.createTeacher(req.body || {});
    res.status(201).json(created);
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message || "Internal Server Error" });
  }
});

// PUT /teachers/:id
router.put('/:id', async (req, res) => {
  try {
    const updated = await teacherService.updateTeacher(req.params.id, req.body || {});
    res.json(updated);
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message || "Internal Server Error" });
  }
});

// DELETE /teachers/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await teacherService.deleteTeacher(req.params.id);
    res.json({
      message: "Enseignant supprimé avec succès.",
      teacher: deleted
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message || "Internal Server Error" });
  }
});

export default router;