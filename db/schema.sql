-- ============================================================
-- Event Management System — SQLite schema
-- Mirrors the original C# / Oracle project (admin, event,
-- participant, notification) adapted to SQLite syntax.
-- ============================================================

PRAGMA foreign_keys = ON;

-- Admin accounts (used by the admin login screen)
CREATE TABLE IF NOT EXISTS admin (
    username TEXT PRIMARY KEY,
    password TEXT NOT NULL
);

-- Events
CREATE TABLE IF NOT EXISTS event (
    event_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    eventname  TEXT    NOT NULL,
    event_date TEXT    NOT NULL,        -- stored as YYYY-MM-DD
    event_time TEXT,                    -- e.g. "10:00 AM"
    location   TEXT
);

-- Participants registered for an event
CREATE TABLE IF NOT EXISTS participant (
    participant_id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_id       INTEGER REFERENCES event(event_id) ON DELETE CASCADE,
    name           TEXT NOT NULL,
    email          TEXT,
    phone          TEXT
);

-- Notifications sent to participants about an event
CREATE TABLE IF NOT EXISTS notification (
    notification_id INTEGER PRIMARY KEY AUTOINCREMENT,
    participant_id  INTEGER REFERENCES participant(participant_id) ON DELETE CASCADE,
    event_id        INTEGER REFERENCES event(event_id) ON DELETE CASCADE,
    message         TEXT,
    created_at      TEXT DEFAULT (datetime('now'))
);
