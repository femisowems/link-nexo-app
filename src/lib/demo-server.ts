import { db } from "@/db";
import { links, profiles, socials, users } from "@/db/schema";
import { eq, ne, and } from "drizzle-orm";
import bcrypt from "bcryptjs";
import {
    DEMO_HANDLE,
    DEMO_LINKS,
    DEMO_NAME,
    DEMO_PROFILE,
    DEMO_SOCIALS,
} from "@/lib/demo";
import { getDemoEmail, getDemoPassword } from "@/lib/demo-account";

/**
 * Ensure the shared demo account exists and reset it to sample state.
 *
 * Called only from src/auth.ts: the one-click demo provider, or the
 * credentials provider after the private demo password (server env
 * only) has been verified. This is deliberately NOT an
 * unauthenticated reset endpoint: it can only ever touch the
 * dedicated demo user's own rows, and it runs as part of signing
 * that user in.
 * Whatever a previous visitor changed in the demo admin is wiped back
 * to the labelled sample profile on the next demo sign-in.
 */
export async function ensureDemoUser() {
    const demoEmail = getDemoEmail();
    const demoPassword = getDemoPassword();
    if (!demoEmail || !demoPassword) return null;

    let user = await db.query.users.findFirst({
        where: eq(users.email, demoEmail),
    });

    if (!user) {
        const [created] = await db
            .insert(users)
            .values({
                name: DEMO_NAME,
                email: demoEmail,
                emailVerified: new Date(),
                // Private demo password from server env; email and
                // password changes are blocked for this account.
                password: await bcrypt.hash(demoPassword, 12),
            })
            .returning();
        user = created;
    } else {
        // Keep the demo password in sync with the private env value
        // (this is what rotates it) and the account sample-labelled,
        // even if something changed it.
        const passwordOk =
            !!user.password && (await bcrypt.compare(demoPassword, user.password));
        if (!passwordOk || user.name !== DEMO_NAME) {
            await db
                .update(users)
                .set({
                    password: passwordOk
                        ? user.password
                        : await bcrypt.hash(demoPassword, 12),
                    name: DEMO_NAME,
                })
                .where(eq(users.id, user.id));
        }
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

    return { id: user.id, name: DEMO_NAME, email: demoEmail };
}
