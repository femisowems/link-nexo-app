/**
 * Avatar validation.
 *
 * Uploaded avatars are stored as base64 data URLs in the database, so
 * the input file is capped at 512 KB (about 683 KB of base64 text).
 * The same cap is enforced client-side before reading the file and
 * server-side before saving, so a direct action call can't store an
 * oversized or non-image payload.
 */

export const MAX_AVATAR_BYTES = 512 * 1024;
export const MAX_AVATAR_LABEL = "512KB";

export const ALLOWED_AVATAR_TYPES = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/gif",
] as const;

/** Client-side check on the picked file. Returns an error or null. */
export function validateAvatarFile(file: { type: string; size: number }): string | null {
    if (!(ALLOWED_AVATAR_TYPES as readonly string[]).includes(file.type)) {
        return "Please upload a JPG, PNG, WebP, or GIF image.";
    }
    if (file.size > MAX_AVATAR_BYTES) {
        return `Image must be smaller than ${MAX_AVATAR_LABEL}. Please choose a smaller image.`;
    }
    if (file.size === 0) {
        return "That image appears to be empty. Please choose another.";
    }
    return null;
}

const DATA_URL_PATTERN =
    /^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/;

// Base64 expands data by ~4/3; cap the payload at the encoded size of
// MAX_AVATAR_BYTES (rounded up to a whole base64 group).
const MAX_BASE64_LENGTH = Math.ceil(MAX_AVATAR_BYTES / 3) * 4;
const MAX_REMOTE_URL_LENGTH = 2048;

/**
 * Server-side check on a stored avatar value. Accepts: empty string
 * (no avatar), an http(s) image URL (e.g. the generated default), or a
 * base64 data URL of an allowed image type within the size cap.
 * Returns an error or null.
 */
export function validateAvatarUrl(value: string): string | null {
    if (!value) return null;

    if (value.startsWith("data:")) {
        const match = DATA_URL_PATTERN.exec(value);
        if (!match) {
            return "Avatar must be a JPG, PNG, WebP, or GIF image.";
        }
        if (match[2].length > MAX_BASE64_LENGTH) {
            return `Avatar image must be smaller than ${MAX_AVATAR_LABEL}. Please choose a smaller image.`;
        }
        return null;
    }

    if (value.length > MAX_REMOTE_URL_LENGTH) {
        return "Avatar URL is too long.";
    }
    try {
        const url = new URL(value);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
            return "Avatar must be an image upload or an http(s) image URL.";
        }
    } catch {
        return "Avatar must be an image upload or an http(s) image URL.";
    }
    return null;
}
