"""Concrete repository implementations using SQLAlchemy."""

import json
from datetime import datetime, timezone
from typing import Optional

from sqlalchemy import select, delete, and_
from sqlalchemy.ext.asyncio import AsyncSession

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
from app.infrastructure.models import (
    UserModel,
    SignalModel,
    QuoteModel,
    VoteModel,
    BookmarkModel,
    FollowModel,
    MatchModel,
    ChatMessageModel,
)


def _user_to_entity(m: UserModel) -> User:
    return User(
        id=m.id,
        email=m.email,
        username=m.username,
        mbti=m.mbti,
        password_hash=m.password_hash,
        depth_score=m.depth_score,
        attachment_style=m.attachment_style,
        conflict_style=m.conflict_style,
        age_range=m.age_range,
        birthday=m.birthday,
        location=m.location,
        looking_for=m.looking_for,
        relationship_goal=m.relationship_goal,
        hobbies=json.loads(m.hobbies) if m.hobbies else None,
        interests=json.loads(m.interests) if m.interests else None,
        favorite_books=m.favorite_books,
        favorite_movies=m.favorite_movies,
        height=m.height,
        weight=m.weight,
        body_type=m.body_type,
        gender=m.gender,
        hair_color=m.hair_color,
        eye_color=m.eye_color,
        education=m.education,
        occupation=m.occupation,
        drinking=m.drinking,
        smoking=m.smoking,
        exercise=m.exercise,
        religion=m.religion,
        languages=json.loads(m.languages) if m.languages else None,
        about_me=m.about_me,
        bio=m.bio,
        profile_image_url=m.profile_image_url,
        gallery=json.loads(m.gallery) if m.gallery else None,
        psych_results=m.psych_results,
    )


def _entity_to_user_model(e: User) -> UserModel:
    return UserModel(
        id=e.id,
        email=e.email,
        username=e.username,
        mbti=e.mbti,
        password_hash=e.password_hash,
        depth_score=e.depth_score,
        attachment_style=e.attachment_style,
        conflict_style=e.conflict_style,
        age_range=e.age_range,
        birthday=e.birthday,
        location=e.location,
        looking_for=e.looking_for,
        relationship_goal=e.relationship_goal,
        hobbies=json.dumps(e.hobbies) if e.hobbies else None,
        interests=json.dumps(e.interests) if e.interests else None,
        favorite_books=e.favorite_books,
        favorite_movies=e.favorite_movies,
        height=e.height,
        weight=e.weight,
        body_type=e.body_type,
        gender=e.gender,
        hair_color=e.hair_color,
        eye_color=e.eye_color,
        education=e.education,
        occupation=e.occupation,
        drinking=e.drinking,
        smoking=e.smoking,
        exercise=e.exercise,
        religion=e.religion,
        languages=json.dumps(e.languages) if e.languages else None,
        about_me=e.about_me,
        bio=e.bio,
        profile_image_url=e.profile_image_url,
        gallery=json.dumps(e.gallery) if e.gallery else None,
        psych_results=e.psych_results,
    )


def _signal_to_entity(m: SignalModel) -> Signal:
    return Signal(
        id=m.id,
        author_id=m.author_id,
        author_username=m.author_username,
        author_mbti=m.author_mbti,
        body=m.body,
        prompt=m.prompt,
        created_at=m.created_at,
        upvotes=m.upvotes,
        downvotes=m.downvotes,
        resonates=m.resonates,
        challenges=m.challenges,
        quote_count=m.quote_count,
    )


def _quote_to_entity(m: QuoteModel) -> Quote:
    return Quote(
        id=m.id,
        signal_id=m.signal_id,
        author_id=m.author_id,
        author_username=m.author_username,
        intent=m.intent,
        body=m.body,
        created_at=m.created_at,
    )


def _conversation_id(a: str, b: str) -> str:
    return ":".join(sorted([a, b]))


