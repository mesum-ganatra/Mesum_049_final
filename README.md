# Tasko: Student Task Tracker

A full-stack CRUD app to add, edit, delete, search and filter study tasks, mark them Done or Pending, and see how many are pending.

**Muhammad Mesum, Roll No 049**, Web Technologies Lab, Final Term (Option A).

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Backend | Node.js + Express |
| Database | Supabase (PostgreSQL) |
| Hosting | Vercel (frontend), Render (backend) |

## Project structure

- `frontend/` React app
- `backend/` REST API
- `database/schema.sql` table and sample data
- `docs/SRS.md` requirements

## Run locally

Needs Node.js 20.19 or newer and a Supabase project.

1. In Supabase, open **SQL Editor** and run `database/schema.sql`.
2. Start the backend:

```
cd backend
npm install
copy .env.example .env
npm start
```

Before `npm start`, put your Supabase URL and secret key in `backend/.env`.

3. In a second window, start the frontend:

```
cd frontend
npm install
npm run dev
```

4. Open http://localhost:5173

The frontend calls `http://localhost:5000` by default. To use another address, set `VITE_API_URL` in `frontend/.env`.

## API

| Method | URL | Success | Errors |
|---|---|---|---|
| GET | `/api/tasks` | 200 | 500 |
| GET | `/api/tasks/:id` | 200 | 404, 500 |
| POST | `/api/tasks` | 201 | 400, 500 |
| PATCH | `/api/tasks/:id` | 200 | 400, 404, 500 |
| DELETE | `/api/tasks/:id` | 200 | 404, 500 |

Example body for POST:

```json
{ "title": "Exam", "description": "Submit project", "priority": "High", "dueDate": "2026-12-23" }
```

## Deployment

**Render (backend):** Web Service, root directory `backend`, build command `npm install`, start command `npm start`. Environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGIN` (the Vercel address).

**Vercel (frontend):** root directory `frontend`, framework Vite. Environment variable: `VITE_API_URL` (the Render address).
