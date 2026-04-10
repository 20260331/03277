const db = require('../db/database');

function getBeijingTime() {
  const now = new Date();
  const offset = 8 * 60 * 60 * 1000;
  const beijingTime = new Date(now.getTime() + offset);
  return beijingTime.toISOString().replace('T', ' ').slice(0, 19);
}

function findAll() {
  return db
    .prepare('SELECT id, title, cover_image, content, sort_order, created_at, updated_at FROM articles ORDER BY sort_order ASC, id DESC')
    .all();
}

function findById(id) {
  return db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
}

function create(articleData) {
  const { title, cover_image, content, sort_order } = articleData;
  const now = getBeijingTime();
  const stmt = db.prepare(`
    INSERT INTO articles (title, cover_image, content, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(title, (cover_image || '').trim(), content, sort_order, now, now);
}

function update(id, articleData) {
  const { title, cover_image, content, sort_order } = articleData;
  const now = getBeijingTime();
  const stmt = db.prepare(`
    UPDATE articles 
    SET title = ?, content = ?, cover_image = ?, sort_order = ?, updated_at = ?
    WHERE id = ?
  `);
  return stmt.run(
    title,
    content,
    cover_image,
    sort_order,
    now,
    id
  );
}

function remove(id) {
  return db.prepare('DELETE FROM articles WHERE id = ?').run(id);
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
