const db = require('./connection');

function initBannersTable() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS banners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      image TEXT NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      enabled INTEGER DEFAULT 1,
      position_mode TEXT DEFAULT 'preset',
      preset_position TEXT DEFAULT 'center',
      custom_x REAL DEFAULT 50,
      custom_y REAL DEFAULT 50,
      text_align TEXT DEFAULT 'center',
      created_at TEXT DEFAULT (datetime('now', '+8 hours'))
    )
  `);

  const existingColumns = db
    .prepare('PRAGMA table_info(banners)')
    .all()
    .map((column) => column.name);

  const bannerMigrations = [
    {
      name: 'position_mode',
      sql: "ALTER TABLE banners ADD COLUMN position_mode TEXT DEFAULT 'preset'"
    },
    {
      name: 'preset_position',
      sql: "ALTER TABLE banners ADD COLUMN preset_position TEXT DEFAULT 'center'"
    },
    {
      name: 'custom_x',
      sql: 'ALTER TABLE banners ADD COLUMN custom_x REAL DEFAULT 50'
    },
    {
      name: 'custom_y',
      sql: 'ALTER TABLE banners ADD COLUMN custom_y REAL DEFAULT 50'
    },
    {
      name: 'text_align',
      sql: "ALTER TABLE banners ADD COLUMN text_align TEXT DEFAULT 'center'"
    }
  ];

  bannerMigrations.forEach((migration) => {
    if (!existingColumns.includes(migration.name)) {
      db.exec(migration.sql);
    }
  });
}

function initArticlesTable() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      cover_image TEXT DEFAULT '',
      content TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now', '+8 hours')),
      updated_at TEXT DEFAULT (datetime('now', '+8 hours'))
    )
  `);

  const existingColumns = db
    .prepare('PRAGMA table_info(articles)')
    .all()
    .map((column) => column.name);

  const articleMigrations = [
    {
      name: 'cover_image',
      sql: "ALTER TABLE articles ADD COLUMN cover_image TEXT DEFAULT ''"
    }
  ];

  articleMigrations.forEach((migration) => {
    if (!existingColumns.includes(migration.name)) {
      db.exec(migration.sql);
    }
  });
}

module.exports = {
  initBannersTable,
  initArticlesTable
};
