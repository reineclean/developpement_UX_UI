import express from 'express';
import { TeacherService } from '../services/TeacherService.js';
import { checkAuth, checkRole } from '../auth/authMiddleware.js';

const router = express.Router();
const teacherService = new TeacherService();

function sendError(res, error) {
  if (error.code === 11000) {
    return res.status(409).json({
      error: 'Cette adresse email est déjà utilisée.'
    });
  }

  if (error.statusCode) {
    return res.status(error.statusCode).json({ error: error.message });
  }

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }

  return res.status(500).json({ error: 'Internal Server Error' });
}

router.get('/', checkAuth, async (req, res) => {
  try {
    const { bureau, sort } = req.query;
    const teachers = await teacherService.getAllTeachers({ bureau, sort });
    return res.json(teachers);
  } catch (error) {
    return sendError(res, error);
  }
});

router.get('/:id', checkAuth, async (req, res) => {
  try {
    const teacher = await teacherService.getTeacherById(req.params.id);
    return res.json(teacher);
  } catch (error) {
    return sendError(res, error);
  }
});

router.post('/', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const created = await teacherService.createTeacher(req.body || {});
    return res.status(201).json(created);
  } catch (error) {
    return sendError(res, error);
  }
});

router.put('/:id', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const updated = await teacherService.updateTeacher(
      req.params.id,
      req.body || {}
    );
    return res.json(updated);
  } catch (error) {
    return sendError(res, error);
  }
});

router.delete('/:id', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const deleted = await teacherService.deleteTeacher(req.params.id);
    return res.json({
      message: 'Enseignant supprimé avec succès.',
      teacher: deleted
    });
  } catch (error) {
    return sendError(res, error);
  }
});

export default router;
