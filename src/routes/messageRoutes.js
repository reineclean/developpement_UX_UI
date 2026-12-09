import express from 'express';

const router = express.Router();

let messages = [
  { id: 1, auteur: 'Dupont', contenu: 'Réunion pédagogique demain à 10h.' },
  { id: 2, auteur: 'Martin', contenu: 'Les notes sont saisies.' }
];

router.get('/', (req, res) => {
  res.json(messages);
});

router.post('/', (req, res) => {
  const { auteur, contenu } = req.body;
  if (!auteur || !contenu) {
    return res.status(400).json({ error: "Les champs 'auteur' et 'contenu' sont obligatoires." });
  }
  const newMessage = { id: messages.length + 1, auteur, contenu };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

export default router;