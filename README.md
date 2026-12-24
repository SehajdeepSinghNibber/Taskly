# Taskly

Taskly is a full-stack task manager with a Next.js interface and an Express API. Users can create an account, sign in, and manage a private list of tasks with optional descriptions. Tasks are stored in MongoDB and scoped to the authenticated user.

## Features

- Account registration, login, logout, and session restoration
- JWT authentication stored in an HTTP-only cookie
- Authenticated, user-specific task creation, listing, updating, and deletion
- Dashboard search, recent-task filtering, newest-first display, and task counts
- Light and dark themes, with the selection stored in browser local storage
- Form validation and task create/edit/delete confirmation dialogs

Tasks currently have a title and optional description. Completion status, due dates, and reminders are not implemented.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript, Tailwind CSS |
| Client state and API | Zustand, Axios |
| Forms and validation | React Hook Form, Zod, `@hookform/resolvers` |
| UI | Radix UI Dialog, Motion, Lucide, Sonner |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens, HTTP-only cookies, bcryptjs |
| Supporting packages | CORS, cookie-parser, dotenv, Biome |

## Architecture

In development, the browser runs the frontend on port `3000` and sends credentialed API requests to the Express server, normally on port `8000`. In production, Next.js exports a static site to `client/dist`; Express serves those files and the API from the same origin.

The API signs a seven-day JWT containing the user's ID and sends it in an HTTP-only `jwt` cookie. Protected middleware verifies that cookie, loads the user, and attaches the user to the request. Every task query is scoped to that user. Each task references its owner through a MongoDB `ObjectId` (`Task.user` references `User`); user documents do not contain a separate task array.

```mermaid
flowchart LR
  Browser -->|Next.js UI / Axios| Express
  Express -->|JWT cookie on protected requests| Auth[Authentication middleware]
  Auth --> Controllers[Auth and task controllers]
  Controllers --> Mongoose
  Mongoose --> MongoDB
  Express -->|Production static files| Browser
```

## Repository layout

```text
client/
  src/app/             Next.js routes: landing, signup, login, dashboard
  src/components/      Landing, auth, dashboard, and shared UI
  src/lib/             Axios API client and error helper
  src/stores/          Zustand auth and task stores
  src/types/           Frontend domain types
server/
  src/config/          Environment configuration
  src/controllers/     Authentication and task handlers
  src/db/              MongoDB connection
  src/middleware/      JWT-protected route middleware
  src/models/          Mongoose user and task schemas
  src/routes/          Express route definitions
  src/types/           Express request type augmentation
  src/utils/           JWT cookie creation
  server.ts            Backend entry point
```

## Getting started

### Prerequisites

- Node.js and npm
- A reachable MongoDB instance (local or hosted)

Clone the repository and install each app's dependencies:

```bash
git clone https://github.com/SehajdeepSinghNibber/Taskly.git
cd Taskly
npm install --prefix server
npm install --prefix client
```

### Configure the backend

Create `server/.env`:

```dotenv
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/taskly
JWT_SECRET=replace-with-a-long-random-secret
NODE_ENV=development
```

`MONGO_URI` and `JWT_SECRET` must be configured. `PORT` defaults to `8000` if omitted. The development CORS rule is enabled when `NODE_ENV=development`.

### Configure the frontend

Create `client/.env.local` for local development:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
```

The frontend Axios client sets `withCredentials: true` so the browser sends and receives the authentication cookie. For same-origin production hosting, leave `NEXT_PUBLIC_API_URL` unset so API requests use the current origin.

### Run locally

Start the backend and frontend in separate terminals from the repository root:

```bash
npm run dev --prefix server
```

```bash
npm run dev --prefix client
```

Open `http://localhost:3000`. The backend listens on `http://localhost:8000` by default and connects to MongoDB before accepting requests.

### Build and run the single-origin production setup

The root package scripts build both apps and start the Express server:

```bash
npm run build
npm start
```

The build script installs server and client dependencies, compiles the server to `server/dist`, and exports the frontend to `client/dist`. Set `MONGO_URI`, `JWT_SECRET`, and `NODE_ENV=production` in the deployment environment; `PORT` is optional. Express serves the exported frontend and API from the same origin. The production cookie is secure and HTTP-only.

