import express from 'express';

const router = express.Router();

let subjects = [
  { id: 1, nom: 'Big Data', code: 'BD101' },
  { id: 2, nom: 'Business Intelligence', code: 'BI102' },
  { id: 3, nom: 'Architecture Web', code: 'AW103' }
];

router.get('/', (req, res) => {
  res.json(subjects);
});

router.get('/:id', (req, res) => {
  const subject = subjects.find(s => s.id === Number(req.params.id));
  if (!subject) {
    return res.status(404).json({ error: `Matière ID ${req.params.id} introuvable.` });
  }
  res.json(subject);
});

router.post('/', (req, res) => {
  const { nom, code } = req.body;
  if (!nom || !code) {
    return res.status(400).json({ error: "Les champs 'nom' et 'code' sont obligatoires." });
  }
  const newSubject = { id: subjects.length + 1, nom, code };
  subjects.push(newSubject);
  res.status(201).json(newSubject);
});

export default router;