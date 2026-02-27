"""Signals: feed, explore, create, vote (resonate/challenge), quotes."""

from fastapi import APIRouter, HTTPException, status

from app.api.deps import CurrentUser, CurrentUserOptional, Services
from app.api.schemas import SignalCreate, SignalResponse, VoteRequest, QuoteCreate, QuoteResponse
from app.api.serializers import signal_to_response, quote_to_response

router = APIRouter(prefix="/signals", tags=["signals"])


@router.get("/explore", response_model=list[SignalResponse], summary="Explore signals (trending / resonant / recent)")
async def list_explore(
    sort: str = "recent",  # recent | trending | resonant
    limit: int = 50,
    offset: int = 0,
    current_user: CurrentUserOptional = None,
    services: Services = None,
):
    """
    **Explore** feed: **sort** = `recent` (newest), `trending` (by engagement), or `resonant` (signals you resonated with; requires auth).
    """
    _, signals_svc, *_ = services
    feed = await signals_svc.get_explore(
        sort=sort,
        current_user_id=current_user.id if current_user else None,
        limit=limit,
        offset=offset,
    )
    return [signal_to_response(s) for s in feed]


@router.get("", response_model=list[SignalResponse], summary="Feed: all, following, or bookmarks")
async def list_signals(
    following: bool = False,
    bookmarks: bool = False,
    current_user: CurrentUserOptional = None,
    services: Services = None,
):
    """
    **Feed**: use **following=1** for signals from people you follow, **bookmarks=1** for bookmarked signals (auth required).
    """
    _, signals_svc, bookmarks_svc, *_ = services
    bookmarked_ids = None
    if current_user and bookmarks:
        signal_ids, _, _ = await bookmarks_svc.list(current_user.id)
        bookmarked_ids = signal_ids if signal_ids else None
    feed = await signals_svc.get_feed(
        current_user_id=current_user.id if current_user else None,
        following_only=following,
        bookmarked_signal_ids=bookmarked_ids,
    )
    return [signal_to_response(s) for s in feed]


@router.get("/my-votes", summary="Current user's votes (resonate/challenge/up/down)")
async def get_my_votes(
    current_user: CurrentUser,
    services: Services,
):
    _, signals_svc, *_ = services
    votes = await signals_svc.get_my_votes(current_user.id)
    return {"votes": votes}


@router.get("/{signal_id}", response_model=SignalResponse, summary="Get one signal")
async def get_signal(
    signal_id: str,
    services: Services,
):
    _, signals_svc, *_ = services
    signal = await signals_svc.get_signal(signal_id)
    if not signal:
        raise HTTPException(status_code=404, detail="Signal not found")
    return signal_to_response(signal)


@router.post("", response_model=SignalResponse, status_code=status.HTTP_201_CREATED, summary="Create signal")
async def create_signal(
    body: SignalCreate,
    current_user: CurrentUser,
    services: Services,
):
    _, signals_svc, *_ = services
    signal = await signals_svc.create_signal(
        author_id=current_user.id,
        body=body.body,
        prompt=body.prompt,
    )
    return signal_to_response(signal)


@router.post("/{signal_id}/vote", response_model=SignalResponse, summary="Vote: resonate, challenge, up, down (or null to remove)")
async def set_vote(
    signal_id: str,
    body: VoteRequest,
    current_user: CurrentUser,
    services: Services,
):
    _, signals_svc, *_ = services
    signal = await signals_svc.set_vote(signal_id, current_user.id, body.type)
    if not signal:
        raise HTTPException(status_code=404, detail="Signal not found")
    return signal_to_response(signal)


@router.get("/{signal_id}/quotes", response_model=list[QuoteResponse], summary="List quotes for signal")
async def list_quotes(
    signal_id: str,
    services: Services,
):
    _, signals_svc, *_ = services
    quotes = await signals_svc.get_quotes(signal_id)
    return [quote_to_response(q) for q in quotes]


@router.post("/{signal_id}/quotes", response_model=QuoteResponse, status_code=status.HTTP_201_CREATED, summary="Add quote to signal")
async def create_quote(
    signal_id: str,
    body: QuoteCreate,
    current_user: CurrentUser,
    services: Services,
):
    _, signals_svc, *_ = services
    quote = await signals_svc.add_quote(
        signal_id=signal_id,
        author_id=current_user.id,
        author_username=current_user.username,
        intent=body.intent,
        body=body.body,
    )
    if not quote:
        raise HTTPException(status_code=404, detail="Signal not found")
    return quote_to_response(quote)
