import { describe, it, expect } from 'vitest';
import { mockData } from './mock-data';

// Integrity checks for the sample data seeded into new profiles.
// Deliberately avoids asserting on marketing fields (badge, variant
// copy, etc.) so content scrubs don't break these tests.
describe('mockData', () => {
    it('has sample links with titles and valid URLs', () => {
        expect(mockData.links.length).toBeGreaterThan(0);
        for (const link of mockData.links) {
            expect(link.title.trim()).not.toBe('');
            const url = new URL(link.href);
            expect(['http:', 'https:']).toContain(url.protocol);
        }
    });

    it('has unique ids across links and socials', () => {
        const linkIds = mockData.links.map((l) => l.id);
        expect(new Set(linkIds).size).toBe(linkIds.length);

        const socials = mockData.profile.socials ?? [];
        const socialIds = socials.map((s) => s.id);
        expect(new Set(socialIds).size).toBe(socialIds.length);
    });

    it('has sample socials with valid hrefs in sequential order', () => {
        const socials = mockData.profile.socials ?? [];
        expect(socials.length).toBeGreaterThan(0);
        socials.forEach((social, index) => {
            expect(social.order).toBe(index);
            expect(social.visible).toBe(true);
            // mailto: is a valid href for the email platform
            const url = new URL(social.href);
            expect(['http:', 'https:', 'mailto:']).toContain(url.protocol);
        });
    });

    it('defaults every profile section to visible', () => {
        expect(mockData.profile.sectionVisibility).toEqual({
            profile: true,
            socials: true,
            links: true,
        });
    });
});
