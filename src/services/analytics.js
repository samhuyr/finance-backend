const db = require('../config/db');

const getSummary = () => db.prepare(`
  SELECT
    SUM(CASE WHEN type='income'  THEN amount ELSE 0 END) AS total_income,
    SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS total_expense,
    SUM(CASE WHEN type='income'  THEN amount ELSE -amount END) AS net_balance
  FROM financial_records WHERE is_deleted = 0
`).get();

const getByCategory = () => db.prepare(`
  SELECT c.name AS category, r.type,
    SUM(r.amount) AS total, COUNT(*) AS count
  FROM financial_records r
  LEFT JOIN categories c ON r.category_id = c.id
  WHERE r.is_deleted = 0
  GROUP BY r.category_id, r.type
  ORDER BY total DESC
`).all();

const getMonthlyTrends = () => db.prepare(`
  SELECT
    strftime('%Y-%m', record_date) AS month,
    SUM(CASE WHEN type='income'  THEN amount ELSE 0 END) AS income,
    SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS expense
  FROM financial_records WHERE is_deleted = 0
  GROUP BY month ORDER BY month DESC LIMIT 12
`).all();

const getRecent = (limit = 10) => db.prepare(`
  SELECT r.*, c.name AS category_name FROM financial_records r
  LEFT JOIN categories c ON r.category_id = c.id
  WHERE r.is_deleted = 0
  ORDER BY r.created_at DESC LIMIT ?
`).all(limit);

module.exports = { getSummary, getByCategory, getMonthlyTrends, getRecent };