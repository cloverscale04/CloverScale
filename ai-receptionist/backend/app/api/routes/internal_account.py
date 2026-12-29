import uuid
from typing import cast

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.internal_auth import require_service_token
from app.database.session import get_db_session
from app.models.account import (
    AccountUser,
    Notification,
    Project,
    ProjectAssignment,
)
from app.schemas.account import (
    AccountUserResponse,
    CanonicalRole,
    NotificationResponse,
    OAuthUpsertRequest,
    OAuthUpsertResponse,
    ProfileUpdateRequest,
    ProjectResponse,
    RoleUpdateRequest,
)

router = APIRouter(
    prefix="/api/internal",
    tags=["Internal Account"],
    dependencies=[Depends(require_service_token)],
)


def _parse_uuid(raw: str, field: str = "user_id") -> uuid.UUID:
    try:
        return uuid.UUID(raw)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid {field} format.",
        ) from None


def _to_user_response(user: AccountUser) -> AccountUserResponse:
    return AccountUserResponse(
        id=str(user.id),
        name=user.name,
        email=user.email,
        image=user.image,
        phone=user.phone,
        role=cast(CanonicalRole, user.role),
        provider="google",
        createdAt=user.created_at.isoformat() if user.created_at else None,
    )


async def _require_super_admin(
    requester_id: str,
    session: AsyncSession,
) -> AccountUser:
    req_uuid = _parse_uuid(requester_id, "requesterId")
    result = await session.execute(
        select(AccountUser).where(AccountUser.id == req_uuid)
    )
    requester = result.scalar_one_or_none()
    if requester is None or requester.role != "super_admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Super Admin authorization required.",
        )
    return requester


@router.post(
    "/users/oauth-upsert",
    response_model=OAuthUpsertResponse,
)
async def oauth_upsert_user(
    payload: OAuthUpsertRequest,
    session: AsyncSession = Depends(get_db_session),
) -> OAuthUpsertResponse:
    """Create or update a Google OAuth user. New users always receive 'client'."""
    normalized_email = payload.email.lower().strip()

    result = await session.execute(
        select(AccountUser).where(
            or_(
                AccountUser.google_sub == payload.providerAccountId,
                AccountUser.email == normalized_email,
            )
        )
    )
    existing = result.scalar_one_or_none()

    if existing is None:
        new_user = AccountUser(
            google_sub=payload.providerAccountId,
            provider="google",
            email=normalized_email,
            email_verified=True,
            name=(payload.name or normalized_email.split("@")[0]).strip()[:150],
            image=payload.image,
            role="client",
        )
        session.add(new_user)
        await session.commit()
        await session.refresh(new_user)
        return OAuthUpsertResponse(
            id=str(new_user.id),
            role=cast(CanonicalRole, new_user.role),
        )

    if existing.google_sub is None:
        existing.google_sub = payload.providerAccountId
    if payload.name and payload.name.strip():
        existing.name = payload.name.strip()[:150]
    if payload.image:
        existing.image = payload.image

    await session.commit()
    await session.refresh(existing)
    return OAuthUpsertResponse(
        id=str(existing.id),
        role=cast(CanonicalRole, existing.role),
    )


@router.get(
    "/users/{user_id}",
    response_model=AccountUserResponse,
)
async def get_user_profile(
    user_id: str,
    email: str = Query(..., min_length=3),
    session: AsyncSession = Depends(get_db_session),
) -> AccountUserResponse:
    """Fetch user profile only when both user_id and verified email match."""
    uid = _parse_uuid(user_id)
    normalized_email = email.lower().strip()

    result = await session.execute(
        select(AccountUser).where(
            AccountUser.id == uid,
            AccountUser.email == normalized_email,
        )
    )
    user = result.scalar_one_or_none()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found.",
        )
    return _to_user_response(user)


@router.patch(
    "/users/{user_id}/profile",
    response_model=AccountUserResponse,
)
async def update_user_profile(
    user_id: str,
    payload: ProfileUpdateRequest,
    session: AsyncSession = Depends(get_db_session),
) -> AccountUserResponse:
    """Update editable profile fields (name & phone only)."""
    uid = _parse_uuid(user_id)
    result = await session.execute(
        select(AccountUser).where(AccountUser.id == uid)
    )
    user = result.scalar_one_or_none()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found.",
        )

    user.name = payload.name.strip()
    user.phone = payload.phone.strip() if payload.phone else None

    await session.commit()
    await session.refresh(user)
    return _to_user_response(user)


