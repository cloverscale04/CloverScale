import asyncio
import logging
import math
import time
from collections import deque
from collections.abc import Callable

from fastapi import HTTPException, Request, status

from app.core.config import get_settings

logger = logging.getLogger(__name__)


def resolve_client_ip(
    request: Request,
    trusted_proxy_ips: frozenset[str],
) -> str:
    """Return the client IP without blindly trusting X-Forwarded-For."""
    peer_ip = (
        request.client.host if request.client and request.client.host else "unknown"
    )
    if not trusted_proxy_ips or peer_ip not in trusted_proxy_ips:
        return peer_ip

    forwarded_for = request.headers.get("x-forwarded-for", "")
    if not forwarded_for:
        return peer_ip

    # Walk right-to-left to pick the first hop not in our trusted proxy set.
    hops = [part.strip() for part in forwarded_for.split(",") if part.strip()]
    for hop in reversed(hops):
        if hop not in trusted_proxy_ips:
            return hop

    return peer_ip


class InMemoryRateLimiter:
    """Async-safe single-process sliding-window rate limiter with bounded memory."""

    def __init__(
        self,
        *,
        clock: Callable[[], float] = time.monotonic,
        sweep_interval: int = 128,
    ) -> None:
        self._clock = clock
        self._sweep_interval = max(1, sweep_interval)
        self._lock = asyncio.Lock()
        self._entries: dict[str, deque[float]] = {}
        self._ops = 0

    def _prune_key(self, key: str, cutoff: float) -> deque[float] | None:
        bucket = self._entries.get(key)
        if bucket is None:
            return None
        while bucket and bucket[0] <= cutoff:
            bucket.popleft()
        if not bucket:
            del self._entries[key]
            return None
        return bucket

    def _sweep_expired(self, cutoff: float, max_keys: int) -> None:
        expired_keys = []
        for key, bucket in self._entries.items():
            while bucket and bucket[0] <= cutoff:
                bucket.popleft()
            if not bucket:
                expired_keys.append(key)

        for key in expired_keys:
            del self._entries[key]

        # Enforce hard key cap by evicting oldest-activity entries if still oversized.
        if len(self._entries) > max_keys:
            overflow = len(self._entries) - max_keys
            oldest_keys = sorted(
                self._entries,
                key=lambda k: self._entries[k][-1],
            )[:overflow]
            for key in oldest_keys:
                del self._entries[key]

    async def check(
        self,
        key: str,
        *,
        max_requests: int,
        window_seconds: int,
        max_keys: int = 10_000,
    ) -> tuple[bool, int]:
        """Record an attempt if allowed; return (allowed, retry_after_seconds)."""
        async with self._lock:
            now = self._clock()
            cutoff = now - window_seconds
            self._ops += 1

            if self._ops % self._sweep_interval == 0 or len(self._entries) >= max_keys:
                self._sweep_expired(cutoff, max_keys)

            bucket = self._prune_key(key, cutoff)
            if bucket is not None and len(bucket) >= max_requests:
                retry_after = max(1, math.ceil((bucket[0] + window_seconds) - now))
                return False, retry_after

            if bucket is None:
                if len(self._entries) >= max_keys:
                    self._sweep_expired(cutoff, max(0, max_keys - 1))
                bucket = deque()
                self._entries[key] = bucket

            bucket.append(now)
            return True, 0

    def reset(self) -> None:
        """Clear all stored windows (intended for isolated unit tests)."""
        self._entries.clear()
        self._ops = 0

    @property
    def tracked_keys(self) -> int:
        return len(self._entries)


lead_rate_limiter = InMemoryRateLimiter()


async def enforce_lead_rate_limit(request: Request) -> None:
    """FastAPI dependency enforcing the configurable lead-submission rate limit."""
    cfg = get_settings()
    client_key = resolve_client_ip(request, cfg.trusted_proxy_ip_set)
    allowed, retry_after = await lead_rate_limiter.check(
        client_key,
        max_requests=cfg.lead_rate_limit_max_requests,
        window_seconds=cfg.lead_rate_limit_window_seconds,
        max_keys=cfg.lead_rate_limit_max_keys,
    )
    if not allowed:
        # Never log client IP addresses or other personal information.
        logger.warning("Rate limit exceeded for lead submission")
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many requests. Please try again later.",
            headers={"Retry-After": str(retry_after)},
        )
