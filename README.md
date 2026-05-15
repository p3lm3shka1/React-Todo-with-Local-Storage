# React Todo Monorepo

Monorepo with:

- `client/` — Vite + React + TypeScript + existing SCSS partial/theme system
- `server/` — Node.js + Express + TypeScript + JSON-file todo storage

## Features

- Todo field name is `text`
- UUID string ids
- New todos are inserted at the top
- Optimistic UI for create/update/delete/clear/reorder
- Filter (`all | active | completed`) behavior preserved
- Theme toggle behavior preserved (theme + filter persisted in localStorage)
- Drag-and-drop reorder via `dnd-kit`
- Reorder persistence through `PUT /api/todos/reorder`
- No pagination
- Vite dev proxy routes `/api` to the server

## Scripts

From repository root:

- `npm run dev` — run client and server together
- `npm run dev:client` — run only client
- `npm run dev:server` — run only server
- `npm run build` — build client and server
- `npm run lint` — lint/typecheck client and server

## API

- `GET /api/health`
- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id`
- `DELETE /api/todos/:id`
- `POST /api/todos/clear-completed`
- `PUT /api/todos/reorder`
