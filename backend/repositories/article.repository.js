const db = require('../db');

class ArticleRepository {
  findAll() {
    return db
      .prepare('SELECT id, title, cover_image, content, sort_order, created_at, updated_at FROM articles ORDER BY sort_order ASC, id DESC')
      .all();
  }

  findById(id) {
    return db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
  }

  create({ title, cover_image, content, sort_order, created_at, updated_at }) {
    const stmt = db.prepare(`
      INSERT INTO articles (title, cover_image, content, sort_order, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(title, cover_image, content, sort_order, created_at, updated_at);
  }

  update(id, { title, content, cover_image, sort_order, updated_at }) {
    const stmt = db.prepare(`
      UPDATE articles 
      SET title = ?, content = ?, cover_image = ?, sort_order = ?, updated_at = ?
      WHERE id = ?
    `);
    return stmt.run(title, content, cover_image, sort_order, updated_at, id);
  }

  delete(id) {
    return db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  }
}

module.exports = new ArticleRepository();
