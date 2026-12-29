from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field

CanonicalRole = Literal["client", "team_member", "super_admin"]


class OAuthUpsertRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    email: EmailStr
    name: str | None = Field(default=None, max_length=150)
    image: str | None = Field(default=None, max_length=1024)
    provider: Literal["google"]
    providerAccountId: str = Field(min_length=1, max_length=255)
    # Kept for contract compatibility; server always enforces 'client' for new users.
    defaultRole: Literal["client"] = "client"


class OAuthUpsertResponse(BaseModel):
    id: str
    role: CanonicalRole


class AccountUserResponse(BaseModel):
    id: str
    name: str
    email: str
    image: str | None = None
    phone: str | None = None
    role: CanonicalRole
    provider: Literal["google"]
    createdAt: str | None = None


class ProfileUpdateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=2, max_length=150)
    phone: str | None = Field(default=None, max_length=32)


class RoleUpdateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    role: CanonicalRole


class ProjectResponse(BaseModel):
    id: str
    name: str
    category: str
    status: str
    lastUpdated: str
    summary: str | None = None
    clientName: str | None = None
    assignedTeam: list[str] | None = None


class NotificationResponse(BaseModel):
    id: str
    title: str
    message: str
    createdAt: str
    read: bool
