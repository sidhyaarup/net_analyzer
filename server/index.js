require('dotenv').config();
const express = require('express');
const cors = require('cors');

const networkRouter = require('./routes/network');
const testsRouter = require('./routes/tests');
const ispsRouter = require('./routes/isps');
const areaRouter = require('./routes/area');
const homeRouter = require('./routes/home');
const recommendationsRouter = require('./routes/recommendations');
const authRouter = require('./routes/auth');
const reportsRouter = require('./routes/reports');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Global Middleware ─────────────────────────────────────────────────────

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  console.log(`→ ${req.method} ${req.path}`);
  next();
});

// ─── API Routes ────────────────────────────────────────────────────────────

app.use('/api/network', networkRouter);
app.use('/api/tests', testsRouter);
app.use('/api/isps', ispsRouter);
app.use('/api/area', areaRouter);
app.use('/api/home', homeRouter);
app.use('/api/recommendations', recommendationsRouter);
app.use('/api/auth', authRouter);
app.use('/api/reports', reportsRouter);

// ─── Health Check ──────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'NetSense AI API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({ ok: false, error: `Route ${req.method} ${req.path} not found.` });
});

// ─── Global Error Handler ──────────────────────────────────────────────────

app.use(errorHandler);

// ─── Start Server ──────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════════╗');
  console.log('  ║     NetSense AI — Node.js Backend        ║');
  console.log(`  ║     Running on http://localhost:${PORT}     ║`);
  console.log('  ╚══════════════════════════════════════════╝');
  console.log('');
  console.log('  Available endpoints:');
  console.log('    GET  /health');
  console.log('    GET  /api/network/current');
  console.log('    GET  /api/network/history');
  console.log('    GET  /api/tests');
  console.log('    GET  /api/tests/:id');
  console.log('    POST /api/tests');
  console.log('    GET  /api/isps/compare');
  console.log('    GET  /api/area/analysis');
  console.log('    GET  /api/home/analysis');
  console.log('    GET  /api/recommendations');
  console.log('    POST /api/auth/login');
  console.log('    POST /api/auth/signup');
  console.log('    GET  /api/auth/me');
  console.log('    POST /api/auth/logout');
  console.log('    GET  /api/reports/summary');
  console.log('    POST /api/reports/export');
  console.log('');
});

module.exports = app;
