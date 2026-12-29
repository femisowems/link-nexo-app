import { describe, it, expect, beforeEach } from "vitest";
import {
    checkRateLimit,
    getClientIp,
    rateLimitMessage,
    resetRateLimits,
} from "./rate-limit";

const opts = { limit: 3, windowMs: 60_000 };
const t0 = 1_700_000_000_000;

describe("checkRateLimit", () => {
    beforeEach(() => resetRateLimits());

    it("allows attempts up to the limit and reports remaining", () => {
        expect(checkRateLimit("k", opts, t0)).toMatchObject({ allowed: true, remaining: 2 });
        expect(checkRateLimit("k", opts, t0 + 1)).toMatchObject({ allowed: true, remaining: 1 });
        expect(checkRateLimit("k", opts, t0 + 2)).toMatchObject({ allowed: true, remaining: 0 });
    });

    it("blocks attempts over the limit with a retry delay", () => {
        for (let i = 0; i < 3; i++) checkRateLimit("k", opts, t0 + i);
        const blocked = checkRateLimit("k", opts, t0 + 10_000);
        expect(blocked.allowed).toBe(false);
        expect(blocked.remaining).toBe(0);
        expect(blocked.retryAfterSeconds).toBe(50);
    });

    it("does not record blocked attempts, so the window recovers", () => {
        for (let i = 0; i < 3; i++) checkRateLimit("k", opts, t0);
        expect(checkRateLimit("k", opts, t0 + 30_000).allowed).toBe(false);
        // After the original attempts age out, attempts are allowed again
        // even though a blocked attempt happened in between.
        expect(checkRateLimit("k", opts, t0 + 60_001).allowed).toBe(true);
    });

    it("resets after the window passes (sliding window)", () => {
        checkRateLimit("k", opts, t0);
        checkRateLimit("k", opts, t0 + 30_000);
        checkRateLimit("k", opts, t0 + 30_000);
        expect(checkRateLimit("k", opts, t0 + 59_000).allowed).toBe(false);
        // First attempt leaves the window; one slot frees up.
        expect(checkRateLimit("k", opts, t0 + 60_001).allowed).toBe(true);
        expect(checkRateLimit("k", opts, t0 + 60_002).allowed).toBe(false);
    });

    it("isolates keys from each other", () => {
        for (let i = 0; i < 3; i++) checkRateLimit("login:1.2.3.4:a@example.com", opts, t0);
        expect(checkRateLimit("login:1.2.3.4:a@example.com", opts, t0).allowed).toBe(false);
        expect(checkRateLimit("login:1.2.3.4:b@example.com", opts, t0).allowed).toBe(true);
        expect(checkRateLimit("login:5.6.7.8:a@example.com", opts, t0).allowed).toBe(true);
        expect(checkRateLimit("signup:1.2.3.4", opts, t0).allowed).toBe(true);
    });
});

describe("getClientIp", () => {
    const headers = (map: Record<string, string>) => ({
        get: (name: string) => map[name] ?? null,
    });

    it("takes the first x-forwarded-for entry", () => {
        expect(getClientIp(headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" }))).toBe("1.2.3.4");
    });

    it("falls back to x-real-ip, then unknown", () => {
        expect(getClientIp(headers({ "x-real-ip": "5.6.7.8" }))).toBe("5.6.7.8");
        expect(getClientIp(headers({}))).toBe("unknown");
    });
});

describe("rateLimitMessage", () => {
    it("is friendly and rounds up to minutes", () => {
        expect(rateLimitMessage(30)).toContain("wait a minute");
        expect(rateLimitMessage(61)).toContain("about 2 minutes");
        expect(rateLimitMessage(900)).toContain("about 15 minutes");
    });
});