## Environment variables

| Variable | App | Required | Purpose |
| --- | --- | --- | --- |
| `PORT` | Backend | No | Express listen port; defaults to `8000`. |
| `MONGO_URI` | Backend | Yes | MongoDB connection string. |
| `JWT_SECRET` | Backend | Yes | Secret used to sign and verify JWTs. |
| `NODE_ENV` | Backend | Deployment-dependent | Set to `development` to enable the localhost CORS rule; set to `production` for secure cookies and the production static-site fallback. |
| `NEXT_PUBLIC_API_URL` | Frontend | No | API origin for browser requests. Set to `http://localhost:8000` for local development; leave unset for same-origin production. |

There is no committed environment example file. Do not commit populated `.env` or `.env.local` files.

## API

The backend mounts authentication routes under `/api/auth` and task routes under `/api/tasks`. Requests and responses use JSON. Successful registration and login set a `jwt` cookie; the token is not returned in the JSON body. Send credentials with browser requests (`withCredentials: true` in Axios or `credentials: "include"` in Fetch).

Protected endpoints require a valid `jwt` cookie. Missing or invalid cookies return `401`. The API does not implement a single-task `GET` endpoint.

### Authentication endpoints

| Method | Route | Purpose | Authentication |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account and sign in | No |
| `POST` | `/api/auth/log-in` | Sign in | No |
| `POST` | `/api/auth/log-out` | Clear the authentication cookie | No |
| `GET` | `/api/auth/check` | Return the current user | Yes |

Register with `POST /api/auth/register`:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "example-password"
}
```

Login with `POST /api/auth/log-in`:

```json
{
  "email": "alex@example.com",
  "password": "example-password"
}
```

Both return `200 OK` with a user object and set the `jwt` cookie:

```json
{
  "_id": "665000000000000000000001",
  "name": "Alex Morgan",
  "email": "alex@example.com"
}
```

`GET /api/auth/check` returns the same user shape. `POST /api/auth/log-out` returns:

```json
{
  "message": "Logged Out Successfully"
}
```

Registration requires all three fields and a password of at least six characters. The frontend signup form currently requires at least eight characters. Duplicate email registration returns `409`; missing fields return `400`. Login returns `400` for missing credentials and `401` for an unknown email or incorrect password.

### Task endpoints

All task endpoints require authentication. Task reads and mutations are restricted to the signed-in user's tasks.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/tasks` | List the signed-in user's tasks |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update a task owned by the user |
| `DELETE` | `/api/tasks/:id` | Delete a task owned by the user |

Create a task with `POST /api/tasks`:

```json
{
  "title": "Review project notes",
  "description": "Prepare questions for the next meeting"
}
```

Successful creation returns `201 Created`:

```json
{
  "message": "Task created successfully",
  "task": {
    "_id": "665000000000000000000002",
    "title": "Review project notes",
    "description": "Prepare questions for the next meeting",
    "user": "665000000000000000000001",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

`GET /api/tasks` returns `200 OK`:

```json
{
  "message": "Tasks fetched successfully",
  "tasks": []
}
```

Update with `PUT /api/tasks/:id`, using the same `title` and optional `description` fields as create. It returns `200 OK` with `message` and the updated `task`. Delete with `DELETE /api/tasks/:id`; it returns `200 OK` with `message` and the deleted `task`.

An empty or non-string title returns `400`. A non-string description returns `400`. Invalid task IDs return `400`; a nonexistent task or a task owned by another user returns `404`. API errors use a JSON `message` field.

## Future improvements

These are not implemented yet:

- Add task completion state, due dates, and reminders.
- Add pagination and explicit sorting to the task-list API.
- Add automated API tests for authentication, validation, and task ownership.
- Validate required secrets at startup and align signup password rules between frontend and backend.
- Add configurable allowed origins if the frontend and API are deployed on separate domains.

## Project status

The local development workflow and same-origin static production setup are represented in the current package scripts. There is no test script in either app's `package.json`. The root package metadata declares `ISC`, but the repository does not include a `LICENSE` file.