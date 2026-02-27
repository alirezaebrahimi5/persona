"""Repository interfaces (ports) - abstract persistence."""

from abc import ABC, abstractmethod
from typing import Optional

from app.domain.entities import (
    User,
    Signal,
    Quote,
    Vote,
    Match,
    MatchInsight,
    Bookmark,
    Follow,
    ChatMessage,
)


class UserRepository(ABC):
    @abstractmethod
    async def get_by_id(self, user_id: str) -> Optional[User]:
        ...

    @abstractmethod
    async def get_by_email(self, email: str) -> Optional[User]:
        ...

    @abstractmethod
    async def create(self, user: User) -> User:
        ...

    @abstractmethod
    async def update(self, user: User) -> User:
        ...

    @abstractmethod
    async def search(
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
        ...


class SignalRepository(ABC):
    @abstractmethod
    async def get_by_id(self, signal_id: str) -> Optional[Signal]:
        ...

    @abstractmethod
    async def list_feed(
        self,
        limit: int = 50,
        offset: int = 0,
        author_ids: Optional[list[str]] = None,
        signal_ids: Optional[list[str]] = None,
    ) -> list[Signal]:
        ...

    @abstractmethod
    async def list_explore(
        self,
        sort: str = "recent",  # recent | trending
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        ...

    @abstractmethod
    async def search(
        self,
        q: str = "",
        author_mbti: Optional[str] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        ...

    @abstractmethod
    async def create(self, signal: Signal) -> Signal:
        ...

    @abstractmethod
    async def update(self, signal: Signal) -> Signal:
        ...


class QuoteRepository(ABC):
    @abstractmethod
    async def list_by_signal(self, signal_id: str) -> list[Quote]:
        ...

    @abstractmethod
    async def create(self, quote: Quote) -> Quote:
        ...

    @abstractmethod
    async def count_by_signal(self, signal_id: str) -> int:
        ...


class VoteRepository(ABC):
    @abstractmethod
    async def get(self, signal_id: str, user_id: str) -> Optional[Vote]:
        ...

    @abstractmethod
    async def set(self, vote: Vote) -> None:
        ...

    @abstractmethod
    async def delete(self, signal_id: str, user_id: str) -> None:
        ...

    @abstractmethod
    async def list_by_user(self, user_id: str) -> list[Vote]:
        ...


class BookmarkRepository(ABC):
    @abstractmethod
    async def list(self, user_id: str) -> list[Bookmark]:
        ...

    @abstractmethod
    async def add(self, bookmark: Bookmark) -> None:
        ...

    @abstractmethod
    async def remove(self, user_id: str, kind: str, target_id: str) -> None:
        ...

    @abstractmethod
    async def has(self, user_id: str, kind: str, target_id: str) -> bool:
        ...


class FollowRepository(ABC):
    @abstractmethod
    async def list_following(self, user_id: str) -> list[str]:
        ...

    @abstractmethod
    async def follow(self, follower_id: str, following_id: str) -> None:
        ...

    @abstractmethod
    async def unfollow(self, follower_id: str, following_id: str) -> None:
        ...

    @abstractmethod
    async def is_following(self, follower_id: str, following_id: str) -> bool:
        ...


class MatchRepository(ABC):
    @abstractmethod
    async def list_for_user(self, user_id: str) -> list[Match]:
        ...

    @abstractmethod
    async def get_insight(self, user_id: str, other_user_id: str) -> Optional[MatchInsight]:
        ...


class ChatRepository(ABC):
    @abstractmethod
    async def list_conversations(self, user_id: str) -> list[str]:
        """Return list of other user ids that have conversations."""

    @abstractmethod
    async def list_messages(self, user_id: str, other_user_id: str) -> list[ChatMessage]:
        ...

    @abstractmethod
    async def add_message(self, msg: ChatMessage) -> ChatMessage:
        ...
