/**
 * Profile handle validation + reserved names.
 *
 * Existing rules (kept, so current handles stay valid): lowercase
 * letters, numbers, hyphens and underscores, at least 3 characters.
 * New creations additionally cap at 30 characters and may not claim a
 * reserved name — app routes and brand/system words that would collide
 * with a top-level path (profiles live at /<handle>) or imply an
 * official account.
 */

export const HANDLE_MIN_LENGTH = 3;
export const HANDLE_MAX_LENGTH = 30;
export const HANDLE_PATTERN = /^[a-z0-9_-]+$/;

export const RESERVED_HANDLES: ReadonlySet<string> = new Set([
    // App routes (top-level paths a profile would shadow)
    "admin",
    "api",
    "auth",
    "callback",
    "dashboard",
    "domain-not-verified",
    "forgot-password",
    "login",
    "profile",
    "profiles",
    "reset-password",
    "settings",
    "signup",
    "verify-email",
    // System / well-known paths
    "_next",
    "favicon",
    "manifest",
    "public",
    "robots",
    "sitemap",
    "static",
    "www",
    // Brand + official-sounding names
    "about",
    "account",
    "app",
    "create",
    "delete",
    "edit",
    "email",
    "help",
    "link-nexo",
    "linknexo",
    "mail",
    "new",
    "pricing",
    "starterdev",
    "support",
    "user",
    "users",
    // Sentinels that break URLs / debugging
    "null",
    "undefined",
]);

export function normalizeHandle(raw: string): string {
    return raw.trim().toLowerCase();
}

export function isReservedHandle(handle: string): boolean {
    return RESERVED_HANDLES.has(normalizeHandle(handle));
}

export type HandleValidation =
    | { ok: true; handle: string }
    | { ok: false; error: string };

/** Validate a handle for creation/change. Returns the normalized handle. */
export function validateHandle(raw: string): HandleValidation {
    const handle = normalizeHandle(raw ?? "");
    if (handle.length < HANDLE_MIN_LENGTH) {
        return { ok: false, error: "Handle must be at least 3 characters." };
    }
    if (handle.length > HANDLE_MAX_LENGTH) {
        return {
            ok: false,
            error: `Handle must be at most ${HANDLE_MAX_LENGTH} characters.`,
        };
    }
    if (!HANDLE_PATTERN.test(handle)) {
        return {
            ok: false,
            error: "Handle can only contain letters, numbers, hyphens, or underscores.",
        };
    }
    if (isReservedHandle(handle)) {
        return { ok: false, error: `@${handle} is reserved and can't be used.` };
    }
    return { ok: true, handle };
}
