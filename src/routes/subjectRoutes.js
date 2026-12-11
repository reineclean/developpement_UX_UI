import express from 'express';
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