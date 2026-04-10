const db = require('./connection');
const { runMigrations } = require('./migrations/init');
const { runSeeds } = require('./migrations/seeds');

runMigrations();
runSeeds();

module.exports = db;
