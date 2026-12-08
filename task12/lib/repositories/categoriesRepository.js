export function createCategoriesRepository(db) {
  const selectAll = db.prepare('SELECT id, name, type FROM categories ORDER BY id');
  const selectById = db.prepare('SELECT id, name, type FROM categories WHERE id = ?');
  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');

  function findAll() {
    return selectAll.all();
  }

  function findById(id) {
    return selectById.get(id);
  }

  function create({ name, type }) {
    const { lastInsertRowid } = insert.run(name, type);
    return selectById.get(lastInsertRowid);
  }

  return { findAll, findById, create };
}
