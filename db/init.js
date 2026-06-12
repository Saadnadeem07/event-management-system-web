// ============================================================
// Database initializer
// Creates database.sqlite, builds the schema, and (if the DB is
// empty) loads the sample data. Run with:  npm run init-db
// ============================================================

const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const DB_PATH = path.join(__dirname, '..', 'database.sqlite');

function initDb({ verbose = true } = {}) {
  const db = new Database(DB_PATH);
  db.pragma('foreign_keys = ON');

  // 1. Create tables
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  db.exec(schema);

  // 2. Seed sample data only when the DB is empty
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM event').get();
  if (count === 0) {
    const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
    db.exec(seed);
    if (verbose) console.log('✔ Schema created and sample data inserted.');
  } else if (verbose) {
    console.log('✔ Schema ensured. Existing data left untouched.');
  }

  return db;
}

// Allow running directly: `node db/init.js`
if (require.main === module) {
  initDb();
  console.log(`Database ready at ${DB_PATH}`);
}

module.exports = { initDb, DB_PATH };
