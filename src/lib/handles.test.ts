import { describe, it, expect } from "vitest";
import { isReservedHandle, normalizeHandle, validateHandle } from "./handles";

describe("validateHandle", () => {
    it("accepts ordinary handles and normalizes case/whitespace", () => {
        expect(validateHandle("  JaneDoe ")).toEqual({ ok: true, handle: "janedoe" });
        expect(validateHandle("jane_doe-2")).toEqual({ ok: true, handle: "jane_doe-2" });
        expect(validateHandle("abc")).toEqual({ ok: true, handle: "abc" });
    });

    it("rejects handles that are too short or too long", () => {
        expect(validateHandle("ab").ok).toBe(false);
        expect(validateHandle("").ok).toBe(false);
        expect(validateHandle("a".repeat(31)).ok).toBe(false);
        expect(validateHandle("a".repeat(30)).ok).toBe(true);
    });

    it("rejects characters outside lowercase alnum, hyphen, underscore", () => {
        for (const bad of ["jane doe", "jane.doe", "jane/doe", "jane@doe", "jané", "jane!"]) {
            expect(validateHandle(bad).ok, bad).toBe(false);
        }
    });

    it("rejects reserved route and brand names, case-insensitively", () => {
        for (const reserved of [
            "admin", "login", "signup", "api", "settings", "dashboard",
            "profile", "profiles", "verify-email", "forgot-password",
            "reset-password", "domain-not-verified", "link-nexo",
            "starterdev", "support", "help", "about", "pricing", "auth",
            "callback", "public", "static", "favicon", "robots", "sitemap",
            "manifest", "_next", "www", "mail", "email", "app", "account",
            "user", "users", "new", "edit", "create", "delete", "null",
            "undefined",
        ]) {
            const result = validateHandle(reserved);
            expect(result.ok, reserved).toBe(false);
            if (!result.ok) expect(result.error).toContain("reserved");
        }
        expect(validateHandle("Admin").ok).toBe(false);
        expect(validateHandle(" LOGIN ").ok).toBe(false);
    });

    it("does not reject handles that merely contain a reserved word", () => {
        expect(validateHandle("adminjane").ok).toBe(true);
        expect(validateHandle("jane-admin").ok).toBe(true);
        expect(validateHandle("loginpage").ok).toBe(true);
    });
});

describe("isReservedHandle / normalizeHandle", () => {
    it("normalizes before checking", () => {
        expect(normalizeHandle("  AbC ")).toBe("abc");
        expect(isReservedHandle("Admin")).toBe(true);
        expect(isReservedHandle("janedoe")).toBe(false);
    });
});
