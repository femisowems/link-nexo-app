/**
 * Admin demo sample content.
 *
 * The demo is a single sample-labelled account entered with one click
 * from the login page (the "demo" provider in src/auth.ts). Its
 * credentials are private: they live only in server environment
 * variables (see src/lib/demo-account.ts), are never displayed in the
 * public UI, and still work in the normal login form for the owner.
 * src/auth.ts resets the demo profile to this sample state on every
 * successful demo sign-in (see src/lib/demo-server.ts). Account-level
 * changes (email, password, profile create/delete, password reset)
 * are blocked for the demo account wherever they are implemented.
 */
export const DEMO_HANDLE = "sample-demo";
export const DEMO_NAME = "Sample Demo";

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
