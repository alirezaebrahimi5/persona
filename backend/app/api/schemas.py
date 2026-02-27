"""Pydantic request/response schemas - match frontend types."""

from datetime import datetime
from typing import Any, Optional

from pydantic import BaseModel, Field, ConfigDict


# ----- Auth / User -----

class LoginRequest(BaseModel):
    email: str
    username: str
    mbti: str
    password: Optional[str] = None  # optional for demo; require in production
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


class UserResponse(BaseModel):
    id: str
    email: str
    username: str
    mbti: str
    depthScore: Optional[int] = None
    attachmentStyle: Optional[str] = None
    conflictStyle: Optional[str] = None
    ageRange: Optional[str] = None
    birthday: Optional[str] = None
    location: Optional[str] = None
    lookingFor: Optional[str] = None
    relationshipGoal: Optional[str] = None
    hobbies: Optional[list[str]] = None
    interests: Optional[list[str]] = None
    favoriteBooks: Optional[str] = None
    favoriteMovies: Optional[str] = None
    height: Optional[str] = None
    weight: Optional[str] = None
    bodyType: Optional[str] = None
    gender: Optional[str] = None
    hairColor: Optional[str] = None
    eyeColor: Optional[str] = None
    education: Optional[str] = None
    occupation: Optional[str] = None
    drinking: Optional[str] = None
    smoking: Optional[str] = None
    exercise: Optional[str] = None
    religion: Optional[str] = None
    languages: Optional[list[str]] = None
    aboutMe: Optional[str] = None
    bio: Optional[str] = None
    profileImageUrl: Optional[str] = None
    gallery: Optional[list[str]] = None
    psychResults: Optional[dict[str, Any]] = None

    model_config = ConfigDict(from_attributes=True)


class UserUpdate(BaseModel):
    username: Optional[str] = None
    mbti: Optional[str] = None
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


# ----- Signal -----

class SignalCreate(BaseModel):
    body: str
    prompt: Optional[str] = None


class SignalResponse(BaseModel):
    id: str
    authorId: str
    authorUsername: str
    authorMbti: str
    prompt: Optional[str] = None
    body: str
    createdAt: datetime
    upvotes: int = 0
    downvotes: int = 0
    resonates: int = 0
    challenges: int = 0
    quoteCount: int = 0

    model_config = ConfigDict(from_attributes=True)


class VoteRequest(BaseModel):
    type: Optional[str] = None  # 'up' | 'down' | 'resonate' | 'challenge'; null to remove


# ----- Quote -----

class QuoteCreate(BaseModel):
    intent: str
    body: str


class QuoteResponse(BaseModel):
    id: str
    signalId: str
    authorId: str
    authorUsername: str
    intent: str
    body: str
    createdAt: datetime

    model_config = ConfigDict(from_attributes=True)


# ----- Bookmark -----

class BookmarksResponse(BaseModel):
    signalIds: list[str] = Field(default_factory=list)
    profileIds: list[str] = Field(default_factory=list)
    matchIds: list[str] = Field(default_factory=list)


# ----- Match -----

class MatchResponse(BaseModel):
    userId: str
    username: str
    mbti: str
    compatibilityScore: int
    stabilityPotential: int
    growthPotential: int
    resonancesExchanged: int
    quotesExchanged: int
    alignmentThresholdMet: bool
    unlocked: bool
    reasoning: Optional[list[str]] = None


class MatchInsightResponse(BaseModel):
    compatibilityScore: int
    reasoning: list[str]
    stabilityPotential: int
    growthPotential: int
    dimensionScores: Optional[list[dict[str, Any]]] = None


# ----- Chat -----

class ChatMessageResponse(BaseModel):
    id: str
    senderId: str
    text: str
    createdAt: datetime


class SendMessageRequest(BaseModel):
    text: str


# ----- Search -----

class SearchResponse(BaseModel):
    signals: list[SignalResponse] = Field(default_factory=list)
    users: list[UserResponse] = Field(default_factory=list)


# ----- Token -----

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
