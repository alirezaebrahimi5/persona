"""SQLAlchemy ORM models."""

from datetime import datetime
from typing import Optional

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, Boolean, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database import Base


class UserModel(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    username: Mapped[str] = mapped_column(String(128), index=True)
    mbti: Mapped[str] = mapped_column(String(8))
    password_hash: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    depth_score: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    attachment_style: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    conflict_style: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    age_range: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    birthday: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    location: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    looking_for: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    relationship_goal: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    hobbies: Mapped[Optional[str]] = mapped_column(Text, nullable=True)  # JSON array
    interests: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    favorite_books: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    favorite_movies: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    height: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    weight: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    body_type: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    gender: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    hair_color: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    eye_color: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    education: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    occupation: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    drinking: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    smoking: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    exercise: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    religion: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    languages: Mapped[Optional[str]] = mapped_column(Text, nullable=True)  # JSON array
    about_me: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    bio: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    profile_image_url: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    gallery: Mapped[Optional[str]] = mapped_column(Text, nullable=True)  # JSON array
    psych_results: Mapped[Optional[dict]] = mapped_column(JSON, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)


class SignalModel(Base):
    __tablename__ = "signals"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    author_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"), index=True)
    author_username: Mapped[str] = mapped_column(String(128))
    author_mbti: Mapped[str] = mapped_column(String(8))
    prompt: Mapped[Optional[str]] = mapped_column(String(256), nullable=True)
    body: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    upvotes: Mapped[int] = mapped_column(Integer, default=0)
    downvotes: Mapped[int] = mapped_column(Integer, default=0)
    resonates: Mapped[int] = mapped_column(Integer, default=0)
    challenges: Mapped[int] = mapped_column(Integer, default=0)
    quote_count: Mapped[int] = mapped_column(Integer, default=0)


class QuoteModel(Base):
    __tablename__ = "quotes"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    signal_id: Mapped[str] = mapped_column(String(64), ForeignKey("signals.id"), index=True)
    author_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"))
    author_username: Mapped[str] = mapped_column(String(128))
    intent: Mapped[str] = mapped_column(String(64))
    body: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))


class VoteModel(Base):
    __tablename__ = "votes"

    signal_id: Mapped[str] = mapped_column(String(64), ForeignKey("signals.id"), primary_key=True)
    user_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"), primary_key=True)
    type: Mapped[str] = mapped_column(String(32))  # up, down, resonate, challenge


class BookmarkModel(Base):
    __tablename__ = "bookmarks"

    user_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"), primary_key=True)
    kind: Mapped[str] = mapped_column(String(32), primary_key=True)  # signal, profile, match
    target_id: Mapped[str] = mapped_column(String(64), primary_key=True)


class FollowModel(Base):
    __tablename__ = "follows"

    follower_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"), primary_key=True)
    following_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"), primary_key=True)


class MatchModel(Base):
    __tablename__ = "matches"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"), index=True)
    other_user_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"))
    compatibility_score: Mapped[int] = mapped_column(Integer)
    stability_potential: Mapped[int] = mapped_column(Integer)
    growth_potential: Mapped[int] = mapped_column(Integer)
    resonances_exchanged: Mapped[int] = mapped_column(Integer, default=0)
    quotes_exchanged: Mapped[int] = mapped_column(Integer, default=0)
    alignment_threshold_met: Mapped[bool] = mapped_column(Boolean, default=False)
    unlocked: Mapped[bool] = mapped_column(Boolean, default=False)
    reasoning: Mapped[Optional[str]] = mapped_column(Text, nullable=True)  # JSON array


class ChatMessageModel(Base):
    __tablename__ = "chat_messages"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    conversation_id: Mapped[str] = mapped_column(String(128), index=True)
    sender_id: Mapped[str] = mapped_column(String(64), ForeignKey("users.id"))
    text: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
