const db = require('../db/connection');

function getBeijingTime() {
  const now = new Date();
  const offset = 8 * 60 * 60 * 1000;
  const beijingTime = new Date(now.getTime() + offset);
  return beijingTime.toISOString().replace('T', ' ').slice(0, 19);
}

const ArticleModel = {
  getAll: () => {
    return db
      .prepare('SELECT id, title, cover_image, content, sort_order, created_at, updated_at FROM articles ORDER BY sort_order ASC, id DESC')
      .all();
  },

  getById: (id) => {
    return db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
  },

  create: (data) => {
    const now = getBeijingTime();
    const stmt = db.prepare(`
      INSERT INTO articles (title, cover_image, content, sort_order, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(data.title, data.cover_image, data.content, data.sort_order, now, now);
  },

  update: (id, data) => {
    const now = getBeijingTime();
    const stmt = db.prepare(`
      UPDATE articles 
      SET title = ?, content = ?, cover_image = ?, sort_order = ?, updated_at = ?
      WHERE id = ?
    `);
    return stmt.run(
      data.title,
      data.content,
      data.cover_image,
      data.sort_order,
      now,
      id
    );
  },

  delete: (id) => {
    return db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  }
};

module.exports = ArticleModel;
