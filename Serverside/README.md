# Crowd Management API

## Setup

Use Node.js 20 or newer. From this folder:

```sh
npm install
cp .env.example .env
```

Set the MySQL connection values in `.env`, then set `JWT_SECRET` to a random
secret of at least 32 bytes. Do not commit `.env`.
Generate a secret with `openssl rand -hex 32`.

Create the database and users table:

```sh
mysql -u root -p < sql/schema.sql
```

Add users with a bcrypt-hashed password in `users.password_hash`; never store
plain-text passwords. There are no default accounts. To add one interactively
with a hidden password prompt, run:

```sh
npm run create-user
```

Start the API:

```sh
npm run dev
```

The health endpoint is `GET /api/health`. The login endpoint is `POST /api/auth/login` with JSON containing `email` and
`password`. A valid login returns a one-hour JWT in `token`, plus a `user`
object. The client should send that token on authenticated requests as
`Authorization: Bearer <token>`.

Dashboard sample data is available from `GET /api/dashboard/occupancy` and
`GET /api/dashboard/demographics`. These endpoints return static mock data for
the frontend and do not require a database connection. They require the bearer
token returned by login in the `Authorization` header.

Crowd-entry sample data is available from
`GET /api/dashboard/crowd-entries?page=1&pageSize=10`. The authenticated
endpoint returns paginated people, entry and exit times, dwell times, and a
total record count. The page size can be set from 1 to 100.

User IDs are UUIDs. If you already created an earlier users table, migrate it
to the email column and `CHAR(36)` ID before using this version;
`CREATE TABLE IF NOT EXISTS` does not alter an existing table.
