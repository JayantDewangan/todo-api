# Todo List REST API

A RESTful API for managing todo tasks, built with Node.js and Express.js. This project was developed as part of an assignment to plan and implement CRUD operations for a Todo List application.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Module System:** ES Modules
- **Deployment:** Render

## Project Structure

```
todo-api/
├── routes/
│   └── tasks.js
├── index.js
├── package.json
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js v18 or above
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/yourusername/todo-api.git
cd todo-api
npm install
```

### Running Locally

```bash
npm run dev
```

The server will start at `http://localhost:8000`.

## API Endpoints

### Base URL

```
http://localhost:8000
```

For the deployed version, replace with the Render URL.

---

### Get All Tasks

```
GET /tasks
```

Returns an array of all tasks.

**Response**

```json
[
  {
    "id": "a1b2c3d4-...",
    "title": "Buy groceries",
    "completed": false
  }
]
```

---

### Get a Single Task

```
GET /tasks/:id
```

**URL Parameter:** `id` — the unique ID of the task

**Response**

```json
{
  "id": "a1b2c3d4-...",
  "title": "Buy groceries",
  "completed": false
}
```

---

### Create a Task

```
POST /tasks
```

**Request Body**

```json
{
  "title": "Buy groceries"
}
```

**Response** — `201 Created`

```json
{
  "id": "a1b2c3d4-...",
  "title": "Buy groceries",
  "completed": false
}
```

---

### Update a Task Title

```
PUT /tasks/:id
```

**Request Body**

```json
{
  "title": "Buy groceries and vegetables"
}
```

**Response**

```json
{
  "id": "a1b2c3d4-...",
  "title": "Buy groceries and vegetables",
  "completed": false
}
```

---

### Toggle Completed Status

```
PATCH /tasks/:id
```

**Request Body**

```json
{
  "completed": true
}
```

**Response**

```json
{
  "id": "a1b2c3d4-...",
  "title": "Buy groceries and vegetables",
  "completed": true
}
```

---

### Delete a Task

```
DELETE /tasks/:id
```

**Response**

```json
{
  "message": "Task deleted successfully"
}
```

---

## Error Responses

All endpoints return appropriate HTTP status codes.

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Bad request, e.g. missing title |
| 404 | Task not found |
| 500 | Internal server error |

## Notes

- Task IDs are generated using `crypto.randomUUID()`, which is built into Node.js and requires no external package.
- Data is stored in memory. Since there is no database attached, all tasks will reset when the server restarts. This is intentional for this stage of development.
- The API follows REST conventions — each endpoint has a single responsibility and uses the appropriate HTTP method for its operation.