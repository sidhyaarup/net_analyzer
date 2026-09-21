/**
 * Simple token-based auth middleware.
 * Validates a Bearer token from the Authorization header.
 * In production, replace with real JWT verification.
 */
const { store } = require('../data/seed');

function requireAuth(req, res, next) {
  const header = req.headers['authorization'];
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'Missing or invalid Authorization header.' });
  }

  const token = header.slice(7);
  const session = store.sessions[token];
  if (!session) {
    return res.status(401).json({ ok: false, error: 'Invalid or expired token.' });
  }

  req.user = session.user;
  next();
}

module.exports = { requireAuth };
