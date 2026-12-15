import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';

const demoUsers = [
  {
    id: '1',
    email: 'admin@tmp.fr',
    password: 'secret',
    role: 'ADMIN'
  },
  {
    id: '2',
    email: 'user@tmp.fr',
    password: 'usersecret',
    role: 'USER'
  }
];

const revokedTokens = new Map();
const tokenLifetimeSeconds = 15 * 60;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET doit contenir au moins 32 caractères.');
  }

  return secret;
}

function removeExpiredRevocations() {
  const now = Math.floor(Date.now() / 1000);

  for (const [tokenId, expiresAt] of revokedTokens) {
    if (expiresAt <= now) {
      revokedTokens.delete(tokenId);
    }
  }
}

export function validateJwtConfig() {
  getJwtSecret();
}

export class AuthService {
  login(email, password) {
    if (typeof email !== 'string' || typeof password !== 'string') {
      return null;
    }

    const user = demoUsers.find(
      (candidate) =>
        candidate.email === email.trim().toLowerCase() &&
        candidate.password === password
    );

    if (!user) {
      return null;
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        jti: randomUUID()
      },
      getJwtSecret(),
      { expiresIn: tokenLifetimeSeconds }
    );

    return {
      token,
      expiresIn: tokenLifetimeSeconds,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    };
  }

  verifyToken(token) {
    let payload;

    try {
      payload = jwt.verify(token, getJwtSecret());
    } catch (error) {
      if (
        error.name === 'JsonWebTokenError' ||
        error.name === 'TokenExpiredError' ||
        error.name === 'NotBeforeError'
      ) {
        return null;
      }

      throw error;
    }

    if (
      typeof payload !== 'object' ||
      !payload.jti ||
      typeof payload.exp !== 'number'
    ) {
      return null;
    }

    removeExpiredRevocations();

    if (revokedTokens.has(payload.jti)) {
      return null;
    }

    return {
      id: payload.id,
      email: payload.email,
      role: payload.role,
      jti: payload.jti,
      exp: payload.exp
    };
  }

  logout(tokenId, expiresAt) {
    if (!tokenId || typeof expiresAt !== 'number') {
      return false;
    }

    removeExpiredRevocations();
    revokedTokens.set(tokenId, expiresAt);
    return true;
  }
}

export const authService = new AuthService();
