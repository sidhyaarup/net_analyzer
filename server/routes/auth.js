/**
 * POST /api/auth/login  — Authenticate user and return a session token
 * POST /api/auth/signup — Register a new user and return a session token
 * GET  /api/auth/me     — Return current user profile (requires Bearer token)
 * POST /api/auth/logout — Invalidate session token
 */

const express = require('express');
const router = express.Router();
const { store } = require('../data/seed');
const { v4: uuidv4 } = require('uuid');
const { requireAuth } = require('../middleware/auth');

// ─── POST /api/auth/login ─────────────────────────────────────────────────

router.post('/login', (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      const err = new Error('email and password are required.');
      err.status = 400;
      return next(err);
    }

    const user = store.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === password
    );

    if (!user) {
      const err = new Error('Invalid email or password.');
      err.status = 401;
      return next(err);
    }

    const token = uuidv4();
    store.sessions[token] = { user, createdAt: new Date().toISOString() };

    const { passwordHash, ...safeUser } = user;
    res.json({ ok: true, token, user: safeUser });
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/signup ────────────────────────────────────────────────

router.post('/signup', (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      const err = new Error('name, email, and password are required.');
      err.status = 400;
      return next(err);
    }

    const existing = store.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      const err = new Error('An account with that email already exists.');
      err.status = 409;
      return next(err);
    }

    const newUser = {
      id: `user-${uuidv4()}`,
      name,
      email,
      passwordHash: password, // plaintext for demo; use bcrypt in production
      plan: 'Free Plan',
      location: 'Unknown',
      privacy: {
        anonymousSharing: false,
        locationSharing: false,
        autoTests: false
      },
      notifications: {
        degradationAlerts: true,
        weeklyReport: false,
        ispChanges: true
      }
    };

    store.users.push(newUser);

    const token = uuidv4();
    store.sessions[token] = { user: newUser, createdAt: new Date().toISOString() };

    const { passwordHash, ...safeUser } = newUser;
    res.status(201).json({ ok: true, token, user: safeUser });
  } catch (err) {
    next(err);
  }
});

// ─── GET /api/auth/me ─────────────────────────────────────────────────────

router.get('/me', requireAuth, (req, res) => {
  const { passwordHash, ...safeUser } = req.user;
  res.json({ ok: true, user: safeUser });
});

// ─── POST /api/auth/logout ────────────────────────────────────────────────

router.post('/logout', requireAuth, (req, res) => {
  const token = req.headers['authorization'].slice(7);
  delete store.sessions[token];
  res.json({ ok: true, message: 'Logged out successfully.' });
});

module.exports = router;
