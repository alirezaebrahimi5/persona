from .auth import router as auth_router
from .users import router as users_router
from .signals import router as signals_router
from .matches import router as matches_router
from .chats import router as chats_router
from .search import router as search_router

__all__ = [
    "auth_router",
    "users_router",
    "signals_router",
    "matches_router",
    "chats_router",
    "search_router",
]
