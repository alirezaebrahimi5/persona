# Persona Backend

FastAPI backend with **clean architecture**: domain, application (use cases), infrastructure (PostgreSQL + repositories), and API layers.

## Run with Docker (recommended)

From the **project root** (where `docker-compose.yml` is):

```bash
docker compose up --build
```

- Frontend: http://localhost (port 80)
- API (direct): http://localhost:8000
- API docs: http://localhost:8000/docs

## Run locally (without Docker)

### Prerequisites

- PostgreSQL 14+ (create DB and user, or use Docker for Postgres only: `docker run -e POSTGRES_USER=persona -e POSTGRES_PASSWORD=persona -e POSTGRES_DB=persona -p 5432:5432 postgres:16-alpine`)

### Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
```

### Run

```bash
export DATABASE_URL="postgresql+asyncpg://persona:persona@localhost:5432/persona"
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API: http://localhost:8000
- Docs: http://localhost:8000/docs

## Environment

Optional `.env` in `backend/` (or set in Docker):

- `SECRET_KEY` – JWT secret (default: change-me-in-production)
- `DATABASE_URL` – PostgreSQL URL, e.g. `postgresql+asyncpg://user:pass@host:5432/dbname`
- `CORS_ORIGINS` – comma-separated origins

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login or register (returns `access_token` + user) |
| GET | `/api/auth/me` | Current user (Bearer token) |
| GET | `/api/users/me` | Current user profile |
| PATCH | `/api/users/me` | Update profile |
| GET | `/api/users/{id}` | Get user by id |
| GET | `/api/users/me/bookmarks` | Get bookmarks (signals, profiles, matches) |
| POST | `/api/users/me/bookmarks/signals/{id}` | Toggle signal bookmark |
| POST | `/api/users/me/bookmarks/profiles/{id}` | Toggle profile bookmark |
| POST | `/api/users/me/bookmarks/matches/{id}` | Toggle match bookmark |
| GET | `/api/users/me/following` | List following |
| POST | `/api/users/me/following/{id}` | Toggle follow |
| GET | `/api/signals` | Feed (`?following=1` or `?bookmarks=1`) |
| GET | `/api/signals/my-votes` | Current user's votes (Bearer) |
| GET | `/api/signals/{id}` | Single signal |
| POST | `/api/signals` | Create signal (Bearer) |
| POST | `/api/signals/{id}/vote` | Set/remove vote (Bearer) |
| GET | `/api/signals/{id}/quotes` | Quotes for signal |
| POST | `/api/signals/{id}/quotes` | Add quote (Bearer) |
| GET | `/api/matches` | Matches for current user (Bearer) |
| GET | `/api/matches/{user_id}/insight` | Match insight (Bearer) |
| GET | `/api/chats` | Conversation list (Bearer) |
| GET | `/api/chats/{user_id}/messages` | Messages (Bearer) |
| POST | `/api/chats/{user_id}/messages` | Send message (Bearer) |

Responses use **camelCase** to match the frontend (e.g. `authorId`, `createdAt`).

## Connecting the frontend

1. Point the frontend to `http://localhost:8000` (e.g. env `VITE_API_URL=http://localhost:8000`).
2. After login, send `Authorization: Bearer <access_token>` on requests that require auth.
3. Use the same request/response shapes as in the API (see OpenAPI at `/docs`).

## Project structure (clean architecture)

- `app/domain/` – entities (User, Signal, Quote, Vote, etc.)
- `app/application/` – repository interfaces (ports) and use-case services
- `app/infrastructure/` – SQLAlchemy models, DB session, concrete repositories
- `app/api/` – FastAPI routers, Pydantic schemas, dependencies
- `app/core/` – config, JWT, password hashing
