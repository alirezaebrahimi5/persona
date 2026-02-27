# Persona App

Full-stack app: React (Vite) frontend + FastAPI backend + PostgreSQL.

## Run everything with one command

From the project root:

```bash
docker compose up --build
```

Then open:

- **App (frontend):** http://localhost
- **API docs:** http://localhost:8000/docs
- **API (direct):** http://localhost:8000

The frontend is served on port 80 and proxies `/api` to the backend, so you can use the app at a single origin.

## What runs

| Service   | Image / build | Port | Description        |
|----------|----------------|------|--------------------|
| postgres | postgres:16-alpine | 5432 (host) | PostgreSQL database |
| backend  | `./backend` Dockerfile | 8000 | FastAPI app (PostgreSQL) |
| frontend | `./frontend` Dockerfile | 80  | Nginx serving built React app + API proxy |

## Stop

```bash
docker compose down
```

To remove the database volume as well:

```bash
docker compose down -v
```

## Local development (without Docker)

- **Backend:** see [backend/README.md](backend/README.md) (PostgreSQL + venv).
- **Frontend:** `cd frontend && npm install && npm run dev` (Vite on port 5173).
