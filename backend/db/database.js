const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const runBannerMigrations = require('./migrations/001_banners');
const runArticleMigrations = require('./migrations/002_articles');
const runSeeds = require('./seeds');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'website.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

runBannerMigrations(db);
runArticleMigrations(db);

runSeeds(db);

module.exports = db;