class UserRepositoryImpl(UserRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def get_by_id(self, user_id: str) -> Optional[User]:
        r = await self._session.execute(select(UserModel).where(UserModel.id == user_id))
        m = r.scalars().one_or_none()
        return _user_to_entity(m) if m else None

    async def get_by_email(self, email: str) -> Optional[User]:
        r = await self._session.execute(select(UserModel).where(UserModel.email == email))
        m = r.scalars().one_or_none()
        return _user_to_entity(m) if m else None

    async def create(self, user: User) -> User:
        m = _entity_to_user_model(user)
        self._session.add(m)
        await self._session.flush()
        return _user_to_entity(m)

    async def update(self, user: User) -> User:
        r = await self._session.execute(select(UserModel).where(UserModel.id == user.id))
        m = r.scalars().one_or_none()
        if not m:
            raise ValueError(f"User {user.id} not found")
        m.email = user.email
        m.username = user.username
        m.mbti = user.mbti
        m.depth_score = user.depth_score
        m.attachment_style = user.attachment_style
        m.conflict_style = user.conflict_style
        m.age_range = user.age_range
        m.birthday = user.birthday
        m.location = user.location
        m.looking_for = user.looking_for
        m.relationship_goal = user.relationship_goal
        m.hobbies = json.dumps(user.hobbies) if user.hobbies else None
        m.interests = json.dumps(user.interests) if user.interests else None
        m.favorite_books = user.favorite_books
        m.favorite_movies = user.favorite_movies
        m.height = user.height
        m.weight = user.weight
        m.body_type = user.body_type
        m.gender = user.gender
        m.hair_color = user.hair_color
        m.eye_color = user.eye_color
        m.education = user.education
        m.occupation = user.occupation
        m.drinking = user.drinking
        m.smoking = user.smoking
        m.exercise = user.exercise
        m.religion = user.religion
        m.languages = json.dumps(user.languages) if user.languages else None
        m.about_me = user.about_me
        m.bio = user.bio
        m.profile_image_url = user.profile_image_url
        m.gallery = json.dumps(user.gallery) if user.gallery else None
        m.psych_results = user.psych_results
        await self._session.flush()
        return _user_to_entity(m)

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
        stmt = select(UserModel)
        if exclude_user_id:
            stmt = stmt.where(UserModel.id != exclude_user_id)
        if q and q.strip():
            pattern = f"%{q.strip()}%"
            from sqlalchemy import or_
            stmt = stmt.where(
                or_(
                    UserModel.username.ilike(pattern),
                    UserModel.mbti.ilike(pattern),
                    (UserModel.bio.isnot(None)) & (UserModel.bio.ilike(pattern)),
                    (UserModel.about_me.isnot(None)) & (UserModel.about_me.ilike(pattern)),
                )
            )
        if mbti:
            stmt = stmt.where(UserModel.mbti == mbti)
        if min_depth_score is not None:
            stmt = stmt.where(UserModel.depth_score >= min_depth_score)
        if looking_for:
            stmt = stmt.where(UserModel.looking_for == looking_for)
        if relationship_goal:
            stmt = stmt.where(UserModel.relationship_goal == relationship_goal)
        if has_photo:
            stmt = stmt.where(
                (UserModel.profile_image_url.isnot(None)) & (UserModel.profile_image_url != "")
            )
        if language:
            # languages stored as JSON array string e.g. ["English","Spanish"]
            stmt = stmt.where(UserModel.languages.ilike(f"%{language}%"))
        stmt = stmt.order_by(UserModel.username).limit(limit).offset(offset)
        r = await self._session.execute(stmt)
        return [_user_to_entity(m) for m in r.scalars().all()]


class SignalRepositoryImpl(SignalRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def get_by_id(self, signal_id: str) -> Optional[Signal]:
        r = await self._session.execute(select(SignalModel).where(SignalModel.id == signal_id))
        m = r.scalars().one_or_none()
        return _signal_to_entity(m) if m else None

    async def list_feed(
        self,
        limit: int = 50,
        offset: int = 0,
        author_ids: Optional[list[str]] = None,
        signal_ids: Optional[list[str]] = None,
    ) -> list[Signal]:
        q = select(SignalModel).order_by(SignalModel.created_at.desc())
        if author_ids:
            q = q.where(SignalModel.author_id.in_(author_ids))
        if signal_ids:
            q = q.where(SignalModel.id.in_(signal_ids))
        q = q.limit(limit).offset(offset)
        r = await self._session.execute(q)
        return [_signal_to_entity(m) for m in r.scalars().all()]

    async def list_explore(
        self,
        sort: str = "recent",
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        q = select(SignalModel)
        if sort == "trending":
            # Order by engagement: resonates + challenges + upvotes
            from sqlalchemy import desc
            q = q.order_by(
                desc(SignalModel.resonates + SignalModel.challenges + SignalModel.upvotes)
            )
        else:
            q = q.order_by(SignalModel.created_at.desc())
        q = q.limit(limit).offset(offset)
        r = await self._session.execute(q)
        return [_signal_to_entity(m) for m in r.scalars().all()]

    async def search(
        self,
        q: str = "",
        author_mbti: Optional[str] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> list[Signal]:
        stmt = select(SignalModel)
        if q and q.strip():
            pattern = f"%{q.strip()}%"
            from sqlalchemy import or_
            stmt = stmt.where(
                or_(
                    SignalModel.body.ilike(pattern),
                    (SignalModel.prompt.isnot(None)) & (SignalModel.prompt.ilike(pattern)),
                    SignalModel.author_username.ilike(pattern),
                )
            )
        if author_mbti:
            stmt = stmt.where(SignalModel.author_mbti == author_mbti)
        stmt = stmt.order_by(SignalModel.created_at.desc()).limit(limit).offset(offset)
        r = await self._session.execute(stmt)
        return [_signal_to_entity(m) for m in r.scalars().all()]

    async def create(self, signal: Signal) -> Signal:
        m = SignalModel(
            id=signal.id,
            author_id=signal.author_id,
            author_username=signal.author_username,
            author_mbti=signal.author_mbti,
            prompt=signal.prompt,
            body=signal.body,
            created_at=signal.created_at,
            upvotes=signal.upvotes,
            downvotes=signal.downvotes,
            resonates=signal.resonates,
            challenges=signal.challenges,
            quote_count=signal.quote_count,
        )
        self._session.add(m)
        await self._session.flush()
        return _signal_to_entity(m)

    async def update(self, signal: Signal) -> Signal:
        r = await self._session.execute(select(SignalModel).where(SignalModel.id == signal.id))
        m = r.scalars().one_or_none()
        if not m:
            raise ValueError(f"Signal {signal.id} not found")
        m.upvotes = signal.upvotes
        m.downvotes = signal.downvotes
        m.resonates = signal.resonates
        m.challenges = signal.challenges
        m.quote_count = signal.quote_count
        await self._session.flush()
        return _signal_to_entity(m)


class QuoteRepositoryImpl(QuoteRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def list_by_signal(self, signal_id: str) -> list[Quote]:
        r = await self._session.execute(
            select(QuoteModel).where(QuoteModel.signal_id == signal_id).order_by(QuoteModel.created_at.desc())
        )
        return [_quote_to_entity(m) for m in r.scalars().all()]

    async def create(self, quote: Quote) -> Quote:
        m = QuoteModel(
            id=quote.id,
            signal_id=quote.signal_id,
            author_id=quote.author_id,
            author_username=quote.author_username,
            intent=quote.intent,
            body=quote.body,
            created_at=quote.created_at,
        )
        self._session.add(m)
        await self._session.flush()
        return _quote_to_entity(m)

    async def count_by_signal(self, signal_id: str) -> int:
        from sqlalchemy import func
        r = await self._session.execute(
            select(func.count()).select_from(QuoteModel).where(QuoteModel.signal_id == signal_id)
        )
        return r.scalar() or 0


class VoteRepositoryImpl(VoteRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def get(self, signal_id: str, user_id: str) -> Optional[Vote]:
        r = await self._session.execute(
            select(VoteModel).where(
                and_(VoteModel.signal_id == signal_id, VoteModel.user_id == user_id)
            )
        )
        m = r.scalars().one_or_none()
        return Vote(signal_id=m.signal_id, user_id=m.user_id, type=m.type) if m else None

    async def set(self, vote: Vote) -> None:
        await self.delete(vote.signal_id, vote.user_id)
        m = VoteModel(signal_id=vote.signal_id, user_id=vote.user_id, type=vote.type)
        self._session.add(m)
        await self._session.flush()

    async def delete(self, signal_id: str, user_id: str) -> None:
        await self._session.execute(
            delete(VoteModel).where(
                and_(VoteModel.signal_id == signal_id, VoteModel.user_id == user_id)
            )
        )

    async def list_by_user(self, user_id: str) -> list[Vote]:
        r = await self._session.execute(select(VoteModel).where(VoteModel.user_id == user_id))
        return [Vote(signal_id=m.signal_id, user_id=m.user_id, type=m.type) for m in r.scalars().all()]


class BookmarkRepositoryImpl(BookmarkRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def list(self, user_id: str) -> list[Bookmark]:
        r = await self._session.execute(select(BookmarkModel).where(BookmarkModel.user_id == user_id))
        return [
            Bookmark(user_id=m.user_id, kind=m.kind, target_id=m.target_id)
            for m in r.scalars().all()
        ]

    async def add(self, bookmark: Bookmark) -> None:
        m = BookmarkModel(
            user_id=bookmark.user_id,
            kind=bookmark.kind,
            target_id=bookmark.target_id,
        )
        self._session.add(m)
        await self._session.flush()

    async def remove(self, user_id: str, kind: str, target_id: str) -> None:
        await self._session.execute(
            delete(BookmarkModel).where(
                and_(
                    BookmarkModel.user_id == user_id,
                    BookmarkModel.kind == kind,
                    BookmarkModel.target_id == target_id,
                )
            )
        )

    async def has(self, user_id: str, kind: str, target_id: str) -> bool:
        r = await self._session.execute(
            select(BookmarkModel).where(
                and_(
                    BookmarkModel.user_id == user_id,
                    BookmarkModel.kind == kind,
                    BookmarkModel.target_id == target_id,
                )
            )
        )
        return r.scalars().one_or_none() is not None


class FollowRepositoryImpl(FollowRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def list_following(self, user_id: str) -> list[str]:
        r = await self._session.execute(
            select(FollowModel.following_id).where(FollowModel.follower_id == user_id)
        )
        return [row[0] for row in r.all()]

    async def follow(self, follower_id: str, following_id: str) -> None:
        m = FollowModel(follower_id=follower_id, following_id=following_id)
        self._session.add(m)
        await self._session.flush()

    async def unfollow(self, follower_id: str, following_id: str) -> None:
        await self._session.execute(
            delete(FollowModel).where(
                and_(
                    FollowModel.follower_id == follower_id,
                    FollowModel.following_id == following_id,
                )
            )
        )

    async def is_following(self, follower_id: str, following_id: str) -> bool:
        r = await self._session.execute(
            select(FollowModel).where(
                and_(
                    FollowModel.follower_id == follower_id,
                    FollowModel.following_id == following_id,
                )
            )
        )
        return r.scalars().one_or_none() is not None


class MatchRepositoryImpl(MatchRepository):
    def __init__(self, session: AsyncSession, user_repo: UserRepository):
        self._session = session
        self._users = user_repo

    async def list_for_user(self, user_id: str) -> list[Match]:
        r = await self._session.execute(
            select(MatchModel).where(MatchModel.user_id == user_id)
        )
        rows = r.scalars().all()
        out = []
        for m in rows:
            other = await self._users.get_by_id(m.other_user_id)
            if not other:
                continue
            reasoning = json.loads(m.reasoning) if m.reasoning else None
            out.append(
                Match(
                    user_id=other.id,
                    username=other.username,
                    mbti=other.mbti,
                    compatibility_score=m.compatibility_score,
                    stability_potential=m.stability_potential,
                    growth_potential=m.growth_potential,
                    resonances_exchanged=m.resonances_exchanged,
                    quotes_exchanged=m.quotes_exchanged,
                    alignment_threshold_met=m.alignment_threshold_met,
                    unlocked=m.unlocked,
                    reasoning=reasoning,
                )
            )
        return out

    async def get_insight(self, user_id: str, other_user_id: str) -> Optional[MatchInsight]:
        r = await self._session.execute(
            select(MatchModel).where(
                and_(
                    MatchModel.user_id == user_id,
                    MatchModel.other_user_id == other_user_id,
                )
            )
        )
        m = r.scalars().one_or_none()
        if not m:
            return None
        reasoning = json.loads(m.reasoning) if m.reasoning else []
        return MatchInsight(
            compatibility_score=m.compatibility_score,
            reasoning=reasoning,
            stability_potential=m.stability_potential,
            growth_potential=m.growth_potential,
            dimension_scores=None,
        )


class ChatRepositoryImpl(ChatRepository):
    def __init__(self, session: AsyncSession):
        self._session = session

    async def list_conversations(self, user_id: str) -> list[str]:
        from sqlalchemy import or_
        r = await self._session.execute(
            select(ChatMessageModel.conversation_id).where(
                or_(
                    ChatMessageModel.sender_id == user_id,
                    ChatMessageModel.conversation_id.like(user_id + ":%"),
                    ChatMessageModel.conversation_id.like("%:" + user_id),
                )
            ).distinct()
        )
        conv_ids = [row[0] for row in r.all()]
        other_ids = set()
        for cid in conv_ids:
            parts = cid.split(":")
            if len(parts) == 2:
                other = parts[1] if parts[0] == user_id else parts[0]
                other_ids.add(other)
        return list(other_ids)

    async def list_messages(self, user_id: str, other_user_id: str) -> list[ChatMessage]:
        cid = _conversation_id(user_id, other_user_id)
        r = await self._session.execute(
            select(ChatMessageModel).where(ChatMessageModel.conversation_id == cid).order_by(ChatMessageModel.created_at)
        )
        return [
            ChatMessage(
                id=m.id,
                conversation_id=m.conversation_id,
                sender_id=m.sender_id,
                text=m.text,
                created_at=m.created_at,
            )
            for m in r.scalars().all()
        ]

    async def add_message(self, msg: ChatMessage) -> ChatMessage:
        m = ChatMessageModel(
            id=msg.id,
            conversation_id=msg.conversation_id,
            sender_id=msg.sender_id,
            text=msg.text,
            created_at=msg.created_at,
        )
        self._session.add(m)
        await self._session.flush()
        return msg
