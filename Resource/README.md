# Cloud Learning Resource Portal (MERN)

A MERN stack application where faculty members upload academic resources and students browse, filter, and download them by degree and academic year.

## Project Structure

```text
mern-learning-resource-portal/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    server.js
  frontend/
    src/
      components/
      context/
      pages/
      services/
```

## Features

- JWT authentication with role support (`student`, `faculty`)
- Faculty-only resource upload endpoint
- Cloudinary file storage integration
- Student resource browsing and filtering by degree/year
- Faculty resource management (list own uploads, delete)

## Backend Setup

1. Navigate to backend:
   - `cd backend`
2. Install dependencies:
   - `npm install`
3. Copy `.env.example` to `.env` and set values.
4. Start server:
   - `npm run dev`

### Backend Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/resources/upload` (faculty only)
- `GET /api/resources`
- `GET /api/resources/filter?degree=&year=`
- `GET /api/resources/:id`

Additional faculty management routes:

- `GET /api/resources/my`
- `DELETE /api/resources/:id`

## Frontend Setup

1. Navigate to frontend:
   - `cd frontend`
2. Install dependencies:
   - `npm install`
3. Start frontend:
   - `npm run dev`

The frontend expects backend at `http://localhost:5000`.
