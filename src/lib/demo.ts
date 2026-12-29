/**
 * Admin demo account constants.
 *
 * The demo is a single shared, sample-labelled account. Its username
 * and password are public by design and displayed on /login; visitors
 * sign in through the normal credentials form, and src/auth.ts resets
 * the demo profile to sample state on every successful demo sign-in
 * (see src/lib/demo-server.ts). Account-level
 * changes (email, password, profile create/delete, password reset)
 * are blocked for this email wherever they are implemented.
 */
export const DEMO_EMAIL = "demo@starterdev.com";
/** Public demo password, displayed on /login next to the username. */
export const DEMO_PASSWORD = "linknexo-demo";
export const DEMO_HANDLE = "sample-demo";
export const DEMO_NAME = "Sample Demo";

export function isDemoEmail(email: string | null | undefined): boolean {
    return !!email && email.trim().toLowerCase() === DEMO_EMAIL;
}

export function isDemoPassword(password: string | null | undefined): boolean {
    return password === DEMO_PASSWORD;
}

export const DEMO_PROFILE = {
    name: "Sample Demo",
    bio: "Sample profile — explore the admin, edit anything, and it resets on the next demo sign-in.",
    location: "Sample City",
} as const;

export const DEMO_LINKS = [
    { title: "Sample: My portfolio", subtitle: "A sample link", href: "https://example.com/portfolio" },
    { title: "Sample: Latest video", subtitle: "Another sample link", href: "https://example.com/video" },
    { title: "Sample: Book a call", subtitle: "Sample scheduling lives in the admin", href: "https://example.com/call" },
] as const;

export const DEMO_SOCIALS = [
    { platform: "instagram", href: "https://example.com/instagram", label: "Instagram (sample)" },
    { platform: "github", href: "https://github.com/femisowems/link-nexo-app", label: "GitHub" },
] as const;
