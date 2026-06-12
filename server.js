// ============================================================
// Event Management System — Express backend
//
// Every route below runs a RAW SQL query against SQLite. The
// exact SQL (and its parameters) is returned to the frontend in
// each response so the UI can display "the query that ran" —
// the whole point of this database project.
// ============================================================

const path = require('path');
const express = require('express');
const { initDb } = require('./db/init');

const db = initDb({ verbose: true });   // create + seed on startup if needed
db.pragma('foreign_keys = ON');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- helper: run a query and bundle the SQL + params into the response -------
function run(sql, params = []) {
  const info = db.prepare(sql).run(params);
  return { sql, params, changes: info.changes, lastInsertRowid: info.lastInsertRowid };
}
function all(sql, params = []) {
  const rows = db.prepare(sql).all(params);
  return { sql, params, rows };
}
function get(sql, params = []) {
  const row = db.prepare(sql).get(params);
  return { sql, params, row };
}

// wrap each handler so SQL errors become clean JSON instead of crashes
const handle = (fn) => (req, res) => {
  try {
    res.json(fn(req, res));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ============================================================
// EVENTS  — full CRUD
// ============================================================
app.get('/api/events', handle(() =>
  all('SELECT event_id, eventname, event_date, event_time, location FROM event ORDER BY event_date')
));

app.post('/api/events', handle((req) => {
  const { eventname, event_date, event_time, location } = req.body;
  return run(
    'INSERT INTO event (eventname, event_date, event_time, location) VALUES (?, ?, ?, ?)',
    [eventname, event_date, event_time, location]
  );
}));

app.put('/api/events/:id', handle((req) => {
  const { eventname, event_date, event_time, location } = req.body;
  return run(
    'UPDATE event SET eventname = ?, event_date = ?, event_time = ?, location = ? WHERE event_id = ?',
    [eventname, event_date, event_time, location, req.params.id]
  );
}));

app.delete('/api/events/:id', handle((req) =>
  run('DELETE FROM event WHERE event_id = ?', [req.params.id])
));

// ============================================================
// PARTICIPANTS — create / read / delete (joined with event name)
// ============================================================
app.get('/api/participants', handle(() =>
  all(`SELECT p.participant_id, p.name, p.email, p.phone,
              p.event_id, e.eventname
       FROM participant p
       LEFT JOIN event e ON p.event_id = e.event_id
       ORDER BY p.participant_id`)
));

app.post('/api/participants', handle((req) => {
  const { event_id, name, email, phone } = req.body;
  return run(
    'INSERT INTO participant (event_id, name, email, phone) VALUES (?, ?, ?, ?)',
    [event_id, name, email, phone]
  );
}));

app.delete('/api/participants/:id', handle((req) =>
  run('DELETE FROM participant WHERE participant_id = ?', [req.params.id])
));

// ============================================================
// NOTIFICATIONS — create / read (joined with participant + event)
// ============================================================
app.get('/api/notifications', handle(() =>
  all(`SELECT n.notification_id, n.message, n.created_at,
              p.name AS participant_name, e.eventname
       FROM notification n
       LEFT JOIN participant p ON n.participant_id = p.participant_id
       LEFT JOIN event e       ON n.event_id = e.event_id
       ORDER BY n.notification_id DESC`)
));

app.post('/api/notifications', handle((req) => {
  const { participant_id, event_id, message } = req.body;
  return run(
    'INSERT INTO notification (participant_id, event_id, message) VALUES (?, ?, ?)',
    [participant_id, event_id, message]
  );
}));

// ============================================================
// ADMIN — login check
// ============================================================
app.post('/api/admin/login', handle((req) => {
  const { username, password } = req.body;
  const result = get(
    'SELECT username FROM admin WHERE username = ? AND password = ?',
    [username, password]
  );
  return { ...result, success: !!result.row };
}));

// ============================================================
// DASHBOARD STATS — aggregate counts
// ============================================================
app.get('/api/stats', handle(() => {
  const sql = `SELECT
      (SELECT COUNT(*) FROM event)        AS events,
      (SELECT COUNT(*) FROM participant)  AS participants,
      (SELECT COUNT(*) FROM notification) AS notifications`;
  return get(sql);
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  Event Management System running at http://localhost:${PORT}\n`);
});
