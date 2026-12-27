import re
from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

_PHONE_ALLOWED_CHARS = re.compile(r"^[0-9+\-().\s]+$")


class LeadCreateRequest(BaseModel):
    """Public contact-form payload accepted by POST /api/v1/leads."""

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid",
    )

    full_name: str = Field(
        ...,
        min_length=2,
        max_length=150,
        description="Full name of the person submitting the inquiry.",
        examples=["Aarav Mehta"],
    )
    email: EmailStr = Field(
        ...,
        max_length=254,
        description="Contact email address (normalized to lowercase).",
        examples=["aarav@example.com"],
    )
    phone: str | None = Field(
        default=None,
        max_length=32,
        description=(
            "Optional phone or WhatsApp number (international formats allowed)."
        ),
        examples=["+91 98765 43210"],
    )
    company: str | None = Field(
        default=None,
        max_length=150,
        description="Optional company or brand name.",
        examples=["Acme Studio"],
    )
    service_interest: str | None = Field(
        default=None,
        max_length=500,
        description=(
            "Optional service interest (single service or comma-separated selections)."
        ),
        examples=["Full-Stack Web Development, AI Solutions & Workflow Automation"],
    )
    budget: str | None = Field(
        default=None,
        max_length=64,
        description="Optional approximate project budget range.",
        examples=["$5,000 – $15,000"],
    )
    timeline: str | None = Field(
        default=None,
        max_length=64,
        description="Optional expected project timeline.",
        examples=["1 – 3 months"],
    )
    referral_source: str | None = Field(
        default=None,
        max_length=100,
        description="Optional channel describing how the lead found CloverScale.",
        examples=["Google Search"],
    )
    message: str = Field(
        ...,
        min_length=10,
        max_length=5000,
        description="Project overview or inquiry message.",
        examples=[
            "We need a custom web platform and AI workflow automation for our team."
        ],
    )
    website: str = Field(
        default="",
        max_length=255,
        description=(
            "Optional hidden honeypot field for basic spam filtering. "
            "Must remain empty for normal submissions; never persisted."
        ),
        examples=[""],
    )

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()

    @field_validator(
        "company",
        "service_interest",
        "budget",
        "timeline",
        "referral_source",
        mode="before",
    )
    @classmethod
    def blank_optional_to_none(cls, value: object) -> object:
        if isinstance(value, str) and not value.strip():
            return None
        return value

    @field_validator("phone", mode="before")
    @classmethod
    def validate_phone(cls, value: object) -> object:
        if value is None:
            return None
        if not isinstance(value, str):
            return value
        cleaned = value.strip()
        if not cleaned:
            return None
        if not _PHONE_ALLOWED_CHARS.match(cleaned):
            raise ValueError("Phone number contains invalid characters.")
        digits = [ch for ch in cleaned if ch.isdigit()]
        if not (7 <= len(digits) <= 20):
            raise ValueError("Phone number must contain between 7 and 20 digits.")
        return cleaned


class LeadCreateResponse(BaseModel):
    """Minimal safe response returned after storing a new lead."""

    id: UUID = Field(..., description="Unique server-generated lead identifier.")
    status: str = Field(..., description="Server-assigned initial lead status.")
    created_at: datetime = Field(
        ..., description="Timezone-aware timestamp when the lead was created."
    )
