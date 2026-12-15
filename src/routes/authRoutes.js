import express from 'express';
import { authService } from '../auth/authService.js';
import { checkAuth } from '../auth/authMiddleware.js';
import { Logger } from '../utils/Logger.js';

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return res.status(400).json({
      error: "Les champs 'email' et 'password' sont obligatoires."
    });
  }

  let session;

  try {
    session = authService.login(email, password);
  } catch (error) {
    Logger.error(`Échec de génération du token : ${error.message}`);
    return res.status(500).json({ error: 'Erreur interne du serveur.' });
  }

  if (!session) {
    return res.status(401).json({ error: 'Identifiants invalides.' });
  }

  return res.status(200).json({
    message: 'Connexion autorisée',
    ...session
  });
});

router.get('/status', (req, res) => {
  const authorization = req.get('authorization');
  const match = authorization?.match(/^Bearer\s+(\S+)$/i);
  const session = match ? authService.verifyToken(match[1]) : null;

  return res.json({
    authenticated: Boolean(session),
    user: session
      ? {
          id: session.id,
          email: session.email,
          role: session.role
        }
      : null
  });
});

router.post('/logout', checkAuth, (req, res) => {
  authService.logout(req.auth.jti, req.auth.exp);
  return res.json({ message: 'Déconnexion réussie.' });
});

router.get('/profile', checkAuth, (req, res) => {
  const { id, email, role } = req.auth;
  return res.json({ id, email, role });
});

export default router;
