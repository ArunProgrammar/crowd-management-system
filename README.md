# Crowd Management System

A React dashboard and Express API for a crowd-management prototype. The local
development setup uses MySQL for user accounts; dashboard and crowd-entry data
are currently mock data served by the API.

## Current status

This repository is runnable as a local demo, but it is **not yet a
production-ready crowd-management platform**.

### Implemented

- Email/password sign-in backed by MySQL and bcrypt password hashes.
- One-hour JWT authentication for protected dashboard APIs and routes.
- An overview dashboard with occupancy metrics, occupancy trends, and
  demographic charts.
- A crowd-entry table with entry, exit, and dwell-time fields.
- Server-side crowd-entry pagination. The client can select 10, 20, 30, or 40
  records per page; the API accepts page sizes from 1 to 100 and returns total
  counts and page metadata.
- A health endpoint, login rate limiting, Helmet headers, and configurable
  CORS.

### Important limitations

- Occupancy, demographics, and the 55 crowd-entry examples are static mock data
  in `Serverside/src/data/`; they are not generated from cameras, sensors, or
  real visitors.
- MySQL currently contains only the `users` table. Crowd entries and dashboard
  analytics are not persisted in the database.
- The “Today” date display is not a date-range filter. There is no live
  location/site selector data source.
- There is no automated test suite, Docker Compose setup, CI pipeline, or
  production deployment configuration in this repository.

Use synthetic data only. Before a real deployment, add the appropriate
ingestion pipeline, persistent analytics/event schemas, authorization and
privacy controls, retention policies, automated tests, and deployment
operations.

## Repository layout

```text
Clientside/   React 19 UI, React Router, TanStack Query, Recharts, LESS
Serverside/   Express API, JWT auth, MySQL connection, mock dashboard data
```

The database schema is in [`Serverside/sql/schema.sql`](Serverside/sql/schema.sql).
The API has additional setup notes in
[`Serverside/README.md`](Serverside/README.md).

## Requirements

- Node.js 22.x recommended (Node.js 22.24 was used to verify this project).
- npm.
- MySQL 8.x or a compatible MySQL server.

Install dependencies separately in the client and server directories; there
is no root-level npm workspace.

## Clone and configure

```sh
git clone <repository-url> crowd-management-system
cd crowd-management-system
```

Create the server environment file and generate a strong JWT secret:

```sh
cp Serverside/.env.example Serverside/.env
openssl rand -hex 32
```

Put the generated value in `JWT_SECRET` in `Serverside/.env`, then set the
database connection values. Do not commit or share the `.env` file.

| Variable | Local development value | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | Express API port |
| `CLIENT_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Allowed browser origins |
| `DB_HOST` | `127.0.0.1` | MySQL host |
| `DB_PORT` | `3306` | MySQL port |
| `DB_USER` | Your MySQL user | API database account |
| `DB_PASSWORD` | Your MySQL password | API database password |
| `DB_NAME` | `crowd_management` | Database name |
| `JWT_SECRET` | Generated secret, at least 32 bytes | Signs API tokens |

Initialize the database from the repository root:

```sh
mysql -u root -p < Serverside/sql/schema.sql
```

Make sure the MySQL service is installed and running first. For example, on
macOS with Homebrew use `brew services start mysql`; on Linux with systemd use
`sudo systemctl start mysql`. On Windows, start the MySQL service using the
Services manager or your MySQL installation tools.

The schema creates the `crowd_management` database and `users` table. For local
development, you may use a MySQL user with database-creation privileges for
this command, then configure the API with a database user that has access to
`crowd_management`.

Install both locked dependency sets:

```sh
cd Serverside
npm ci
cd ../Clientside
npm ci
```

## Run locally

Ensure MySQL is running and `Serverside/.env` is configured. Create a login
account from an interactive terminal; the password prompt is hidden and
requires a password of at least 12 characters:

```sh
cd Serverside
npm run create-user
```

Start the API in one terminal:

```sh
cd Serverside
npm run dev
```

Start the React client in another terminal:

```sh
cd Clientside
npm run dev
```

Open the local URL printed by Vite (normally
[`http://localhost:5173`](http://localhost:5173)). The Vite development server
proxies `/api` requests to `http://127.0.0.1:3000`; no client `.env` is needed
for this default setup.

If Vite chooses a different port because 5173 is occupied, add that origin to
`CLIENT_ORIGINS` in `Serverside/.env` and restart the API. If Vite reports stale
optimized dependencies, stop the old client process and restart it with:

```sh
npm run dev -- --force
```

## API overview

All dashboard endpoints require `Authorization: Bearer <token>`. Sign in first
using the account created above.

| Method and path | Auth | Description |
| --- | --- | --- |
| `GET /api/health` | No | API process health (`{"status":"ok"}`) |
| `POST /api/auth/login` | No | Accepts `{ "email": "...", "password": "..." }`; returns a one-hour JWT |
| `GET /api/dashboard/occupancy` | Yes | Static mock occupancy metrics and trend |
| `GET /api/dashboard/demographics` | Yes | Static mock demographic breakdown and trend |
| `GET /api/dashboard/crowd-entries?page=1&pageSize=10` | Yes | Paginated mock people, entry/exit times, dwell times, and total count |

The crowd-entry endpoint defaults to page 1 with 10 records per page. Its
`pageSize` parameter accepts positive integers up to 100.

You can check that the API process is listening with:

```sh
curl http://127.0.0.1:3000/api/health
```

This health check does not verify database connectivity; a sign-in or
`npm run create-user` operation exercises the configured database connection.

## Checks

Run the client checks from `Clientside/`:

```sh
npm run lint
npm run build
```

The current server package does not define a test or lint script. It does
provide `npm run start` for starting the API without Nodemon.

## Notes for AI coding assistants

- Read this guide and the relevant package scripts before installing
  dependencies or starting processes. Run client commands in `Clientside/` and
  server commands in `Serverside/`.
- Keep API paths, service calls, and authentication requirements in sync.
  Dashboard routes are mounted behind the JWT middleware in
  `Serverside/src/app.js`.
- The existing crowd/analytics records are mock fixtures, not a database
  integration. Do not describe them as live sensor data.
- The current SQL schema only covers user accounts. If adding persistent
  features, update the schema and the corresponding API/data access code.
- Never print, commit, or replace local `.env` secrets or real credentials.
- Preserve existing user changes; inspect repository status before editing.
