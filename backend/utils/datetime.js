function getBeijingTime() {
  const now = new Date();
  const offset = 8 * 60 * 60 * 1000;
  const beijingTime = new Date(now.getTime() + offset);
  return beijingTime.toISOString().replace('T', ' ').slice(0, 19);
}

module.exports = {
  getBeijingTime
};
