const db = require('../config/db');

const listRecords = ({ type, category_id, from, to, page = 1, limit = 20 }) => {
  let query = 'SELECT r.*, c.name as category_name FROM financial_records r LEFT JOIN categories c ON r.category_id = c.id WHERE r.is_deleted = 0';
  const params = [];
  if (type) { query += ' AND r.type = ?'; params.push(type); }
  if (category_id) { query += ' AND r.category_id = ?'; params.push(category_id); }
  if (from) { query += ' AND r.record_date >= ?'; params.push(from); }
  if (to) { query += ' AND r.record_date <= ?'; params.push(to); }
  query += ' ORDER BY r.record_date DESC LIMIT ? OFFSET ?';
  params.push(Number(limit), (Number(page) - 1) * Number(limit));
  return db.prepare(query).all(...params);
};

const createRecord = (data, userId) => {
  const { amount, type, category_id = null, description = null, record_date } = data;
  const result = db.prepare('INSERT INTO financial_records (user_id, category_id, amount, type, description, record_date) VALUES (?,?,?,?,?,?)').run(userId, category_id, amount, type, description, record_date);
  return db.prepare('SELECT * FROM financial_records WHERE id = ?').get(result.lastInsertRowid);
};

const updateRecord = (id, data) => {
  const record = db.prepare('SELECT * FROM financial_records WHERE id = ? AND is_deleted = 0').get(id);
  if (!record) { const e = new Error('Record not found'); e.status = 404; throw e; }
  const updated = { ...record, ...data, updated_at: new Date().toISOString() };
  db.prepare('UPDATE financial_records SET amount=?, type=?, category_id=?, description=?, record_date=?, updated_at=? WHERE id=?').run(updated.amount, updated.type, updated.category_id, updated.description, updated.record_date, updated.updated_at, id);
  return db.prepare('SELECT * FROM financial_records WHERE id = ?').get(id);
};

const softDeleteRecord = (id) => {
  const result = db.prepare('UPDATE financial_records SET is_deleted = 1 WHERE id = ? AND is_deleted = 0').run(id);
  if (!result.changes) { const e = new Error('Record not found'); e.status = 404; throw e; }
  return { message: 'Record deleted' };
};

module.exports = { listRecords, createRecord, updateRecord, softDeleteRecord };