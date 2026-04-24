// db.js
const Database = require('better-sqlite3');

const db = new Database('noticias.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS noticias (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo  TEXT NOT NULL,
    texto   TEXT NOT NULL
  )
`);

module.exports = db;