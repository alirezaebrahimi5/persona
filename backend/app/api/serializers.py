"""Convert domain entities to API response schemas."""

from app.domain.entities import User, Signal, Quote, Match, MatchInsight, ChatMessage
from app.api.schemas import (
    UserResponse,
    SignalResponse,
    QuoteResponse,
    MatchResponse,
    MatchInsightResponse,
    ChatMessageResponse,
)


def user_to_response(u: User) -> UserResponse:
    return UserResponse(
        id=u.id,
        email=u.email,
        username=u.username,
        mbti=u.mbti,
        depthScore=u.depth_score,
        attachmentStyle=u.attachment_style,
        conflictStyle=u.conflict_style,
        ageRange=u.age_range,
        birthday=u.birthday,
        location=u.location,
        lookingFor=u.looking_for,
        relationshipGoal=u.relationship_goal,
        hobbies=u.hobbies,
        interests=u.interests,
        favoriteBooks=u.favorite_books,
        favoriteMovies=u.favorite_movies,
        height=u.height,
        weight=u.weight,
        bodyType=u.body_type,
        gender=u.gender,
        hairColor=u.hair_color,
        eyeColor=u.eye_color,
        education=u.education,
        occupation=u.occupation,
        drinking=u.drinking,
        smoking=u.smoking,
        exercise=u.exercise,
        religion=u.religion,
        languages=u.languages,
        aboutMe=u.about_me,
        bio=u.bio,
        profileImageUrl=u.profile_image_url,
        gallery=u.gallery,
        psychResults=u.psych_results,
    )


def signal_to_response(s: Signal) -> SignalResponse:
    return SignalResponse(
        id=s.id,
        authorId=s.author_id,
        authorUsername=s.author_username,
        authorMbti=s.author_mbti,
        prompt=s.prompt,
        body=s.body,
        createdAt=s.created_at,
        upvotes=s.upvotes,
        downvotes=s.downvotes,
        resonates=s.resonates,
        challenges=s.challenges,
        quoteCount=s.quote_count,
    )


def quote_to_response(q: Quote) -> QuoteResponse:
    return QuoteResponse(
        id=q.id,
        signalId=q.signal_id,
        authorId=q.author_id,
        authorUsername=q.author_username,
        intent=q.intent,
        body=q.body,
        createdAt=q.created_at,
    )


def match_to_response(m: Match) -> MatchResponse:
    return MatchResponse(
        userId=m.user_id,
        username=m.username,
        mbti=m.mbti,
        compatibilityScore=m.compatibility_score,
        stabilityPotential=m.stability_potential,
        growthPotential=m.growth_potential,
        resonancesExchanged=m.resonances_exchanged,
        quotesExchanged=m.quotes_exchanged,
        alignmentThresholdMet=m.alignment_threshold_met,
        unlocked=m.unlocked,
        reasoning=m.reasoning,
    )


def match_insight_to_response(i: MatchInsight) -> MatchInsightResponse:
    return MatchInsightResponse(
        compatibilityScore=i.compatibility_score,
        reasoning=i.reasoning,
        stabilityPotential=i.stability_potential,
        growthPotential=i.growth_potential,
        dimensionScores=i.dimension_scores,
    )


def chat_message_to_response(m: ChatMessage) -> ChatMessageResponse:
    return ChatMessageResponse(
        id=m.id,
        senderId=m.sender_id,
        text=m.text,
        createdAt=m.created_at,
    )
