import { describe, expect, it } from "vitest";
import { DEMO_EMAIL, DEMO_HANDLE, DEMO_LINKS, isDemoEmail } from "./demo";
import { validateHandle } from "./handles";

describe("demo account", () => {
    it("uses a dummy starterdev address", () => {
        expect(DEMO_EMAIL.endsWith("@starterdev.com")).toBe(true);
    });

    it("recognises the demo email case-insensitively", () => {
        expect(isDemoEmail(DEMO_EMAIL)).toBe(true);
        expect(isDemoEmail("  Demo@StarterDev.com ")).toBe(true);
        expect(isDemoEmail("someone@example.com")).toBe(false);
        expect(isDemoEmail(null)).toBe(false);
        expect(isDemoEmail(undefined)).toBe(false);
    });

    it("demo handle passes handle validation", () => {
        expect(validateHandle(DEMO_HANDLE).ok).toBe(true);
    });

    it("sample links are labelled", () => {
        for (const link of DEMO_LINKS) {
            expect(link.title.startsWith("Sample:")).toBe(true);
        }
    });
});
