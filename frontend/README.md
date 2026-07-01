# Petal Tasks – Frontend 🌸

A soft, feminine React + MUI frontend for the Petal Tasks Todo List
application, styled with a blush pink and lavender theme.

## Setup

Make sure the **backend** is running first (see backend README), then:

```bash
cd frontend
npm install
npm run dev
```

The app runs on **http://localhost:5173** and talks to the backend at
`http://localhost:5000/api/todos`.

## Features

- Add, edit, complete, and delete todos
- Empty-state, loading, and error messaging
- Filter by All / Active / Done, plus a search box (bonus task)
- Responsive layout for desktop and mobile
- Feminine theme: blush pink + lavender palette, rounded cards, flower icons

## Notes

- API base URL is set in `src/api/todoApi.js`. Update it if your backend runs
  on a different port.
