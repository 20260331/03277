const db = require('./connection');
const { initBannersTable, initArticlesTable } = require('./migrations');
const { seedBanners, seedArticles } = require('./seeds');

initBannersTable();
initArticlesTable();
seedBanners();
seedArticles();

module.exports = db;
