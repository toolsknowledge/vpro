# Courses CRUD (FastAPI + MongoDB + React)

## Backend
    cd backend
    python3 -m venv venv && source venv/bin/activate
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000      # docs: http://localhost:8000/docs

## Frontend
    cd frontend
    npm install
    npm run dev                                # http://localhost:5173

Flow: Register -> Login (JWT returned, stored in localStorage) -> axios adds
`Authorization: Bearer <token>` -> protected /courses GET/POST/PUT/DELETE.
