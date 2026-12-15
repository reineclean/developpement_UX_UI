import { authService } from './authService.js';

export function checkAuth(req, res, next) {
  const authorization = req.get('authorization');
  const match = authorization?.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({ error: 'Authentification requise.' });
  }

  const user = authService.verifyToken(match[1]);

  if (!user) {
    return res.status(401).json({ error: 'Token invalide ou expiré.' });
  }

  req.auth = user;
  return next();
}

export function checkRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.auth) {
      return res.status(401).json({ error: 'Authentification requise.' });
    }

    if (!allowedRoles.includes(req.auth.role)) {
      return res.status(403).json({ error: 'Accès interdit pour ce rôle.' });
    }

    return next();
  };
}
