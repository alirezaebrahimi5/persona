"""Matches: list, insight."""

from fastapi import APIRouter, HTTPException

from app.api.deps import CurrentUser, Services
from app.api.schemas import MatchResponse, MatchInsightResponse
from app.api.serializers import match_to_response, match_insight_to_response

router = APIRouter(prefix="/matches", tags=["matches"])


@router.get("", response_model=list[MatchResponse], summary="List my matches")
async def list_matches(
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, _, match_svc, _ = services
    matches = await match_svc.list_matches(current_user.id)
    return [match_to_response(m) for m in matches]


@router.get("/{user_id}/insight", response_model=MatchInsightResponse, summary="Match insight for a user")
async def get_match_insight(
    user_id: str,
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, _, match_svc, _ = services
    insight = await match_svc.get_insight(current_user.id, user_id)
    if not insight:
        raise HTTPException(status_code=404, detail="Match insight not found")
    return match_insight_to_response(insight)
