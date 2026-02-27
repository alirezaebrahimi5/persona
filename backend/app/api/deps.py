"""FastAPI dependencies: DB session, current user, services."""

from typing import Annotated, Optional

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.infrastructure.database import get_db, async_session_factory
from app.infrastructure.repositories import (
    UserRepositoryImpl,
    SignalRepositoryImpl,
    QuoteRepositoryImpl,
    VoteRepositoryImpl,
    BookmarkRepositoryImpl,
    FollowRepositoryImpl,
    MatchRepositoryImpl,
    ChatRepositoryImpl,
)
from app.application.services import (
    AuthService,
    SignalService,
    BookmarkService,
    FollowService,
    MatchService,
    ChatService,
)
from app.domain.entities import User
from app.core.security import decode_access_token

security = HTTPBearer(auto_error=False)


async def get_current_user_optional(
    db: Annotated[AsyncSession, Depends(get_db)],
    credentials: Annotated[Optional[HTTPAuthorizationCredentials], Depends(security)],
) -> Optional[User]:
    if not credentials or not credentials.credentials:
        return None
    user_id = decode_access_token(credentials.credentials)
    if not user_id:
        return None
    user_repo = UserRepositoryImpl(db)
    auth = AuthService(user_repo)
    return await auth.get_current_user(user_id)


async def get_current_user(
    user: Annotated[Optional[User], Depends(get_current_user_optional)],
) -> User:
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )
    return user


# Optional current user (for feed that can work without auth)
CurrentUserOptional = Annotated[Optional[User], Depends(get_current_user_optional)]
CurrentUser = Annotated[User, Depends(get_current_user)]


def _make_services(session: AsyncSession) -> tuple[
    AuthService,
    SignalService,
    BookmarkService,
    FollowService,
    MatchService,
    ChatService,
]:
    user_repo = UserRepositoryImpl(session)
    signal_repo = SignalRepositoryImpl(session)
    quote_repo = QuoteRepositoryImpl(session)
    vote_repo = VoteRepositoryImpl(session)
    bookmark_repo = BookmarkRepositoryImpl(session)
    follow_repo = FollowRepositoryImpl(session)
    match_repo = MatchRepositoryImpl(session, user_repo)
    chat_repo = ChatRepositoryImpl(session)

    auth = AuthService(user_repo)
    signals = SignalService(
        signal_repo, quote_repo, vote_repo, user_repo, follow_repo
    )
    bookmarks = BookmarkService(bookmark_repo)
    follow = FollowService(follow_repo)
    match = MatchService(match_repo)
    chat = ChatService(chat_repo)
    return auth, signals, bookmarks, follow, match, chat


async def get_services(
    db: Annotated[AsyncSession, Depends(get_db)],
) -> tuple[
    AuthService,
    SignalService,
    BookmarkService,
    FollowService,
    MatchService,
    ChatService,
]:
    return _make_services(db)


Services = Annotated[
    tuple[
        AuthService,
        SignalService,
        BookmarkService,
        FollowService,
        MatchService,
        ChatService,
    ],
    Depends(get_services),
]
