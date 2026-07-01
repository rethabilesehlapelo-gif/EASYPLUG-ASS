# Petal Tasks – Backend 🌸

A Node.js + Express REST API for the Petal Tasks Todo List application.

## Data storage

This project uses a **JSON file** (`data/todos.json`) as its data store, read and
written through a small helper (`data/store.js`). This was chosen instead of a
full database because it keeps the assessment easy to run locally with zero
configuration, while still persisting data between server restarts (unlike a
plain in-memory array).

## Setup

```bash
cd backend
npm install
npm run dev      # starts with nodemon on http://localhost:5000
# or
npm start
```

The server runs on **http://localhost:5000** by default. You can override the
port with a `PORT` environment variable.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/todos | Get all todos |
| GET | /api/todos/:id | Get a single todo |
| POST | /api/todos | Create a todo (`{ title, description? }`) |
| PUT/PATCH | /api/todos/:id | Update a todo |
| DELETE | /api/todos/:id | Delete a todo |

## Validation

Validation is handled with **Yup**. Creating a todo requires a non-empty
`title`. Invalid requests return `400` with a list of error messages.

## Assumptions

- No authentication is required (single-user, local use).
- `id` is generated server-side using `uuid`.
- `completed` defaults to `false` on creation.
