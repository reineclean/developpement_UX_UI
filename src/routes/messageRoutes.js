import express from 'express';
import { MessageRepository } from '../repositories/MessageRepository.js';

const router = express.Router();
const messageRepo = new MessageRepository();

router.get('/', async (req, res) => {
  try {
    const messages = await messageRepo.findAll();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const message = await messageRepo.findById(req.params.id);
    if (!message) return res.status(404).json({ error: "Message Not Found" });
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, content, teacherId, subjectId } = req.body || {};
    if (!title || !content) {
      return res.status(400).json({ error: "Les champs 'title' et 'content' sont obligatoires." });
    }
    const created = await messageRepo.create({ title, content, teacherId, subjectId });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await messageRepo.delete(req.params.id);
    res.json({ message: "Message supprimé.", data: deleted });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: "Message Not Found" });
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;