"""Seed the initial Super Admin account directly in PostgreSQL.

Usage (from ai-receptionist/backend):
    python -m scripts.seed_super_admin --email founder@cloverscale.in --name "Founder"
"""

import argparse
import asyncio
import sys

from sqlalchemy import select

from app.database.session import dispose_engine, get_session_factory
from app.models.account import AccountUser


async def seed_super_admin(email: str, name: str | None) -> None:
    normalized_email = email.lower().strip()
    if not normalized_email or "@" not in normalized_email:
        raise ValueError("A valid email address is required.")

    session_factory = get_session_factory()
    try:
        async with session_factory() as session:
            result = await session.execute(
                select(AccountUser).where(AccountUser.email == normalized_email)
            )
            user = result.scalar_one_or_none()
            if user is None:
                user = AccountUser(
                    email=normalized_email,
                    name=(name or normalized_email.split("@")[0]).strip()[:150],
                    provider="google",
                    email_verified=True,
                    role="super_admin",
                )
                session.add(user)
            else:
                user.role = "super_admin"
                if name and name.strip():
                    user.name = name.strip()[:150]

            await session.commit()
            print(f"Super Admin seeded: id={user.id} email={user.email}")
    finally:
        await dispose_engine()


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Seed initial CloverScale Super Admin in PostgreSQL."
    )
    parser.add_argument("--email", required=True, help="Google email address")
    parser.add_argument("--name", default=None, help="Display name")
    args = parser.parse_args()

    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

    asyncio.run(seed_super_admin(args.email, args.name))


if __name__ == "__main__":
    main()
