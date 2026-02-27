"""Auth: login, me."""

from fastapi import APIRouter, HTTPException, status

from app.api.deps import CurrentUser, Services
from app.api.schemas import LoginRequest, TokenResponse, UserResponse
from app.api.serializers import user_to_response
from app.core.security import hash_password, create_access_token
from app.domain.entities import User

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=TokenResponse, summary="Login or register")
async def login(
    body: LoginRequest,
    services: Services,
):
    auth, *_ = services
    existing = await auth.get_by_email(body.email)
    if existing:
        user = existing
    else:
        user = User(
            id=f"u_{body.email.replace('@', '_').replace('.', '_')}",
            email=body.email,
            username=body.username,
            mbti=body.mbti,
            password_hash=hash_password(body.password or "demo") if body.password else None,
            age_range=body.age_range,
            birthday=body.birthday,
            location=body.location,
            looking_for=body.looking_for,
            relationship_goal=body.relationship_goal,
            hobbies=body.hobbies,
            interests=body.interests,
            favorite_books=body.favorite_books,
            favorite_movies=body.favorite_movies,
            height=body.height,
            education=body.education,
            occupation=body.occupation,
            drinking=body.drinking,
            smoking=body.smoking,
            exercise=body.exercise,
            religion=body.religion,
            languages=body.languages,
            about_me=body.about_me,
            bio=body.bio,
            profile_image_url=body.profile_image_url,
            gallery=body.gallery,
            psych_results=body.psych_results,
        )
        user = await auth.create_user(user)
    token = create_access_token(user.id)
    return TokenResponse(access_token=token, user=user_to_response(user))


@router.get("/me", response_model=UserResponse, summary="Current user (Bearer)")
async def me(current_user: CurrentUser):
    return user_to_response(current_user)
