"""Chats: conversations, messages, send."""

from fastapi import APIRouter, HTTPException

from app.api.deps import CurrentUser, Services
from app.api.schemas import ChatMessageResponse, SendMessageRequest
from app.api.serializers import chat_message_to_response

router = APIRouter(prefix="/chats", tags=["chats"])


@router.get("", summary="List my conversations")
async def list_conversations(
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, _, _, chat_svc = services
    other_ids = await chat_svc.list_conversations(current_user.id)
    return {"conversations": other_ids}


@router.get("/{user_id}/messages", response_model=list[ChatMessageResponse], summary="Messages with user")
async def get_messages(
    user_id: str,
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, _, _, chat_svc = services
    messages = await chat_svc.get_messages(current_user.id, user_id)
    return [chat_message_to_response(m) for m in messages]


@router.post("/{user_id}/messages", response_model=ChatMessageResponse, summary="Send message")
async def send_message(
    user_id: str,
    body: SendMessageRequest,
    current_user: CurrentUser,
    services: Services,
):
    _, _, _, _, _, chat_svc = services
    if not body.text.strip():
        raise HTTPException(status_code=400, detail="Message text required")
    msg = await chat_svc.send_message(
        sender_id=current_user.id,
        other_user_id=user_id,
        text=body.text.strip(),
    )
    return chat_message_to_response(msg)
