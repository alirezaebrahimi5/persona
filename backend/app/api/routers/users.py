"""Users: profile, update, bookmarks, following."""

from fastapi import APIRouter, HTTPException, status

from app.api.deps import CurrentUser, CurrentUserOptional, Services
from app.api.schemas import UserResponse, UserUpdate, BookmarksResponse
from app.api.serializers import user_to_response

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me", response_model=UserResponse, summary="Current user profile")
async def get_me(current_user: CurrentUser):
    return user_to_response(current_user)


@router.patch("/me", response_model=UserResponse, summary="Update my profile")
async def update_me(
    body: UserUpdate,
    current_user: CurrentUser,
    services: Services,
):
    auth, *_ = services
    u = current_user
    if body.username is not None:
        u.username = body.username
    if body.mbti is not None:
        u.mbti = body.mbti
    if body.age_range is not None:
        u.age_range = body.age_range
    if body.birthday is not None:
        u.birthday = body.birthday
    if body.location is not None:
        u.location = body.location
    if body.looking_for is not None:
        u.looking_for = body.looking_for
    if body.relationship_goal is not None:
        u.relationship_goal = body.relationship_goal
    if body.hobbies is not None:
        u.hobbies = body.hobbies
    if body.interests is not None:
        u.interests = body.interests
    if body.favorite_books is not None:
        u.favorite_books = body.favorite_books
    if body.favorite_movies is not None:
        u.favorite_movies = body.favorite_movies
    if body.height is not None:
        u.height = body.height
    if body.education is not None:
        u.education = body.education
    if body.occupation is not None:
        u.occupation = body.occupation
    if body.drinking is not None:
        u.drinking = body.drinking
    if body.smoking is not None:
        u.smoking = body.smoking
    if body.exercise is not None:
        u.exercise = body.exercise
    if body.religion is not None:
        u.religion = body.religion
    if body.languages is not None:
        u.languages = body.languages
    if body.about_me is not None:
        u.about_me = body.about_me
    if body.bio is not None:
        u.bio = body.bio
    if body.profile_image_url is not None:
        u.profile_image_url = body.profile_image_url
    if body.gallery is not None:
        u.gallery = body.gallery
    if body.psych_results is not None:
        u.psych_results = body.psych_results
    updated = await auth.update_user(u)
    return user_to_response(updated)


@router.get("/{user_id}", response_model=UserResponse, summary="Get user by ID")
async def get_user(
    user_id: str,
    services: Services,
):
    auth, *_ = services
    user = await auth.get_current_user(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user_to_response(user)


# ----- Bookmarks -----

@router.get("/me/bookmarks", response_model=BookmarksResponse, summary="List my bookmarks (signals, profiles, matches)")
async def get_bookmarks(
    current_user: CurrentUser,
    services: Services,
):
    _, _, bookmarks, *_ = services
    signals, profiles, matches = await bookmarks.list(current_user.id)
    return BookmarksResponse(
        signalIds=signals,
        profileIds=profiles,
        matchIds=matches,
    )


@router.post("/me/bookmarks/signals/{signal_id}", summary="Toggle signal bookmark")
async def toggle_signal_bookmark(
    signal_id: str,
    current_user: CurrentUser,
    services: Services,
):
    _, _, bookmarks, *_ = services
    added = await bookmarks.toggle_signal(current_user.id, signal_id)
    return {"bookmarked": added}


@router.post("/me/bookmarks/profiles/{profile_id}", summary="Toggle profile bookmark")
async def toggle_profile_bookmark(
    profile_id: str,
    current_user: CurrentUser,
    services: Services,
):
    _, _, bookmarks, *_ = services
    added = await bookmarks.toggle_profile(current_user.id, profile_id)
    return {"bookmarked": added}


@router.post("/me/bookmarks/matches/{match_user_id}", summary="Toggle match bookmark")
async def toggle_match_bookmark(
    match_user_id: str,
    current_user: CurrentUser,
    services: Services,
):
    _, _, bookmarks, *_ = services
    added = await bookmarks.toggle_match(current_user.id, match_user_id)
    return {"bookmarked": added}


# ----- Following -----

@router.get("/me/following", summary="List users I follow")
async def get_following(
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, follow, *_ = services
    ids = await follow.list_following(current_user.id)
    return {"following": ids}


@router.post("/me/following/{user_id}", summary="Follow or unfollow user")
async def toggle_follow(
    user_id: str,
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, follow, *_ = services
    following = await follow.toggle(current_user.id, user_id)
    return {"following": following}
