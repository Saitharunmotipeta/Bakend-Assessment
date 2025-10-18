# Interview Tracker Backend

A Node.js + Express backend to manage candidate interviews, supporting both **in-memory storage** for rapid prototyping and **MongoDB** for persistent data.

## Features

- Candidate registration, update, fetch, and deletion (single & bulk)
- Interview scheduling, update, fetch, and deletion (single & bulk)
- Dual storage: toggle between **in-memory arrays** and **MongoDB** with `USE_MONGO`
- Input validation, error handling, and relationship modeling between candidates and interviews
- Ready for Postman testing, clean architecture, and easy extensions

## Quick Setup

1. Clone the repo: `git clone <repo-url>`
2. Install dependencies: `npm install`
3. Configure `.env`:

PORT=3000  
MONGO_URI=<your-mongodb-uri>

4. Toggle storage in `src/utils/config.js`:

export const USE_MONGO = true; // true for MongoDB, false for in-memory

5. Run the server: `npm start`  
Server runs at: `http://localhost:3000`

## Endpoints

**Candidates:**  
POST /api/candidates
POST /api/candidates/bulk
GET /api/candidates
GET /api/candidates/:id
PUT /api/candidates/:id
DELETE /api/candidates/:id
DELETE /api/candidates

**Interviews:**  
POST /api/interviews 
POST /api/interviews/bulk
GET /api/interviews
GET /api/interviews/:id
PUT /api/interviews/:id
DELETE /api/interviews/:id
DELETE /api/interviews

## Example JSON

**Candidate:**

{ "name": "John Doe", "email": "john@example.com", "phone": "1234567890", "appliedPosition": "Backend Developer" }

**Interview:**

{ "candidate": "<candidate-id>", "interviewer": "Jane Smith", "date": "2025-10-20T10:00:00Z" }

## Highlights

- Switch seamlessly between **in-memory prototype** and **MongoDB production-ready** storage
- Full CRUD functionality for both candidates and interviews
- Demonstrates validation, error handling, and relationship modeling between entities
- Optimized for Postman testing and rapid prototyping
- Clean, extendable architecture suitable for real-world backend applications
