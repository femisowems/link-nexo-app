import { timingSafeEqual } from "node:crypto";

/**
 * Private admin demo credentials — server-side only.
 *
 * The demo username and password live exclusively in the
 * DEMO_ACCOUNT_EMAIL / DEMO_ACCOUNT_PASSWORD environment variables
 * (set in Vercel, never committed, never shipped to the client).
 * They are not displayed anywhere in the public UI, and there is no
 * public demo panel or one-click sign-in: the password is a private
 * form sign-in for the account owner only. If either variable is
 * unset, demo sign-in is disabled and no email is treated as the
 * demo account.
 *
 * Do not import this module from client components.
 */

export function getDemoEmail(): string | null {
    const email = process.env.DEMO_ACCOUNT_EMAIL?.trim().toLowerCase();
    return email ? email : null;
}

export function getDemoPassword(): string | null {
    const password = process.env.DEMO_ACCOUNT_PASSWORD;
    return password ? password : null;
}

export function isDemoEmail(email: string | null | undefined): boolean {
    const demoEmail = getDemoEmail();
    return !!demoEmail && !!email && email.trim().toLowerCase() === demoEmail;
}

export function isDemoPassword(password: string | null | undefined): boolean {
    const demoPassword = getDemoPassword();
    if (!demoPassword || !password) return false;
    const given = Buffer.from(password);
    const expected = Buffer.from(demoPassword);
    return given.length === expected.length && timingSafeEqual(given, expected);
}
