# To-Do List Backend (Node.js + Express + MongoDB)

## Setup
```bash
npm install
# edit .env if needed (PORT, MONGO_URI)
npm run dev      # auto-restart on changes
# or
npm start
```
You need MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string in `MONGO_URI`.

## Todo fields
| Field       | Type    | Notes                              |
|-------------|---------|------------------------------------|
| title       | String  | required, max 200 chars            |
| description | String  | optional                           |
| completed   | Boolean | default `false`                    |
| priority    | String  | `low` / `medium` / `high` (default `medium`) |
| dueDate     | Date    | optional, ISO string               |
| createdAt / updatedAt | Date | automatic                 |

## Endpoints (base: `/api/todos`)
| Method | Path                | Description |
|--------|---------------------|-------------|
| GET    | `/`                 | List todos. Query: `completed=true/false`, `priority`, `search`, `page`, `limit` |
| GET    | `/:id`              | Get one todo |
| POST   | `/`                 | Create todo |
| PUT    | `/:id`              | Update todo (send only fields to change) |
| PATCH  | `/:id/toggle`       | Flip `completed` |
| DELETE | `/:id`              | Delete todo |
| DELETE | `/completed`        | Delete all completed todos |

## Live URL
Base URL: `https://todo-backend-xfll.onrender.com/api/todos`
(local: `http://localhost:5000/api/todos`)

## Example
```bash
curl -X POST https://todo-backend-xfll.onrender.com/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","priority":"high","dueDate":"2026-12-05"}'
```
