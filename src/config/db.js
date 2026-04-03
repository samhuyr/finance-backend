const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const db = new Database(process.env.DB_PATH || './finance.db');
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const migration = fs.readFileSync(path.join(__dirname, '../../migrations/001_init.sql'), 'utf8');
db.exec(migration);

module.exports = db;