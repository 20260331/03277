const bannerSeeds = require('./banner.seeds');
const articleSeeds = require('./article.seeds');

function runSeeds(db) {
  bannerSeeds(db);
  articleSeeds(db);
}

module.exports = runSeeds;
