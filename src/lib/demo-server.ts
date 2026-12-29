import { db } from "@/db";
import { links, profiles, socials, users } from "@/db/schema";
import { eq, ne, and } from "drizzle-orm";
import {
    DEMO_EMAIL,
    DEMO_HANDLE,
    DEMO_LINKS,
    DEMO_NAME,
    DEMO_PROFILE,
    DEMO_SOCIALS,
} from "@/lib/demo";

/**
 * Ensure the shared demo account exists and reset it to sample state.
 *
 * Called only from the rate-limited "demo" credentials provider.
 * This is deliberately NOT an unauthenticated reset endpoint: it can
 * only ever touch the dedicated demo user's own rows, it runs as part
 * of signing that user in, and the demo account has no password.
 * Whatever a previous visitor changed in the demo admin is wiped back
 * to the labelled sample profile on the next demo sign-in.
 */
export async function ensureDemoUser() {
    let user = await db.query.users.findFirst({
        where: eq(users.email, DEMO_EMAIL),
    });

    if (!user) {
        const [created] = await db
            .insert(users)
            .values({
                name: DEMO_NAME,
                email: DEMO_EMAIL,
                emailVerified: new Date(),
                // No password: credentials login can never match, and
                // email/password changes are blocked for this account.
                password: null,
            })
            .returning();
        user = created;
    } else if (user.password || user.name !== DEMO_NAME) {
        // Keep the demo account passwordless and sample-labelled even
        // if something managed to change it.
        await db
            .update(users)
            .set({ password: null, name: DEMO_NAME })
            .where(eq(users.id, user.id));
    }

    // Remove any extra profiles a visitor created on the demo account.
    await db
        .delete(profiles)
        .where(and(eq(profiles.userId, user.id), ne(profiles.handle, DEMO_HANDLE)));

    let profile = await db.query.profiles.findFirst({
        where: eq(profiles.handle, DEMO_HANDLE),
    });

    if (profile && profile.userId !== user.id) {
        // The demo handle belongs to someone else; refuse rather than
        // touching another account's profile.
        return null;
    }

    const sampleFields = {
        name: DEMO_PROFILE.name,
        bio: DEMO_PROFILE.bio,
        location: DEMO_PROFILE.location,
        avatarUrl: null,
        verified: false,
        sectionVisibility: JSON.stringify({ profile: true, socials: true, links: true }),
        preferences: null,
    };

    if (!profile) {
        const [created] = await db
            .insert(profiles)
            .values({ userId: user.id, handle: DEMO_HANDLE, ...sampleFields })
            .returning();
        profile = created;
    } else {
        await db
            .update(profiles)
            .set(sampleFields)
            .where(eq(profiles.id, profile.id));
    }

    // Reset links and socials to the labelled sample set.
    await db.delete(links).where(eq(links.profileId, profile.id));
    await db.delete(socials).where(eq(socials.profileId, profile.id));
    await db.insert(links).values(
        DEMO_LINKS.map((link, index) => ({
            profileId: profile.id,
            title: link.title,
            subtitle: link.subtitle,
            href: link.href,
            icon: "website",
            visible: true,
            order: index,
        }))
    );
    await db.insert(socials).values(
        DEMO_SOCIALS.map((social, index) => ({
            profileId: profile.id,
            platform: social.platform,
            href: social.href,
            label: social.label,
            visible: true,
            order: index,
        }))
    );

    return { id: user.id, name: DEMO_NAME, email: DEMO_EMAIL };
}
