import { describe, it, expect } from "vitest";
import {
    MAX_AVATAR_BYTES,
    validateAvatarFile,
    validateAvatarUrl,
} from "./avatar";

describe("validateAvatarFile", () => {
    it("accepts allowed image types within the cap", () => {
        for (const type of ["image/png", "image/jpeg", "image/webp", "image/gif"]) {
            expect(validateAvatarFile({ type, size: 1024 })).toBeNull();
        }
        expect(validateAvatarFile({ type: "image/png", size: MAX_AVATAR_BYTES })).toBeNull();
    });

    it("rejects files over 512KB", () => {
        const error = validateAvatarFile({ type: "image/png", size: MAX_AVATAR_BYTES + 1 });
        expect(error).toContain("512KB");
    });

    it("rejects non-image and SVG types", () => {
        expect(validateAvatarFile({ type: "application/pdf", size: 1024 })).not.toBeNull();
        expect(validateAvatarFile({ type: "image/svg+xml", size: 1024 })).not.toBeNull();
        expect(validateAvatarFile({ type: "", size: 1024 })).not.toBeNull();
    });
});

describe("validateAvatarUrl", () => {
    it("accepts empty, remote http(s), and small data URLs", () => {
        expect(validateAvatarUrl("")).toBeNull();
        expect(
            validateAvatarUrl("https://api.dicebear.com/9.x/avataaars/svg?seed=jane")
        ).toBeNull();
        expect(validateAvatarUrl("data:image/png;base64,iVBORw0KGgo=")).toBeNull();
        expect(validateAvatarUrl("data:image/jpeg;base64,/9j/4AAQ")).toBeNull();
    });

    it("rejects oversized data URLs", () => {
        const big = "A".repeat(Math.ceil(MAX_AVATAR_BYTES / 3) * 4 + 4);
        const error = validateAvatarUrl(`data:image/png;base64,${big}`);
        expect(error).toContain("512KB");
    });

    it("rejects non-image data URLs and unsafe schemes", () => {
        expect(validateAvatarUrl("data:text/html;base64,PHNjcmlwdD4=")).not.toBeNull();
        expect(validateAvatarUrl("data:image/svg+xml;base64,PHN2Zz4=")).not.toBeNull();
        expect(validateAvatarUrl("javascript:alert(1)")).not.toBeNull();
        expect(validateAvatarUrl("not a url")).not.toBeNull();
    });
});
