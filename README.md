# Task Management System API

A beginner-friendly REST API built with Node.js, Express.js, MongoDB and Mongoose. It lets you create, view, update, delete, search, filter and sort tasks.

## Features
- Create, view all, view one, update and delete tasks (CRUD)
- Status filter: `Pending`, `In Progress`, `Completed`
- Priority filter: `Low`, `Medium`, `High`
- Case-insensitive title search
- Sort by creation date or due date
- Task summary counts
- Mongoose validation, JSON errors and environment variables

## Tech stack
Node.js, Express.js, MongoDB, Mongoose, dotenv, Nodemon, Postman.

## Requirements
Install Node.js (LTS) and have MongoDB running locally, or create a MongoDB Atlas database.

## Setup
1. Extract the ZIP and open the `task-management-system` folder in VS Code.
2. Open the VS Code terminal in that folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` and rename the copy to `.env`.
5. Put your MongoDB connection string in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/task_management
   ```
   For Atlas, use your own connection string. Do not share or commit your `.env` file.
6. Start the development server:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5000/`. You should see a JSON server status message.

## API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Get task counts |

### Query parameters
- `?status=Pending`
- `?priority=High`
- `?search=assignment`
- `?sort=latest` or `?sort=oldest`
- `?sort=dueDate` or `?sort=dueDateLatest`

You can combine filters, for example:
`/api/tasks?status=Pending&priority=High&sort=latest`

### Example POST body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```
`title` is required. `status` defaults to `Pending`; `priority` defaults to `Medium`. `description` and `dueDate` are optional.

## Postman testing
Import `postman/Task-Management-API.postman_collection.json` into Postman. Select the collection variable `baseUrl` and set it to `http://localhost:5000`. Create a task first, copy its `_id`, and replace `{{taskId}}` in the collection variable before testing single-task, update and delete requests.

## Deployment
1. Create a MongoDB Atlas cluster and database user.
2. Deploy this repository to Render or another Node.js host.
3. Set environment variables in the hosting dashboard: `MONGO_URI` and (if required) `PORT`.
4. Use `npm install` as the build command and `npm start` as the start command.
5. Test the deployed base URL and all API endpoints in Postman.

Live API URL: Add your deployed URL here after deployment.

## GitHub commit history
Make at least 12 meaningful commits while building the project. Example sequence:
1. Create project folder and initialize npm
2. Install Express and development dependencies
3. Create Express server
4. Add MongoDB connection
5. Create task schema and model
6. Add task routes
7. Implement create task endpoint
8. Implement get tasks endpoint
9. Implement get task by ID endpoint
10. Implement update task endpoint
11. Implement delete task endpoint
12. Add filtering, search, sorting and stats
13. Add validation and error middleware
14. Add Postman collection and README

Do not create fake commit history; make commits as you complete each stage.

## AI usage note
AI assistance was used to help draft the initial project structure, explain code and troubleshoot. Review, test and understand every file before submission, and update this note to accurately describe your own use.

## Important
- `node_modules/` and `.env` are excluded by `.gitignore`.
- Never upload database credentials to GitHub.
- This project does not include frontend or authentication because they are not required for this milestone.
