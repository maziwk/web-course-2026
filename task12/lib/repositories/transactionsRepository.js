const SELECT_BASE = `
SELECT t.id, t.amount, t.category_id, t.date, t.comment,
       c.name AS category_name, c.type AS type
FROM transactions t
JOIN categories c ON c.id = t.category_id
`;

export function createTransactionsRepository(db) {
  const selectById = db.prepare(`${SELECT_BASE} WHERE t.id = ?`);
  const insert = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)');
  const update = db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?');
  const remove = db.prepare('DELETE FROM transactions WHERE id = ?');

  function findAll(filters) {
    const conditions = [];
    const params = [];

    if (filters.categoryId !== undefined) {
      conditions.push('t.category_id = ?');
      params.push(filters.categoryId);
    }

    if (filters.type !== undefined) {
      conditions.push('c.type = ?');
      params.push(filters.type);
    }

    if (filters.from !== undefined) {
      conditions.push('t.date >= ?');
      params.push(filters.from);
    }

    if (filters.to !== undefined) {
      conditions.push('t.date <= ?');
      params.push(filters.to);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    return db.prepare(`${SELECT_BASE} ${where} ORDER BY t.date DESC, t.id DESC`).all(...params);
  }

  function findById(id) {
    return selectById.get(id);
  }

  function create({ amount, categoryId, date, comment }) {
    const { lastInsertRowid } = insert.run(amount, categoryId, date, comment);
    return selectById.get(lastInsertRowid);
  }

  function updateById(id, { amount, categoryId, date, comment }) {
    const { changes } = update.run(amount, categoryId, date, comment, id);
    return changes === 0 ? undefined : selectById.get(id);
  }

  function deleteById(id) {
    return remove.run(id).changes > 0;
  }

  return { findAll, findById, create, updateById, deleteById };
}
