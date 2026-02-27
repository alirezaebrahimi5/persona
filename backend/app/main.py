"""FastAPI application entrypoint."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.infrastructure.database import engine, Base
from app.api.routers import (
    auth_router,
    users_router,
    signals_router,
    matches_router,
    chats_router,
    search_router,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    await engine.dispose()


OPENAPI_TAGS = [
    {"name": "auth", "description": "Login, current user"},
    {"name": "users", "description": "Profile, bookmarks, following"},
    {"name": "signals", "description": "Feed, explore, create signal, vote (resonate/challenge), quotes"},
    {"name": "search", "description": "Search signals and users with filters"},
    {"name": "matches", "description": "Matches and compatibility insights"},
    {"name": "chats", "description": "Conversations and messages"},
]

app = FastAPI(
    title=settings.app_name,
    description="""
Persona API: feed, explore, search, bookmarks, follow, create signal, resonate/challenge, quotes, matches, chat.

- **Auth**: `POST /api/auth/login`, `GET /api/auth/me`
- **Profile**: `GET/PATCH /api/users/me`, `GET /api/users/{id}`
- **Bookmarks**: `GET /api/users/me/bookmarks`, `POST /api/users/me/bookmarks/signals|profiles|matches/{id}`
- **Follow**: `GET /api/users/me/following`, `POST /api/users/me/following/{id}`
- **Feed**: `GET /api/signals?following=1|bookmarks=1`
- **Explore**: `GET /api/signals/explore?sort=recent|trending|resonant`
- **Create signal**: `POST /api/signals`
- **Vote (resonate/challenge)**: `POST /api/signals/{id}/vote`
- **Search**: `GET /api/search?q=...&type=signals|users|all`
- **Swagger UI**: `/docs`, OpenAPI JSON: `/openapi.json`
    """,
    version="1.0.0",
    lifespan=lifespan,
    openapi_tags=OPENAPI_TAGS,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api")
app.include_router(users_router, prefix="/api")
app.include_router(signals_router, prefix="/api")
app.include_router(matches_router, prefix="/api")
app.include_router(chats_router, prefix="/api")
app.include_router(search_router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok"}
