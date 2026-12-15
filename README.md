# Crowd Management System

A React and Vite frontend foundation with a responsive login screen and client-side routing.

## Getting started

```sh
npm install
npm run dev
```

The app redirects `/` to `/login`. Run `npm run build` to create a production build and `npm run lint` to check the source.

## Current structure

- `src/pages/` contains routed screens.
- `src/services/` contains API access. The login form currently calls the public JSONPlaceholder `/users/1` endpoint as a connectivity demo; it does not authenticate credentials.
- `src/components/`, `src/hooks/`, and `src/utils/` are available for shared UI, hooks, and helpers as the app grows.
