# Task Manager API

A RESTful API built with Node.js and Express.js for managing daily tasks.

## Features

- **Root & Health Check:** Endpoints for API status and health check (`/` and `/health`).
- **CRUD Operations:**
  - `GET /tasks` - Fetch all tasks.
  - `GET /tasks/:id` - Fetch a specific task by ID.
  - `POST /tasks` - Create a new task (validation included).
  - `PATCH /tasks/:id` - Update task title or status (`done`).
  - `DELETE /tasks/:id` - Delete a task by ID.
- **Interactive API Documentation:** Integrated with Swagger UI at `/docs`.

## Setup & Running Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/dalia-zaki/TASK-API.git](https://github.com/dalia-zaki/TASK-API.git)
   cd TASK-API