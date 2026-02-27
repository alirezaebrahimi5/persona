"""Search: signals and users with filters."""

from fastapi import APIRouter

from app.api.deps import CurrentUserOptional, Services
from app.api.schemas import SearchResponse
from app.api.serializers import signal_to_response, user_to_response

router = APIRouter(prefix="/search", tags=["search"])


@router.get("", response_model=SearchResponse, summary="Search signals and users")
async def search(
    q: str = "",
    type: str = "all",  # all | signals | users
    mbti: str | None = None,
    author_mbti: str | None = None,
    min_depth_score: int | None = None,
    looking_for: str | None = None,
    relationship_goal: str | None = None,
    has_photo: bool = False,
    language: str | None = None,
    limit: int = 50,
    offset: int = 0,
    current_user: CurrentUserOptional = None,
    services: Services = None,
):
    """
    Search signals (body, prompt, author) and/or users (username, mbti, bio).
    Use **type**: `signals`, `users`, or `all`.
    Optional filters: **mbti** (users), **author_mbti** (signals), **min_depth_score**, **looking_for**, **relationship_goal**, **has_photo**, **language**.
    """
    auth, signals_svc, *_ = services
    exclude_user_id = current_user.id if current_user else None
    signals = []
    users = []
    if type in ("all", "signals"):
        signals = await signals_svc.search_signals(
            q=q,
            author_mbti=author_mbti,
            limit=limit,
            offset=offset,
        )
    if type in ("all", "users"):
        users = await auth.search_users(
            q=q,
            mbti=mbti,
            min_depth_score=min_depth_score,
            looking_for=looking_for,
            relationship_goal=relationship_goal,
            has_photo=has_photo,
            language=language,
            exclude_user_id=exclude_user_id,
            limit=limit,
            offset=offset,
        )
    return SearchResponse(
        signals=[signal_to_response(s) for s in signals],
        users=[user_to_response(u) for u in users],
    )
