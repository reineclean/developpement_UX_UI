import express from 'express';
import { MessageRepository } from '../repositories/MessageRepository.js';
import { checkAuth, checkRole } from '../auth/authMiddleware.js';

const router = express.Router();
const messageRepository = new MessageRepository();

function sendError(res, error) {
  if (error.code === 11000) {
    return res.status(409).json({
      error: 'Un document avec ces données existe déjà.'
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
    const messages = await messageRepository.findAll();
    return res.json(messages);
  } catch (error) {
    return sendError(res, error);
  }
});

router.get('/:id', checkAuth, async (req, res) => {
  try {
    const message = await messageRepository.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ error: 'Message introuvable.' });
    }

    return res.json(message);
  } catch (error) {
    return sendError(res, error);
  }
});

router.post('/', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const { title, content, teacherId, subjectId } = req.body || {};

    if (!title || !content) {
      return res.status(400).json({
        error: "Les champs 'title' et 'content' sont obligatoires."
      });
    }

    const created = await messageRepository.create({
      title,
      content,
      teacherId,
      subjectId
    });

    return res.status(201).json(created);
  } catch (error) {
    return sendError(res, error);
  }
});

router.put('/:id', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const updated = await messageRepository.update(
      req.params.id,
      req.body || {}
    );

    if (!updated) {
      return res.status(404).json({ error: 'Message introuvable.' });
    }

    return res.json(updated);
  } catch (error) {
    return sendError(res, error);
  }
});

router.delete('/:id', checkAuth, checkRole('ADMIN'), async (req, res) => {
  try {
    const deleted = await messageRepository.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Message introuvable.' });
    }

    return res.json({
      message: 'Message supprimé.',
      data: deleted
    });
  } catch (error) {
    return sendError(res, error);
  }
});

export default router;
/*import express from 'express';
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
*/