const mongoose = require('mongoose');
const CONFIG = require('./config');

module.exports = async () => {
  mongoose.connect(CONFIG.dbUri, {});

  const db = mongoose.connection;
  db.on('error', console.error.bind(console, 'connection error: '));
  db.once('open', function () {
    console.log(`Connected to ${CONFIG.dbUri}`);
  });
};
