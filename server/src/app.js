
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import pg from 'pg';
import { z } from 'zod';

const app = express();
const { Pool } = pg;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const SECRET = process.env.JWT_SECRET;
const CLIENT = process.env.CLIENT_URL || 'http://localhost:5173';

if (!SECRET || SECRET.length < 32) {
  throw new Error('Configure JWT_SECRET in .env');
}

app.use(helmet());
app.use(cors({
  origin: CLIENT,
  credentials: true,
}));

app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.use((req, res, next) => {
  if (
    ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
    req.get('origin') !== CLIENT
  ) {
    return res.status(403).json({ message: 'Invalid origin' });
  }
  next();
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
});

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
};

const ready = db.query(`
  CREATE TABLE IF NOT EXISTS teamops_accounts (
    id SERIAL PRIMARY KEY,
    organization TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    plan TEXT NOT NULL DEFAULT 'Starter'
  );

  CREATE TABLE IF NOT EXISTS teamops_records (
    id SERIAL PRIMARY KEY,
    owner_id INTEGER NOT NULL
      REFERENCES teamops_accounts(id) ON DELETE CASCADE,
    module TEXT NOT NULL,
    title TEXT NOT NULL,
    details TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );
`);

ready.catch(error => {
  console.error('Database initialization failed:', error.message);
});

app.use('/api', async (req, res, next) => {
  try {
    await ready;
    next();
  } catch {
    res.status(503).json({
      message: 'Database unavailable',
    });
  }
});

function createSession(res, account) {
  const token = jwt.sign(
    { id: account.id },
    SECRET,
    { expiresIn: '1d' }
  );

  res.cookie('teamops_session', token, {
    ...cookieOptions,
    maxAge: 86400000,
  });
}

function publicAccount(account) {
  return {
    id: account.id,
    organization: account.organization,
    name: account.name,
    email: account.email,
    plan: account.plan,
  };
}

function auth(req, res, next) {
  try {
    const payload = jwt.verify(
      req.cookies.teamops_session,
      SECRET,
      { algorithms: ['HS256'] }
    );

    req.userId = payload.id;
    next();
  } catch {
    res.status(401).json({
      message: 'Please log in',
    });
  }
}

app.get('/api/health', async (req, res) => {
  await db.query('SELECT 1');

  res.json({
    success: true,
    message: 'TeamOps server is operational',
    database: 'connected',
  });
});

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(72),
});

const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2).max(100),
  organization: z.string().trim().min(2).max(100),
});

app.post('/api/register', authLimiter, async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: 'Enter valid registration details',
    });
  }

  const { name, organization, email, password } = parsed.data;

  if (Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({
      message: 'Password is too long',
    });
  }

  const hash = await bcrypt.hash(password, 12);

  const result = await db.query(
    `INSERT INTO teamops_accounts
     (name, organization, email, password_hash)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, organization, email.toLowerCase(), hash]
  );

  createSession(res, result.rows[0]);

  res.status(201).json(publicAccount(result.rows[0]));
});

app.post('/api/login', authLimiter, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: 'Invalid email or password',
    });
  }

  const { email, password } = parsed.data;

  const result = await db.query(
    'SELECT * FROM teamops_accounts WHERE email = $1',
    [email.toLowerCase()]
  );

  const account = result.rows[0];

  if (
    !account ||
    Buffer.byteLength(password, 'utf8') > 72 ||
    !(await bcrypt.compare(password, account.password_hash))
  ) {
    return res.status(401).json({
      message: 'Invalid email or password',
    });
  }

  createSession(res, account);
  res.json(publicAccount(account));
});

app.get('/api/me', auth, async (req, res) => {
  const result = await db.query(
    'SELECT * FROM teamops_accounts WHERE id = $1',
    [req.userId]
  );

  if (!result.rows.length) {
    return res.status(401).json({
      message: 'Account not found',
    });
  }

  res.json(publicAccount(result.rows[0]));
});

app.post('/api/logout', (req, res) => {
  res.clearCookie('teamops_session', cookieOptions);
  res.json({ success: true });
});

const modules = {
  Employees: ['Active', 'Inactive'],
  Tasks: ['Pending', 'In Progress', 'Completed'],
  Attendance: ['Present', 'Absent'],
  Leave: ['Pending', 'Approved', 'Rejected'],
  Workflows: ['Draft', 'Running', 'Completed'],
};

const recordSchema = z.object({
  module: z.string(),
  title: z.string().trim().min(1).max(150),
  details: z.string().trim().max(500),
  status: z.string(),
});

function validRecord(data) {
  return Object.hasOwn(modules, data.module) &&
    modules[data.module].includes(data.status);
}

app.get('/api/records', auth, async (req, res) => {
  const result = await db.query(
    `SELECT * FROM teamops_records
     WHERE owner_id = $1
     ORDER BY id DESC`,
    [req.userId]
  );

  res.json(result.rows);
});

app.post('/api/records', auth, async (req, res) => {
  const parsed = recordSchema.safeParse(req.body);

  if (!parsed.success || !validRecord(parsed.data)) {
    return res.status(400).json({
      message: 'Invalid record',
    });
  }

  const { module, title, details, status } = parsed.data;

  const result = await db.query(
    `INSERT INTO teamops_records
     (owner_id, module, title, details, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [req.userId, module, title, details, status]
  );

  res.status(201).json(result.rows[0]);
});

app.put('/api/records/:id', auth, async (req, res) => {
  const parsed = recordSchema.safeParse(req.body);
  const id = Number(req.params.id);

  if (
    !Number.isSafeInteger(id) ||
    id < 1 ||
    !parsed.success ||
    !validRecord(parsed.data)
  ) {
    return res.status(400).json({
      message: 'Invalid record',
    });
  }

  const { module, title, details, status } = parsed.data;

  const result = await db.query(
    `UPDATE teamops_records
     SET title = $1, details = $2, status = $3
     WHERE id = $4 AND owner_id = $5 AND module = $6
     RETURNING *`,
    [title, details, status, id, req.userId, module]
  );

  if (!result.rows.length) {
    return res.status(404).json({
      message: 'Record not found',
    });
  }

  res.json(result.rows[0]);
});

app.delete('/api/records/:id', auth, async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({
      message: 'Invalid record',
    });
  }

  const result = await db.query(
    `DELETE FROM teamops_records
     WHERE id = $1 AND owner_id = $2`,
    [id, req.userId]
  );

  if (!result.rowCount) {
    return res.status(404).json({
      message: 'Record not found',
    });
  }

  res.json({ success: true });
});

app.put('/api/plan', auth, async (req, res) => {
  const { plan } = req.body;

  if (!['Starter', 'Professional', 'Enterprise'].includes(plan)) {
    return res.status(400).json({
      message: 'Invalid plan',
    });
  }

  const result = await db.query(
    `UPDATE teamops_accounts
     SET plan = $1 WHERE id = $2
     RETURNING *`,
    [plan, req.userId]
  );

  if (!result.rows.length) {
    return res.status(404).json({
      message: 'Account not found',
    });
  }

  res.json(publicAccount(result.rows[0]));
});

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  console.error(error.message);

  if (error.code === '23505') {
    return res.status(409).json({
      message: 'Email already registered',
    });
  }

  res.status(500).json({
    message: 'Something went wrong',
  });
});

export default app;
