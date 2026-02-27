"""Application use cases - orchestrate domain logic via repositories."""

import uuid
from datetime import datetime, timezone
from typing import Optional

from app.domain.entities import (
    User,
    Signal,
    Quote,
    Vote,
    Match,
    MatchInsight,
    Bookmark,
    ChatMessage,
)
from app.application.repositories import (
    UserRepository,
    SignalRepository,
    QuoteRepository,
    VoteRepository,
    BookmarkRepository,
    FollowRepository,
    MatchRepository,
    ChatRepository,
)


def _now() -> datetime:
    return datetime.now(timezone.utc)


class AuthService:
    def __init__(self, user_repo: UserRepository):
        self._users = user_repo

    async def get_current_user(self, user_id: str) -> Optional[User]:
        return await self._users.get_by_id(user_id)

    async def get_by_email(self, email: str) -> Optional[User]:
        return await self._users.get_by_email(email)

    async def create_user(self, user: User) -> User:
        return await self._users.create(user)

    async def update_user(self, user: User) -> User:
        return await self._users.update(user)

    async def search_users(
        self,
        q: str = "",
        mbti: Optional[str] = None,
        min_depth_score: Optional[int] = None,
        looking_for: Optional[str] = None,
        relationship_goal: Optional[str] = None,
        has_photo: bool = False,
        language: Optional[str] = None,
        exclude_user_id: Optional[str] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> list[User]:
        return await self._users.search(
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


class SignalService:
    def __init__(
        self,
        signal_repo: SignalRepository,
        quote_repo: QuoteRepository,
        vote_repo: VoteRepository,
        user_repo: UserRepository,
        follow_repo: Optional[FollowRepository] = None,
    ):
        self._signals = signal_repo
        self._quotes = quote_repo
        self._votes = vote_repo
        self._users = user_repo
        self._follows = follow_repo

    async def get_feed(
        self,
        current_user_id: Optional[str] = None,
        following_only: bool = False,
        bookmarked_signal_ids: Optional[list[str]] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        author_ids = None
        signal_ids = None
        if following_only and current_user_id and self._follows:
            author_ids = await self._follows.list_following(current_user_id)
            if not author_ids:
                return []
        if bookmarked_signal_ids and len(bookmarked_signal_ids) > 0:
            signal_ids = bookmarked_signal_ids
        return await self._signals.list_feed(
            limit=limit,
            offset=offset,
            author_ids=author_ids,
            signal_ids=signal_ids,
        )

    async def get_signal(self, signal_id: str) -> Optional[Signal]:
        return await self._signals.get_by_id(signal_id)

    async def create_signal(
        self,
        author_id: str,
        body: str,
        prompt: Optional[str] = None,
    ) -> Signal:
        author = await self._users.get_by_id(author_id)
        if not author:
            raise ValueError("Author not found")
        signal = Signal(
            id=f"s_{uuid.uuid4().hex[:12]}",
            author_id=author_id,
            author_username=author.username,
            author_mbti=author.mbti,
            body=body,
            prompt=prompt,
            created_at=_now(),
        )
        return await self._signals.create(signal)

    async def set_vote(self, signal_id: str, user_id: str, vote_type: Optional[str]) -> Optional[Signal]:
        signal = await self._signals.get_by_id(signal_id)
        if not signal:
            return None
        prev = await self._votes.get(signal_id, user_id)
        # Decrement previous
        if prev:
            await self._votes.delete(signal_id, user_id)
            if prev.type == "up":
                signal.upvotes = max(0, signal.upvotes - 1)
            elif prev.type == "down":
                signal.downvotes = max(0, signal.downvotes - 1)
            elif prev.type == "resonate":
                signal.resonates = max(0, signal.resonates - 1)
            elif prev.type == "challenge":
                signal.challenges = max(0, signal.challenges - 1)
        # Increment new
        if vote_type:
            await self._votes.set(Vote(signal_id=signal_id, user_id=user_id, type=vote_type))
            if vote_type == "up":
                signal.upvotes += 1
            elif vote_type == "down":
                signal.downvotes += 1
            elif vote_type == "resonate":
                signal.resonates += 1
            elif vote_type == "challenge":
                signal.challenges += 1
        await self._signals.update(signal)
        return signal

    async def get_quotes(self, signal_id: str) -> list[Quote]:
        return await self._quotes.list_by_signal(signal_id)

    async def add_quote(
        self,
        signal_id: str,
        author_id: str,
        author_username: str,
        intent: str,
        body: str,
    ) -> Optional[Quote]:
        signal = await self._signals.get_by_id(signal_id)
        if not signal:
            return None
        quote = Quote(
            id=f"q_{uuid.uuid4().hex[:12]}",
            signal_id=signal_id,
            author_id=author_id,
            author_username=author_username,
            intent=intent,
            body=body,
            created_at=_now(),
        )
        created = await self._quotes.create(quote)
        signal.quote_count += 1
        await self._signals.update(signal)
        return created

    async def get_my_votes(self, user_id: str) -> dict[str, str]:
        votes = await self._votes.list_by_user(user_id)
        return {v.signal_id: v.type for v in votes}

    async def get_explore(
        self,
        sort: str = "recent",  # recent | trending | resonant
        current_user_id: Optional[str] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        if sort == "resonant" and current_user_id:
            votes = await self._votes.list_by_user(current_user_id)
            signal_ids = [v.signal_id for v in votes if v.type == "resonate"]
            if not signal_ids:
                return []
            return await self._signals.list_feed(
                limit=limit,
                offset=offset,
                signal_ids=signal_ids,
            )
        return await self._signals.list_explore(sort=sort, limit=limit, offset=offset)

    async def search_signals(
        self,
        q: str = "",
        author_mbti: Optional[str] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        return await self._signals.search(
            q=q,
            author_mbti=author_mbti,
            limit=limit,
            offset=offset,
        )


class BookmarkService:
    def __init__(self, bookmark_repo: BookmarkRepository):
        self._bookmarks = bookmark_repo

    async def list(self, user_id: str) -> tuple[list[str], list[str], list[str]]:
        all_b = await self._bookmarks.list(user_id)
        signals = [b.target_id for b in all_b if b.kind == "signal"]
        profiles = [b.target_id for b in all_b if b.kind == "profile"]
        matches = [b.target_id for b in all_b if b.kind == "match"]
        return (signals, profiles, matches)

    async def toggle_signal(self, user_id: str, signal_id: str) -> bool:
        if await self._bookmarks.has(user_id, "signal", signal_id):
            await self._bookmarks.remove(user_id, "signal", signal_id)
            return False
        await self._bookmarks.add(Bookmark(user_id=user_id, kind="signal", target_id=signal_id))
        return True

    async def toggle_profile(self, user_id: str, profile_id: str) -> bool:
        if await self._bookmarks.has(user_id, "profile", profile_id):
            await self._bookmarks.remove(user_id, "profile", profile_id)
            return False
        await self._bookmarks.add(Bookmark(user_id=user_id, kind="profile", target_id=profile_id))
        return True

    async def toggle_match(self, user_id: str, match_user_id: str) -> bool:
        if await self._bookmarks.has(user_id, "match", match_user_id):
            await self._bookmarks.remove(user_id, "match", match_user_id)
            return False
        await self._bookmarks.add(Bookmark(user_id=user_id, kind="match", target_id=match_user_id))
        return True

    async def is_signal_bookmarked(self, user_id: str, signal_id: str) -> bool:
        return await self._bookmarks.has(user_id, "signal", signal_id)

    async def is_profile_bookmarked(self, user_id: str, profile_id: str) -> bool:
        return await self._bookmarks.has(user_id, "profile", profile_id)

    async def is_match_bookmarked(self, user_id: str, match_user_id: str) -> bool:
        return await self._bookmarks.has(user_id, "match", match_user_id)


class FollowService:
    def __init__(self, follow_repo: FollowRepository):
        self._follows = follow_repo

    async def list_following(self, user_id: str) -> list[str]:
        return await self._follows.list_following(user_id)

    async def toggle(self, follower_id: str, following_id: str) -> bool:
        if await self._follows.is_following(follower_id, following_id):
            await self._follows.unfollow(follower_id, following_id)
            return False
        await self._follows.follow(follower_id, following_id)
        return True

    async def is_following(self, follower_id: str, following_id: str) -> bool:
        return await self._follows.is_following(follower_id, following_id)


class MatchService:
    def __init__(self, match_repo: MatchRepository):
        self._matches = match_repo

    async def list_matches(self, user_id: str) -> list[Match]:
        return await self._matches.list_for_user(user_id)

    async def get_insight(self, user_id: str, other_user_id: str) -> Optional[MatchInsight]:
        return await self._matches.get_insight(user_id, other_user_id)


class ChatService:
    def __init__(self, chat_repo: ChatRepository):
        self._chat = chat_repo

    async def list_conversations(self, user_id: str) -> list[str]:
        return await self._chat.list_conversations(user_id)

    async def get_messages(self, user_id: str, other_user_id: str) -> list[ChatMessage]:
        return await self._chat.list_messages(user_id, other_user_id)

    async def send_message(
        self,
        sender_id: str,
        other_user_id: str,
        text: str,
    ) -> ChatMessage:
        conv_id = _conversation_id(sender_id, other_user_id)
        msg = ChatMessage(
            id=f"m_{uuid.uuid4().hex[:12]}",
            conversation_id=conv_id,
            sender_id=sender_id,
            text=text,
            created_at=_now(),
        )
        return await self._chat.add_message(msg)


def _conversation_id(a: str, b: str) -> str:
    return ":".join(sorted([a, b]))
