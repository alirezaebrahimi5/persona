"""Domain entities - framework-agnostic business objects."""

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any, Optional


@dataclass(frozen=False)
class User:
    id: str
    email: str
    username: str
    mbti: str
    depth_score: Optional[int] = None
    attachment_style: Optional[str] = None
    conflict_style: Optional[str] = None
    age_range: Optional[str] = None
    birthday: Optional[str] = None
    location: Optional[str] = None
    looking_for: Optional[str] = None
    relationship_goal: Optional[str] = None
    hobbies: Optional[list[str]] = None
    interests: Optional[list[str]] = None
    favorite_books: Optional[str] = None
    favorite_movies: Optional[str] = None
    height: Optional[str] = None
    weight: Optional[str] = None
    body_type: Optional[str] = None
    gender: Optional[str] = None
    hair_color: Optional[str] = None
    eye_color: Optional[str] = None
    education: Optional[str] = None
    occupation: Optional[str] = None
    drinking: Optional[str] = None
    smoking: Optional[str] = None
    exercise: Optional[str] = None
    religion: Optional[str] = None
    languages: Optional[list[str]] = None
    about_me: Optional[str] = None
    bio: Optional[str] = None
    profile_image_url: Optional[str] = None
    gallery: Optional[list[str]] = None
    psych_results: Optional[dict[str, Any]] = None
    password_hash: Optional[str] = None  # internal only, never exposed


@dataclass
class Signal:
    id: str
    author_id: str
    author_username: str
    author_mbti: str
    body: str
    created_at: datetime
    prompt: Optional[str] = None
    upvotes: int = 0
    downvotes: int = 0
    resonates: int = 0
    challenges: int = 0
    quote_count: int = 0


@dataclass
class Quote:
    id: str
    signal_id: str
    author_id: str
    author_username: str
    intent: str  # QuoteIntent
    body: str
    created_at: datetime


VoteType = str  # 'up' | 'down' | 'resonate' | 'challenge'


@dataclass
class Vote:
    signal_id: str
    user_id: str
    type: VoteType


@dataclass
class Match:
    user_id: str
    username: str
    mbti: str
    compatibility_score: int
    stability_potential: int
    growth_potential: int
    resonances_exchanged: int
    quotes_exchanged: int
    alignment_threshold_met: bool
    unlocked: bool
    reasoning: Optional[list[str]] = None


@dataclass
class MatchInsight:
    compatibility_score: int
    reasoning: list[str]
    stability_potential: int
    growth_potential: int
    dimension_scores: Optional[list[dict[str, Any]]] = None


@dataclass
class Bookmark:
    user_id: str
    kind: str  # 'signal' | 'profile' | 'match'
    target_id: str  # signal_id or user_id


@dataclass
class Follow:
    follower_id: str
    following_id: str


@dataclass
class ChatMessage:
    id: str
    conversation_id: str  # e.g. "me:u2" normalized
    sender_id: str
    text: str
    created_at: datetime
