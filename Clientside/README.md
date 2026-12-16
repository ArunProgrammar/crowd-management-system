# Crowd Management Client

For full-stack setup, MySQL configuration, API details, and current feature
limitations, see the [repository README](../README.md).

From this directory:

```sh
npm ci
npm run dev
```

The client uses React, Vite, React Router, TanStack Query, Axios, Recharts, and
LESS. It proxies `/api` to the Express API at `http://127.0.0.1:3000`.

Run the available client checks with:

```sh
npm run lint
npm run build
```
