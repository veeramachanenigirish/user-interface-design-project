import jwt from 'jsonwebtoken';
import { findUserById } from '../db.js';

const COOKIE_NAME = 'dreammap_token';

function getSecret() {
  return process.env.JWT_SECRET || 'dreammap-dev-secret-do-not-use-in-prod';
}

export function setAuthCookie(res, userId) {
  const token = jwt.sign({ sub: userId }, getSecret(), { expiresIn: '7d' });
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
  });
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required. Please sign in.' });
    }
    const payload = jwt.verify(token, getSecret());
    const user = await findUserById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: 'Session expired. Please sign in again.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (token) {
      const payload = jwt.verify(token, getSecret());
      const user = await findUserById(payload.sub);
      if (user) req.user = user;
    }
  } catch {
    // ignore invalid optional token
  }
  next();
}
