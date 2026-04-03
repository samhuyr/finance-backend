const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const register = ({ name, email, password, role = 'viewer' }) => {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) { const e = new Error('Email already in use'); e.status = 409; throw e; }
  const password_hash = bcrypt.hashSync(password, 10);
  const result = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run(name, email, password_hash, role);
  return { id: result.lastInsertRowid, name, email, role };
};

const login = ({ email, password }) => {
  const user = db.prepare('SELECT * FROM users WHERE email = ? AND status = ?').get(email, 'active');
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    const e = new Error('Invalid credentials'); e.status = 401; throw e;
  }
  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
};

module.exports = { register, login };