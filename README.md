# Event Management System (Web)

A simple **Event Management System** with a plain **HTML/CSS/JavaScript** frontend and a thin **Node.js + Express** backend that runs **raw SQL queries** against an **SQLite** database. There's no ORM and no framework magic — every button in the UI triggers a SQL statement, and the exact query that ran is shown live in a **SQL console** at the bottom of every page.

> This is the web counterpart to the original [C# + Oracle desktop version](../) — same domain and schema, different stack.

<p align="left">
  <img alt="Node" src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white">
  <img alt="SQLite" src="https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite&logoColor=white">
  <img alt="Frontend" src="https://img.shields.io/badge/Frontend-HTML%20%2F%20CSS%20%2F%20JS-E34F26?logo=html5&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green">
</p>

---

## Features

- 📊 **Dashboard** — live counts of events, participants, and notifications
- 📅 **Events** — full CRUD (`INSERT` / `SELECT` / `UPDATE` / `DELETE`)
- 👥 **Participants** — register against an event (foreign key) and list with a `JOIN`
- 🔐 **Admin login** — credential check via `SELECT … WHERE`
- 🪟 **Live SQL console** — see the exact query (and its parameters) for every action
- 🛡️ **Parameterized queries** — all input is bound with `?` placeholders (safe from SQL injection)

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | HTML, CSS, vanilla JavaScript (`fetch`) |
| Backend  | Node.js + Express                   |
| Database | SQLite (via `better-sqlite3`)       |

## Project Structure

```
.
├── server.js              # Express app — every route holds a raw SQL query
├── package.json
├── db/
│   ├── schema.sql         # Table definitions
│   ├── seed.sql           # Sample data
│   └── init.js            # Creates database.sqlite + seeds it
├── public/                # Static frontend (served by Express)
│   ├── index.html         # Dashboard
│   ├── events.html        # Events CRUD
│   ├── participants.html  # Participants
│   ├── admin.html         # Admin login
│   ├── css/styles.css
│   └── js/                # One small script per page + shared common.js
└── database.sqlite        # Generated on first run (git-ignored)
```

## Database Schema

| Table          | Columns                                                              |
|----------------|---------------------------------------------------------------------|
| `admin`        | `username`, `password`                                              |
| `event`        | `event_id`, `eventname`, `event_date`, `event_time`, `location`     |
| `participant`  | `participant_id`, `event_id` → `event`, `name`, `email`, `phone`    |
| `notification` | `notification_id`, `participant_id` → `participant`, `event_id` → `event`, `message`, `created_at` |

Full DDL is in [`db/schema.sql`](db/schema.sql).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer

### Run it

```bash
# 1. Install dependencies
npm install

# 2. Start the server (creates & seeds database.sqlite automatically)
npm start

# 3. Open the app
#    http://localhost:3000
```

To reset the database back to the sample data, delete `database.sqlite` and run `npm run init-db` (or just `npm start` again).

**Demo admin login:** `admin` / `admin`

## API Reference

Every response also includes the `sql` and `params` that were executed.

| Method | Endpoint                  | SQL operation                       |
|--------|---------------------------|-------------------------------------|
| GET    | `/api/stats`              | Aggregate `COUNT(*)` of each table  |
| GET    | `/api/events`             | `SELECT` all events                 |
| POST   | `/api/events`             | `INSERT` an event                   |
| PUT    | `/api/events/:id`         | `UPDATE` an event                   |
| DELETE | `/api/events/:id`         | `DELETE` an event                   |
| GET    | `/api/participants`       | `SELECT … LEFT JOIN event`          |
| POST   | `/api/participants`       | `INSERT` a participant              |
| DELETE | `/api/participants/:id`   | `DELETE` a participant              |
| GET    | `/api/notifications`      | `SELECT … JOIN participant, event`  |
| POST   | `/api/notifications`      | `INSERT` a notification             |
| POST   | `/api/admin/login`        | `SELECT … WHERE username/password`  |

## Notes

- This is a **learning project** focused on demonstrating SQL operations driven by a frontend — not a production app. Passwords are stored and compared in plain text for simplicity; don't reuse that pattern in real systems.
- Want MySQL instead of SQLite? The raw SQL stays almost identical — only the driver and connection setup in `server.js` / `db/init.js` change.

## License

Released under the [MIT License](LICENSE).
