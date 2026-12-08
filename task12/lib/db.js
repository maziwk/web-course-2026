import Database from 'better-sqlite3';
import { DB_FILE } from './config.js';
import { createLazy } from './lazy.js';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
);

CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  category_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  comment TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
`;

const SEED_CATEGORIES = [
  { name: 'Еда', type: 'expense' },
  { name: 'Транспорт', type: 'expense' },
  { name: 'Зарплата', type: 'income' },
];

function seedCategories(db) {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM categories').get();

  if (count > 0) {
    return;
  }

  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
  const insertAll = db.transaction((items) => {
    items.forEach(({ name, type }) => insert.run(name, type));
  });

  insertAll(SEED_CATEGORIES);
}

export function createDatabase(filePath) {
  const db = new Database(filePath);
  db.pragma('foreign_keys = ON');
  db.exec(SCHEMA);
  seedCategories(db);
  return db;
}

export const getDb = createLazy(() => createDatabase(DB_FILE));
