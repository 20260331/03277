function runArticleMigrations(db) {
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

  const migrations = [
    {
      name: 'cover_image',
      sql: "ALTER TABLE articles ADD COLUMN cover_image TEXT DEFAULT ''"
    }
  ];

  migrations.forEach((migration) => {
    if (!existingColumns.includes(migration.name)) {
      db.exec(migration.sql);
    }
  });
}

module.exports = runArticleMigrations;
