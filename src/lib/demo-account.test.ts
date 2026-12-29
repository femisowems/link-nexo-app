import { afterEach, describe, expect, it, vi } from "vitest";
import { getDemoEmail, getDemoPassword, isDemoEmail, isDemoPassword } from "./demo-account";

describe("private demo account credentials", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("reads credentials from server env only", () => {
        vi.stubEnv("DEMO_ACCOUNT_EMAIL", " Demo@Example.com ");
        vi.stubEnv("DEMO_ACCOUNT_PASSWORD", "test-only-password");
        expect(getDemoEmail()).toBe("demo@example.com");
        expect(getDemoPassword()).toBe("test-only-password");
        expect(isDemoEmail("demo@example.com")).toBe(true);
        expect(isDemoEmail(" Demo@Example.com ")).toBe(true);
        expect(isDemoEmail("someone@example.com")).toBe(false);
        expect(isDemoPassword("test-only-password")).toBe(true);
        expect(isDemoPassword("wrong-password")).toBe(false);
        expect(isDemoPassword(null)).toBe(false);
        expect(isDemoPassword(undefined)).toBe(false);
    });

    it("disables demo sign-in when env is unset", () => {
        vi.stubEnv("DEMO_ACCOUNT_EMAIL", "");
        vi.stubEnv("DEMO_ACCOUNT_PASSWORD", "");
        expect(getDemoEmail()).toBeNull();
        expect(getDemoPassword()).toBeNull();
        expect(isDemoEmail("demo@example.com")).toBe(false);
        expect(isDemoPassword("test-only-password")).toBe(false);
    });
});
