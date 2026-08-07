# Student Management API

A simple Express.js REST API for managing student records, built using the MVC (Model-View-Controller) pattern. Data is stored in-memory for this version — database integration is planned for a future update.

## Features

- Full CRUD operations for student records
- MVC folder structure (routes, controllers, data, middleware)
- Request validation using `express-validator`
- Centralized error-handling middleware
- Proper HTTP status codes for all responses
- Duplicate email prevention on student creation

## Tech Stack

- Node.js
- Express.js
- express-validator
- cors

## Project Structure

```
server/
├── routes/
│   └── studentRoutes.js
├── controllers/
│   └── studentController.js
├── middlewares/
│   ├── studendValadation.js
│   └── errorHandler.js
├── data/
│   └── data.js
├── server.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Installation

```bash
git clone <your-repo-url>
cd server
npm install
```

### Running the server

```bash
node server.js
```

The server will start on:
```
http://localhost:3000
```

## API Endpoints

Base URL: `http://localhost:3000/students`

| Method | Endpoint | Description | Validation |
|--------|----------|--------------|------------|
| GET | `/students` | Get all students | — |
| GET | `/students/:id` | Get a single student by ID | — |
| POST | `/students/createStudent` | Create a new student | Yes |
| PUT | `/students/:id` | Update an existing student | — |
| DELETE | `/students/:id` | Delete a student | — |

## Request Body Example (Create / Update)

```json
{
  "name": "Ali Raza",
  "age": 21,
  "course": "Computer Science",
  "email": "ali.raza@example.com",
  "enrolledYear": 2023
}
```

## Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success (get, update, delete) |
| 201 | Student successfully created |
| 400 | Validation error — invalid or missing fields |
| 404 | Student not found |
| 409 | Conflict — a student with this email already exists |
| 500 | Unexpected server error (caught by error-handling middleware) |

## Example Responses

**GET /students/1** — 200
```json
{
  "id": 1,
  "name": "Ali Raza",
  "age": 21,
  "course": "Computer Science",
  "email": "ali.raza@example.com",
  "enrolledYear": 2023
}
```

**GET /students/999** — 404
```json
{
  "error": "Student not found"
}
```

**POST /students/createStudent** with missing fields — 400
```json
{
  "errors": [
    {
      "type": "field",
      "msg": "Course is required",
      "path": "course",
      "location": "body"
    }
  ]
}
```

**DELETE /students/3** — 200
```json
{
  "message": "Student deleted successfully",
  "remaining": [ /* updated array */ ],
  "deleted": { /* the removed student object */ }
}
```

## Error Handling

All unexpected server errors are caught by a centralized error-handling middleware (`middlewares/errorHandler.js`), which returns a consistent JSON error response instead of crashing the server or leaking a stack trace to the client.

```json
{
  "success": false,
  "error": "error message here"
}
```

## Notes

- Data is currently stored in-memory (`data/data.js`) and will reset whenever the server restarts.
- Database integration (e.g., MongoDB) is planned for a future session.
- A frontend client (built separately) will consume this API.

## Author

Ammar — Full Stack Development Intern, Think and Code Pvt Ltd
