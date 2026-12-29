/**
 * Pragmatic in-memory rate limiting for auth actions.
 *
 * Limits (sliding window, per server instance):
 * - login:            10 attempts / 15 minutes per IP + email
 * - signup:            5 attempts / hour per IP
 * - password reset
 *   request:           5 attempts / hour per IP + email
 * - password reset
 *   completion:       10 attempts / hour per IP
 * - email verify:     20 attempts / hour per IP
 * - resend verify:     5 attempts / hour per account email
 * - settings email /
 *   password change:  10 attempts / 15 minutes per account
 *
 * Caveat: state lives in this process only. On serverless hosting each
 * instance keeps its own counters, so this blunts casual abuse and
 * credential stuffing from a single source but is not a hard global cap.
 * Swap the store for a shared one (e.g. Upstash/Redis) if the app grows
 * beyond demo scale; call sites only depend on `checkRateLimit`.
 */

export interface RateLimitOptions {
    /** Maximum attempts allowed inside the window. */
    limit: number;
    /** Window length in milliseconds. */
    windowMs: number;
}

export interface RateLimitResult {
    allowed: boolean;
    /** Attempts remaining in the current window (0 when blocked). */
    remaining: number;
    /** Seconds until the oldest attempt leaves the window (0 when allowed). */
    retryAfterSeconds: number;
}

export const RATE_LIMITS = {
    login: { limit: 10, windowMs: 15 * 60 * 1000 },
    signup: { limit: 5, windowMs: 60 * 60 * 1000 },
    passwordResetRequest: { limit: 5, windowMs: 60 * 60 * 1000 },
    passwordReset: { limit: 10, windowMs: 60 * 60 * 1000 },
    emailVerify: { limit: 20, windowMs: 60 * 60 * 1000 },
    resendVerification: { limit: 5, windowMs: 60 * 60 * 1000 },
    accountChange: { limit: 10, windowMs: 15 * 60 * 1000 },
} as const satisfies Record<string, RateLimitOptions>;

// key -> attempt timestamps (ms), oldest first
const attempts = new Map<string, number[]>();

// Bound memory: if the map grows very large, drop keys whose newest
// attempt is older than the longest window we use (1 hour).
const MAX_KEYS = 10_000;
const LONGEST_WINDOW_MS = 60 * 60 * 1000;

function prune(now: number) {
    if (attempts.size <= MAX_KEYS) return;
    for (const [key, stamps] of attempts) {
        const newest = stamps[stamps.length - 1] ?? 0;
        if (now - newest >= LONGEST_WINDOW_MS) attempts.delete(key);
    }
    // Still oversized (active flood): drop oldest-inserted keys.
    while (attempts.size > MAX_KEYS) {
        const first = attempts.keys().next().value;
        if (first === undefined) break;
        attempts.delete(first);
    }
}

/**
 * Record an attempt for `key` and report whether it is allowed.
 * Blocked attempts are not recorded, so the window can recover.
 * `now` is injectable for tests.
 */
export function checkRateLimit(
    key: string,
    { limit, windowMs }: RateLimitOptions,
    now: number = Date.now()
): RateLimitResult {
    const cutoff = now - windowMs;
    const stamps = (attempts.get(key) ?? []).filter((t) => t > cutoff);

    if (stamps.length >= limit) {
        attempts.set(key, stamps);
        const retryAfterSeconds = Math.max(
            1,
            Math.ceil((stamps[0] + windowMs - now) / 1000)
        );
        return { allowed: false, remaining: 0, retryAfterSeconds };
    }

    stamps.push(now);
    attempts.set(key, stamps);
    prune(now);
    return {
        allowed: true,
        remaining: limit - stamps.length,
        retryAfterSeconds: 0,
    };
}

/** User-friendly message; never reveals whether an account exists. */
export function rateLimitMessage(retryAfterSeconds: number): string {
    const minutes = Math.ceil(retryAfterSeconds / 60);
    if (minutes <= 1) {
        return "Too many attempts. Please wait a minute and try again.";
    }
    return `Too many attempts. Please wait about ${minutes} minutes and try again.`;
}

/**
 * Best-effort client IP from proxy headers. `x-forwarded-for` may hold a
 * comma-separated chain; the first entry is the original client.
 * Falls back to "unknown" so header-less requests still share a bucket
 * rather than bypassing the limit.
 */
export function getClientIp(headers: { get(name: string): string | null }): string {
    const forwarded = headers.get("x-forwarded-for");
    if (forwarded) {
        const first = forwarded.split(",")[0]?.trim();
        if (first) return first;
    }
    return headers.get("x-real-ip")?.trim() || "unknown";
}

/** Test helper: clear all counters. */
export function resetRateLimits() {
    attempts.clear();
}
