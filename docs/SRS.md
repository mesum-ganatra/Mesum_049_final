# Software Requirements Specification: Student Task Tracker

| Item | Detail |
|---|---|
| Student | Muhammad Mesum |
| Roll No | 049 |
| Section | _to fill_ |
| Course | Web Technologies Lab, Final Term, Fall 2026 |
| Instructors | Umair Khan / Zoha Mobin |
| Date | 23 December 2026 |
| App option | A: Student Task Tracker |

## 1. Overview

Student Task Tracker is a full-stack web app for managing study tasks. A user can add, view, edit and delete tasks, mark them Done or Pending with one click, search and filter them, and see how many are still pending. Data is stored in a cloud database, so it remains after a server restart.

There is no login; all visitors share one task list (the exam does not ask for accounts).

## 2. Technology Stack

| Layer | Choice |
|---|---|
| Frontend | React (Vite), plain CSS |
| Backend | Node.js + Express REST API |
| Database | Supabase (PostgreSQL) |
| Hosting | Vercel (frontend), Render (backend) |
| Testing | Thunder Client or Postman |

**Data flow:** Browser → React app → Express API → Supabase. The frontend never connects to the database.

## 3. Functional Requirements

| ID | Feature | Requirement | Component | Endpoint |
|---|---|---|---|---|
| F1 | List tasks | Show all tasks as cards, newest first | TaskList, TaskCard | `GET /api/tasks` |
| F2 | Add task | Form with title, description, priority, due date, status | TaskForm | `POST /api/tasks` |
| F3 | Form validation | Show a message for each empty or invalid field before sending | TaskForm | none |
| F4 | Edit task | Same form, pre-filled with the task; can be cancelled | TaskForm | `PATCH /api/tasks/:id` |
| F5 | Delete task | Ask for confirmation, then remove | TaskCard | `DELETE /api/tasks/:id` |
| F6 | Search | Search by title, ignoring case | FilterBar | none (filters loaded data) |
| F7 | Status filter | All / Pending / Done | FilterBar | none (filters loaded data) |
| F8 | Done/Pending toggle | One click changes the status | TaskCard | `PATCH /api/tasks/:id` |
| F9 | Pending count | Count of all pending tasks, not affected by filters | Header | from `GET /api/tasks` |
| F10 | Loading state | Show "Loading..." while data loads | App | all |
| F11 | Error state | Friendly message if an API call fails | ErrorMessage | all |
| F12 | Responsive UI | Usable on phone and desktop | all | none |

## 4. Data Model

Table `tasks`:

| Database column | API field | Type | Rules |
|---|---|---|---|
| `id` | `id` | integer, auto | primary key |
| `title` | `title` | text | required, 1–100 characters after trimming |
| `description` | `description` | text | required, 1–500 characters after trimming |
| `priority` | `priority` | text | required: `Low`, `Medium`, `High` |
| `due_date` | `dueDate` | date | required, real date as `YYYY-MM-DD` |
| `status` | `status` | text | `Pending` (default) or `Done` |
| `created_at` | `createdAt` | timestamptz | set by the database |

Row Level Security is enabled with no public policies. Only the backend, using the secret key, can read or write.

## 5. REST API

