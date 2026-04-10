const db = require('../db/connection');

const BannerModel = {
  getAll: () => {
    return db.prepare('SELECT * FROM banners ORDER BY sort_order ASC, id DESC').all();
  },

  getEnabled: () => {
    return db.prepare('SELECT * FROM banners WHERE enabled = 1 ORDER BY sort_order ASC, id DESC').all();
  },

  getById: (id) => {
    return db.prepare('SELECT * FROM banners WHERE id = ?').get(id);
  },

  create: (data) => {
    const stmt = db.prepare(`
      INSERT INTO banners (
        image, title, subtitle, sort_order, enabled,
        position_mode, preset_position, custom_x, custom_y, text_align
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      data.image,
      data.title,
      data.subtitle,
      data.sort_order,
      data.enabled,
      data.position_mode,
      data.preset_position,
      data.custom_x,
      data.custom_y,
      data.text_align
    );
  },

  update: (id, data) => {
    const stmt = db.prepare(`
      UPDATE banners
      SET
        image = ?,
        title = ?,
        subtitle = ?,
        sort_order = ?,
        enabled = ?,
        position_mode = ?,
        preset_position = ?,
        custom_x = ?,
        custom_y = ?,
        text_align = ?
      WHERE id = ?
    `);
    return stmt.run(
      data.image,
      data.title,
      data.subtitle,
      data.sort_order,
      data.enabled,
      data.position_mode,
      data.preset_position,
      data.custom_x,
      data.custom_y,
      data.text_align,
      id
    );
  },

  delete: (id) => {
    return db.prepare('DELETE FROM banners WHERE id = ?').run(id);
  }
};

module.exports = BannerModel;
