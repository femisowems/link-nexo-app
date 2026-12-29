import { AppConfig } from "@/types";

// Sample data used to seed a brand-new profile so the editor is not empty.
// These are placeholder links: new users are expected to edit or delete them.
export const mockData: AppConfig = {
    profile: {
        sectionVisibility: {
            profile: true,
            socials: true,
            links: true,
        },
        socials: [
            { id: "s1", platform: "github", href: "https://github.com", label: "GitHub", visible: true, order: 0 },
            { id: "s2", platform: "twitter", href: "https://twitter.com", label: "Twitter", visible: true, order: 1 },
            { id: "s3", platform: "linkedin", href: "https://linkedin.com", label: "LinkedIn", visible: true, order: 2 },
            { id: "s4", platform: "email", href: "mailto:hello@example.com", label: "Email", visible: true, order: 3 },
        ],
    },
    links: [
        {
            id: "1",
            title: "Sample link: my latest project",
            subtitle: "Sample link \u2014 edit or delete it",
            href: "https://example.com/project",
            badge: "NEW",
            icon: "website",
            openInNewTab: true,
        },
        {
            id: "2",
            title: "Sample link: my portfolio",
            subtitle: "Sample link \u2014 edit or delete it",
            href: "https://example.com/portfolio",
            icon: "website",
            openInNewTab: true,
        },
        {
            id: "3",
            title: "Sample link: my blog",
            subtitle: "Sample link \u2014 edit or delete it",
            href: "https://example.com/blog",
            icon: "email",
            openInNewTab: true,
        },
        {
            id: "4",
            title: "Sample link: book a call",
            subtitle: "Sample link \u2014 edit or delete it",
            href: "https://cal.com/",
            icon: "calendar",
            openInNewTab: true,
        },
        {
            id: "5",
            title: "Sample link: my channel",
            subtitle: "Sample link \u2014 edit or delete it",
            href: "https://youtube.com",
            icon: "youtube",
            openInNewTab: true,
        },
    ],
};
