
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { parseLocation } from "@/lib/utils";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SocialRow } from "@/components/profile/SocialRow";
import { LinkList } from "@/components/links/LinkList";
import { ProfileViewModeWrapper } from "@/components/profile/ProfileViewModeWrapper";
import { LinkItem } from "@/types";
import type { Metadata } from "next";

// Force dynamic rendering as data comes from DB
export const dynamic = "force-dynamic";

interface Props {
    params: Promise<{
        handle: string;
    }>;
}

async function getProfile(handle: string) {
    const profile = await db.query.profiles.findFirst({
        where: eq(profiles.handle, handle),
        with: {
            user: true,
            links: {
                orderBy: (links, { desc }) => [desc(links.order)],
            },
            socials: {
                orderBy: (socials, { asc }) => [asc(socials.order)],
            }
        }
    });

    if (!profile) return null;

    // Note: we fetch links above via relation now!
    const userLinks = profile.links;

    const now = new Date();

    // Filter visible links for public view, including schedule bounds, and transform types
    const visibleLinks: LinkItem[] = userLinks
        .filter((l) => {
            if (!l.visible) return false;
            if (l.startDate && new Date(l.startDate) > now) return false;
            if (l.endDate && new Date(l.endDate) < now) return false;
            return true;
        })
        .map(l => ({
            id: l.id,
            profileId: l.profileId,
            title: l.title,
            subtitle: l.subtitle || undefined,
            href: l.href,
            visible: l.visible ?? true,
            icon: (l.icon as "website" | "github" | "linkedin" | "twitter" | "youtube" | "instagram" | "email" | "calendar" | "custom") || undefined,
            order: l.order ?? 0,
            badge: l.badge || undefined,
            openInNewTab: l.openInNewTab ?? undefined,
            startDate: l.startDate ? new Date(l.startDate) : null,
            endDate: l.endDate ? new Date(l.endDate) : null,
        }));

    return {
        ...profile,
        name: profile.name, // Use dedicated profile name exactly as it is (can be empty string)
        bio: profile.bio || "",
        location: parseLocation(profile.location),
        avatarUrl: profile.avatarUrl || "",
        verified: profile.verified ?? false,
        // safe parse sectionVisibility
        sectionVisibility: typeof profile.sectionVisibility === 'string' ? JSON.parse(profile.sectionVisibility) : profile.sectionVisibility,
        preferences: profile.preferences ? JSON.parse(profile.preferences) : undefined,
        links: visibleLinks,
        socials: profile.socials.map(s => ({
            ...s,
            // Cast platform to correct type or validate
            platform: s.platform as "github" | "linkedin" | "twitter" | "youtube" | "instagram" | "email" | "website",
            label: s.label || undefined,
            visible: s.visible ?? true,
            order: s.order ?? 0
        }))
    };
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { handle } = await params;
    const profile = await getProfile(handle);

    if (!profile) {
        return {
            title: "Profile Not Found | Link-Nexo",
            description: "This profile could not be found on Link-Nexo.",
            robots: { index: false, follow: false },
        };
    }

    const title = `${profile.name || profile.handle} | Link-Nexo`;
    const description =
        profile.bio || `Check out ${profile.handle}'s links on Link-Nexo`;
    // Only remote avatars can be share images; uploaded avatars are
    // data URLs stored in the database and are not fetchable by
    // link-preview crawlers.
    const shareImage = /^https?:\/\//.test(profile.avatarUrl)
        ? profile.avatarUrl
        : undefined;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: "profile",
            url: `/${profile.handle}`,
            siteName: "Link-Nexo",
            ...(shareImage ? { images: [{ url: shareImage, alt: title }] } : {}),
        },
        twitter: {
            card: "summary",
            title,
            description,
            ...(shareImage ? { images: [shareImage] } : {}),
        },
    };
}

export default async function ProfilePage({ params }: Props) {
    const { handle } = await params;

    if (["login", "admin", "api"].includes(handle)) {
        return notFound();
    }

    const profile = await getProfile(handle);

    if (!profile) {
        notFound();
    }

    const { preferences } = profile;

    // Define public HTML root equivalent wrapper styles based on preferences
    const themeClass = preferences?.theme === "dark" ? "dark" : preferences?.theme === "light" ? "light" : "";
    const motionClass = preferences?.reduceMotion ? "reduce-motion" : "";
    const contrastClass = preferences?.highContrastMode ? "high-contrast" : "";
    const textClass = preferences?.largerText ? "larger-text" : "";

    return (
        <div
            className={`min-h-screen ${themeClass} ${motionClass} ${contrastClass} ${textClass}`}
            data-accent={preferences?.accentColor || "blue"}
            data-link-style={preferences?.linkStyle || "rounded"}
        >
            <ProfileViewModeWrapper profile={profile}>
                <main className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background/90 to-muted/20">
                    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
                        <ProfileHeader profile={profile} editable={false} />
                        <SocialRow socials={profile.socials} profileId={profile.id} profile={profile} visible={profile.sectionVisibility?.socials} editable={false} />
                        <LinkList profileId={profile.id} links={profile.links} visible={profile.sectionVisibility?.links} editable={false} />
                    </div>
                    <div className="fixed bottom-4 right-4 text-xs text-muted-foreground opacity-50 hover:opacity-100 transition-opacity">
                        Powered by Link-Nexo \u00b7 StarterDev
                    </div>
                </main>
            </ProfileViewModeWrapper>
        </div>
    );
}
