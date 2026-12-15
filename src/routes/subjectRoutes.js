import express from 'express';
import { SubjectRepository } from '../repositories/SubjectRepository.js';
import { checkAuth, checkRole } from '../auth/authMiddleware.js';

const router = express.Router();
const subjectRepository = new SubjectRepository();

function sendError(res, error) {
  if (error.code === 11000) {
    return res.status(409).json({
      error: 'Ce code de matière existe déjà.'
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
    const subjects = await subjectRepository.findAll();
    return res.json(subjects);
  } catch (error) {
    return sendError(res, error);
  }
});

router.get('/:id', checkAuth, async (req, res) => {
  try {
    const subject = await subjectRepository.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ error: 'Matière introuvable.' });
    }

    return res.json(subject);
  } catch (error) {
    return sendError(res, error);
  }
});

router.post('/', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const { code, title, hours, teacherId, description } = req.body || {};

    if (
      !code ||
      !title ||
      hours === undefined ||
      hours === null ||
      !teacherId
    ) {
      return res.status(400).json({
        error: "Les champs 'code', 'title', 'hours' et 'teacherId' sont obligatoires."
      });
    }

    const created = await subjectRepository.create({
      code,
      title,
      hours,
      teacherId,
      description
    });

    return res.status(201).json(created);
  } catch (error) {
    return sendError(res, error);
  }
});

router.put('/:id', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const updated = await subjectRepository.update(
      req.params.id,
      req.body || {}
    );

    if (!updated) {
      return res.status(404).json({ error: 'Matière introuvable.' });
    }

    return res.json(updated);
  } catch (error) {
    return sendError(res, error);
  }
});

router.delete('/:id', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const deleted = await subjectRepository.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Matière introuvable.' });
    }

    return res.json({
      message: 'Matière supprimée.',
      subject: deleted
    });
  } catch (error) {
    return sendError(res, error);
  }
});

export default router;
/*import express from 'express';
import { SubjectRepository } from '../repositories/SubjectRepository.js';

const router = express.Router();
const subjectRepo = new SubjectRepository();

router.get('/', async (req, res) => {
  try {
    const subjects = await subjectRepo.findAll();
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const subject = await subjectRepo.findById(req.params.id);
    if (!subject) return res.status(404).json({ error: "Subject Not Found" });
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post('/', async (req, res) => {
  try {
    const { code, title, hours, teacherId, description } = req.body || {};
    if (!code || !title || !hours || !teacherId) {
      return res.status(400).json({
        error: "Les champs 'code', 'title', 'hours' et 'teacherId' sont obligatoires."
      });
    }
    const created = await subjectRepo.create({ code, title, hours, teacherId, description });
    res.status(201).json(created);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: "Ce code de matière existe déjà." });
    }
    if (error.code === 'P2003') {
      return res.status(400).json({ error: "L'enseignant (teacherId) spécifié n'existe pas." });
    }
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await subjectRepo.update(req.params.id, req.body || {});
    res.json(updated);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: "Subject Not Found" });
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await subjectRepo.delete(req.params.id);
    res.json({ message: "Matière supprimée.", subject: deleted });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: "Subject Not Found" });
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
*/