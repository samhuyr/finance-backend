const db = require('../config/db');

const listUsers = () => db.prepare('SELECT id, name, email, role, status, created_at FROM users ORDER BY created_at DESC').all();

const updateStatus = (id, status) => {
  const result = db.prepare('UPDATE users SET status = ? WHERE id = ?').run(status, id);
  if (!result.changes) { const e = new Error('User not found'); e.status = 404; throw e; }
  return db.prepare('SELECT id, name, email, role, status FROM users WHERE id = ?').get(id);
};

const updateRole = (id, role) => {
  const result = db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, id);
  if (!result.changes) { const e = new Error('User not found'); e.status = 404; throw e; }
  return db.prepare('SELECT id, name, email, role, status FROM users WHERE id = ?').get(id);
};

module.exports = { listUsers, updateStatus, updateRole };