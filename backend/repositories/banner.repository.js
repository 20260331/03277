const db = require('../db');

class BannerRepository {
  findAll() {
    return db.prepare('SELECT * FROM banners ORDER BY sort_order ASC, id DESC').all();
  }

  findEnabled() {
    return db.prepare('SELECT * FROM banners WHERE enabled = 1 ORDER BY sort_order ASC, id DESC').all();
  }

  findById(id) {
    return db.prepare('SELECT * FROM banners WHERE id = ?').get(id);
  }

  create({
    image,
    title,
    subtitle,
    sort_order,
    enabled,
    position_mode,
    preset_position,
    custom_x,
    custom_y,
    text_align
  }) {
    const stmt = db.prepare(`
      INSERT INTO banners (
        image, title, subtitle, sort_order, enabled,
        position_mode, preset_position, custom_x, custom_y, text_align
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      image,
      title,
      subtitle,
      sort_order,
      enabled,
      position_mode,
      preset_position,
      custom_x,
      custom_y,
      text_align
    );
  }

  update(id, {
    image,
    title,
    subtitle,
    sort_order,
    enabled,
    position_mode,
    preset_position,
    custom_x,
    custom_y,
    text_align
  }) {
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
      image,
      title,
      subtitle,
      sort_order,
      enabled,
      position_mode,
      preset_position,
      custom_x,
      custom_y,
      text_align,
      id
    );
  }

  delete(id) {
    return db.prepare('DELETE FROM banners WHERE id = ?').run(id);
  }
}

module.exports = new BannerRepository();
