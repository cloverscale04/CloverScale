import logging
from datetime import UTC, datetime
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.rate_limit import enforce_lead_rate_limit
from app.database.session import get_db_session
from app.models.lead import Lead
from app.schemas.lead import LeadCreateRequest, LeadCreateResponse

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/leads", tags=["Leads"])


@router.post(
    "",
    response_model=LeadCreateResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(enforce_lead_rate_limit)],
    summary="Submit a new website lead",
    description=(
        "Public endpoint that validates and stores an incoming inquiry in PostgreSQL. "
        "Fields such as status, source, id, and timestamps are assigned strictly on "
        "the server. Requests are rate limited per client IP. Lead listing and "
        "retrieval remain private until authentication is implemented."
    ),
    responses={
        status.HTTP_201_CREATED: {
            "model": LeadCreateResponse,
            "description": "Lead submission accepted.",
        },
        status.HTTP_422_UNPROCESSABLE_CONTENT: {
            "description": (
                "Request payload failed validation or included unknown fields."
            ),
        },
        status.HTTP_429_TOO_MANY_REQUESTS: {
            "description": "Too many lead submissions from this client.",
            "headers": {
                "Retry-After": {
                    "description": "Seconds to wait before retrying.",
                    "schema": {"type": "integer"},
                }
            },
        },
        status.HTTP_503_SERVICE_UNAVAILABLE: {
            "description": "Database is temporarily unavailable.",
        },
    },
)
async def create_lead(
    payload: LeadCreateRequest,
    session: AsyncSession = Depends(get_db_session),
) -> LeadCreateResponse:
    """Persist a validated website lead with server-assigned status and source."""
    if payload.website:
        # Silently discard honeypot triggers without persisting or revealing checks.
        logger.info("Lead submission filtered before persistence")
        return LeadCreateResponse(
            id=uuid4(),
            status="new",
            created_at=datetime.now(UTC),
        )

    lead = Lead(
        full_name=payload.full_name,
        email=payload.email,
        phone=payload.phone,
        company=payload.company,
        service_interest=payload.service_interest,
        budget=payload.budget,
        timeline=payload.timeline,
        referral_source=payload.referral_source,
        message=payload.message,
        status="new",
        source="website",
    )

    try:
        session.add(lead)
        await session.commit()
        await session.refresh(lead)
    except (SQLAlchemyError, OSError, TimeoutError) as exc:
        await session.rollback()
        # Log only exception type — never log customer PII (email, phone, message).
        logger.error("Lead persistence failed: %s", type(exc).__name__)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to save lead right now. Please try again later.",
        ) from None

    logger.info("Lead created with id=%s source=%s", lead.id, lead.source)
    return LeadCreateResponse(
        id=lead.id,
        status=lead.status,
        created_at=lead.created_at,
    )