| Method | URL | Request body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/tasks` | none | 200, array of tasks | 500 |
| GET | `/api/tasks/:id` | none | 200, one task | 404, 500 |
| POST | `/api/tasks` | title, description, priority, dueDate, status (optional) | 201, created task | 400, 500 |
| PATCH | `/api/tasks/:id` | any of the task fields | 200, updated task | 400, 404, 500 |
| DELETE | `/api/tasks/:id` | none | 200, `{ "message": "Task deleted" }` | 404, 500 |

Rules:

- Every response is JSON. Errors look like `{ "message": "Task not found" }`.
- The server validates all input, even though the form also does.
- 400: missing or invalid field, empty PATCH body, or malformed JSON.
- 404: the id does not exist or is not a positive whole number, or the route is unknown.
- 500: any unexpected database or server error, caught with `try/catch`. No internal details are sent to the user.

## 6. Architecture and Folder Structure

```
Muhammad Mesum_049_Final/
├── frontend/
│   ├── src/
│   │   ├── api/tasksApi.js            all calls to the backend
│   │   ├── components/
│   │   │   ├── Header.jsx             title and pending count
│   │   │   ├── TaskForm.jsx           add and edit, with validation
│   │   │   ├── FilterBar.jsx          search and status filter
│   │   │   ├── TaskList.jsx           list and empty state
│   │   │   ├── TaskCard.jsx           one task: toggle, edit, delete
│   │   │   └── ErrorMessage.jsx
│   │   ├── App.jsx                    state and data loading
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/supabase.js         database client
│   │   ├── routes/taskRoutes.js       URL to controller
│   │   ├── controllers/taskController.js
│   │   ├── validators/taskValidator.js
│   │   ├── middleware/errorHandler.js
│   │   ├── app.js                     Express, CORS, routes
│   │   └── server.js                  starts on PORT
│   ├── .env.example
│   └── package.json
├── database/schema.sql
├── docs/SRS.md
├── .gitignore
└── README.md
```

## 7. Configuration and Security

| File | Variable | Purpose |
|---|---|---|
| `backend/.env` | `PORT` | API port (5000 locally) |
| `backend/.env` | `SUPABASE_URL` | Supabase project URL |
| `backend/.env` | `SUPABASE_SERVICE_ROLE_KEY` | secret key, backend only |
| `backend/.env` | `CORS_ORIGIN` | allowed frontend address |
| `frontend/.env` | `VITE_API_URL` | backend address |

`.gitignore` excludes `node_modules`, `venv`, `.env` and build output. Keys are never written in code or pushed to GitHub.

## 8. Deployment

1. Supabase: create a project and run `database/schema.sql` in the SQL Editor.
2. Render: new Web Service, root directory `backend`, build `npm install`, start `npm start`, add the backend variables.
3. Vercel: new project, root directory `frontend`, add `VITE_API_URL` with the Render URL.
4. Render: set `CORS_ORIGIN` to the Vercel URL and redeploy.
5. On the live URL, add, edit, toggle and delete a task and check the Supabase table.

If a host fails for reasons outside our control, save the logs and show them to the instructor.

Render's free service sleeps when idle, so open the API URL once before the instructor checks.

## 9. Git Plan

The repository is inside the project folder, and the student makes every commit, merge and push.

Branches: commit 1 is made on `main`. All later work is done on `mesum`, which is merged into `main` after commit 5 and before deployment.

| # | Commit message | Contents |
|---|---|---|
| 1 | Add SRS and project setup | SRS, .gitignore |
| 2 | Add database schema and task API | database, backend |
| 3 | Add task list and add/edit form | frontend CRUD |
| 4 | Add search, filter, toggle and pending count | special features |
| 5 | Add README and deployment settings | README, fixes |

## 10. Time Plan (2 hours)

| Minutes | Work |
|---|---|
| 0–10 | Git, GitHub repo, Supabase project |
| 10–35 | Backend and endpoint tests |
| 35–65 | Frontend and features |
| 65–85 | Deployment |
| 85–115 | Screenshots and documentation PDF |
| 115–120 | Zip and submit |

## 11. Acceptance Checklist

| Marks | Check |
|---|---|
| 5 | Server runs, CORS works, `.env` used, clean structure |
| 12 | All 5 endpoints work and are tested with a success and an error case |
| 9 | Correct 200/201/400/404/500, validation and error handling |
| 6 | Data is in Supabase and remains after a restart |
| 10 | List, add, edit and delete work through the API |
| 8 | Search, status filter, toggle and pending count work |
| 6 | Components, form validation, loading/error states, responsive UI |
| 12 | Both deployed and the live app works end to end |
| 4 | 5+ commits, `.gitignore`, README, pushed to GitHub |
| 8 | Documentation PDF complete |

## 12. Submission

### Documentation PDF: `049_Muhammad Mesum_Final.pdf`

Written in MS Word and exported as PDF.

- [ ] Cover page: name, roll no, section, option, stack, and clickable Live App, Live API and GitHub links
- [ ] Overview (4–5 lines) and why this stack
- [ ] Screenshot of frontend and backend folders in VS Code
- [ ] Screenshot of the Supabase table with sample data, and the field/type table
- [ ] API table, and a Thunder Client screenshot of each endpoint, including a 400 and a 404
- [ ] Each feature: screenshot and 2–3 lines on what it does, which component and which endpoint
- [ ] Screenshots of successful deploys, environment variables (values hidden) and the live app with the URL bar
- [ ] Screenshots of `git log --oneline` and the GitHub repository
- [ ] AI tools used, 3–5 example prompts, and what you changed or fixed yourself
- [ ] Challenges and solutions, and steps to install and run

### Final steps

- [ ] Folder name follows `RollNo_Name_Final`
- [ ] Zip the project without `node_modules`, `venv` or `.env`
- [ ] Submit the PDF and zip before time ends
- [ ] Keep the project open until the instructor has checked it