@router.get(
    "/projects",
    response_model=list[ProjectResponse],
)
async def list_authorized_projects(
    userId: str = Query(..., min_length=1),
    role: CanonicalRole | None = Query(default=None),
    session: AsyncSession = Depends(get_db_session),
) -> list[ProjectResponse]:
    """List projects strictly scoped by the user's trusted DB role."""
    del role  # Never trust client/query role; always resolve role from DB.
    uid = _parse_uuid(userId, "userId")

    user_res = await session.execute(
        select(AccountUser).where(AccountUser.id == uid)
    )
    user = user_res.scalar_one_or_none()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found.",
        )

    stmt = select(Project).options(
        selectinload(Project.client),
        selectinload(Project.assignments).selectinload(ProjectAssignment.user),
    )

    if user.role == "client":
        stmt = stmt.where(Project.client_id == user.id)
    elif user.role == "team_member":
        stmt = stmt.join(
            ProjectAssignment, ProjectAssignment.project_id == Project.id
        ).where(ProjectAssignment.user_id == user.id)
    elif user.role != "super_admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid role.",
        )

    stmt = stmt.order_by(Project.updated_at.desc())
    projects = (await session.execute(stmt)).scalars().unique().all()

    return [
        ProjectResponse(
            id=str(p.id),
            name=p.name,
            category=p.category,
            status=p.status,
            lastUpdated=p.updated_at.isoformat() if p.updated_at else "",
            summary=p.summary,
            clientName=(
                p.client.name
                if user.role in {"team_member", "super_admin"} and p.client
                else None
            ),
            assignedTeam=(
                [a.user.name for a in p.assignments if a.user]
                if user.role == "super_admin"
                else None
            ),
        )
        for p in projects
    ]


@router.get(
    "/notifications",
    response_model=list[NotificationResponse],
)
async def list_user_notifications(
    userId: str = Query(..., min_length=1),
    session: AsyncSession = Depends(get_db_session),
) -> list[NotificationResponse]:
    """List notifications belonging exclusively to the authenticated user."""
    uid = _parse_uuid(userId, "userId")

    user_res = await session.execute(
        select(AccountUser.id).where(AccountUser.id == uid)
    )
    if user_res.scalar_one_or_none() is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found.",
        )

    notif_res = await session.execute(
        select(Notification)
        .where(Notification.user_id == uid)
        .order_by(Notification.created_at.desc())
    )
    items = notif_res.scalars().all()
    return [
        NotificationResponse(
            id=str(n.id),
            title=n.title,
            message=n.message,
            createdAt=n.created_at.isoformat() if n.created_at else "",
            read=n.read,
        )
        for n in items
    ]


@router.get(
    "/admin/users",
    response_model=list[AccountUserResponse],
)
async def list_all_users_admin(
    requesterId: str = Query(..., min_length=1),
    session: AsyncSession = Depends(get_db_session),
) -> list[AccountUserResponse]:
    """List all users (Super Admin only, verified against DB)."""
    await _require_super_admin(requesterId, session)
    result = await session.execute(
        select(AccountUser).order_by(AccountUser.created_at.desc())
    )
    return [_to_user_response(u) for u in result.scalars().all()]


@router.patch(
    "/admin/users/{target_user_id}/role",
    response_model=AccountUserResponse,
)
async def update_user_role_admin(
    target_user_id: str,
    payload: RoleUpdateRequest,
    requesterId: str = Query(..., min_length=1),
    session: AsyncSession = Depends(get_db_session),
) -> AccountUserResponse:
    """Update a user's RBAC role (Super Admin only, verified against DB)."""
    await _require_super_admin(requesterId, session)
    target_uuid = _parse_uuid(target_user_id, "target_user_id")

    result = await session.execute(
        select(AccountUser).where(AccountUser.id == target_uuid)
    )
    target = result.scalar_one_or_none()
    if target is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Target user not found.",
        )

    target.role = payload.role
    await session.commit()
    await session.refresh(target)
    return _to_user_response(target)
