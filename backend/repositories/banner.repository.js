const db = require('../db/database');

function findAll() {
  return db.prepare('SELECT * FROM banners ORDER BY sort_order ASC, id DESC').all();
}

function findEnabled() {
  return db.prepare('SELECT * FROM banners WHERE enabled = 1 ORDER BY sort_order ASC, id DESC').all();
}

function findById(id) {
  return db.prepare('SELECT * FROM banners WHERE id = ?').get(id);
}

function create(bannerData) {
  const {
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
  } = bannerData;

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

function update(id, bannerData) {
  const {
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
  } = bannerData;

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

function remove(id) {
  return db.prepare('DELETE FROM banners WHERE id = ?').run(id);
}

module.exports = {
  findAll,
  findEnabled,
  findById,
  create,
  update,
  remove
};
