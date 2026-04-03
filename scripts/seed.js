require('dotenv').config();
const db = require('../src/config/db');
const bcrypt = require('bcryptjs');

const users = [
  { name: 'Admin User',   email: 'admin@demo.com',   password: 'admin123',   role: 'admin' },
  { name: 'Analyst User', email: 'analyst@demo.com', password: 'analyst123', role: 'analyst' },
  { name: 'Viewer User',  email: 'viewer@demo.com',  password: 'viewer123',  role: 'viewer' },
];

const categories = [
  { name: 'Salary',     type: 'income' },
  { name: 'Freelance',  type: 'income' },
  { name: 'Rent',       type: 'expense' },
  { name: 'Groceries',  type: 'expense' },
  { name: 'Utilities',  type: 'expense' },
  { name: 'Investment', type: 'both' },
];

db.prepare('DELETE FROM financial_records').run();
db.prepare('DELETE FROM categories').run();
db.prepare('DELETE FROM users').run();

for (const u of users) {
  db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run(u.name, u.email, bcrypt.hashSync(u.password, 10), u.role);
}

for (const c of categories) {
  db.prepare('INSERT INTO categories (name, type) VALUES (?,?)').run(c.name, c.type);
}

const adminId  = db.prepare("SELECT id FROM users WHERE email='admin@demo.com'").get().id;
const salaryId = db.prepare("SELECT id FROM categories WHERE name='Salary'").get().id;
const rentId   = db.prepare("SELECT id FROM categories WHERE name='Rent'").get().id;

const records = [
  { amount: 5000, type: 'income',  category_id: salaryId, description: 'March salary', record_date: '2025-03-01' },
  { amount: 1200, type: 'expense', category_id: rentId,   description: 'March rent',   record_date: '2025-03-05' },
  { amount: 5000, type: 'income',  category_id: salaryId, description: 'April salary', record_date: '2025-04-01' },
  { amount: 1200, type: 'expense', category_id: rentId,   description: 'April rent',   record_date: '2025-04-05' },
];

for (const r of records) {
  db.prepare('INSERT INTO financial_records (user_id, category_id, amount, type, description, record_date) VALUES (?,?,?,?,?,?)').run(adminId, r.category_id, r.amount, r.type, r.description, r.record_date);
}

console.log('Seed complete.');
console.log('admin@demo.com / admin123');
console.log('analyst@demo.com / analyst123');
console.log('viewer@demo.com / viewer123');