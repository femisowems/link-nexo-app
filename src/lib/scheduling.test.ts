import { describe, it, expect } from 'vitest';
import {
    isWithinScheduleWindow,
    isLinkVisibleOnPublicPage,
    getScheduleStatus,
} from './scheduling';

const now = new Date('2026-06-15T12:00:00Z');
const past = new Date('2026-06-01T12:00:00Z');
const future = new Date('2026-07-01T12:00:00Z');

describe('scheduling', () => {
    describe('isWithinScheduleWindow()', () => {
        it('is true when the link has no schedule bounds', () => {
            expect(isWithinScheduleWindow({}, now)).toBe(true);
            expect(isWithinScheduleWindow({ startDate: null, endDate: null }, now)).toBe(true);
        });

        it('is false before the start date and true after it', () => {
            expect(isWithinScheduleWindow({ startDate: future }, now)).toBe(false);
            expect(isWithinScheduleWindow({ startDate: past }, now)).toBe(true);
        });

        it('is false after the end date and true before it', () => {
            expect(isWithinScheduleWindow({ endDate: past }, now)).toBe(false);
            expect(isWithinScheduleWindow({ endDate: future }, now)).toBe(true);
        });

        it('treats both bounds as inclusive', () => {
            expect(isWithinScheduleWindow({ startDate: now }, now)).toBe(true);
            expect(isWithinScheduleWindow({ endDate: now }, now)).toBe(true);
            expect(isWithinScheduleWindow({ startDate: now, endDate: now }, now)).toBe(true);
        });

        it('accepts ISO strings as well as Date objects', () => {
            expect(isWithinScheduleWindow({ startDate: future.toISOString() }, now)).toBe(false);
            expect(isWithinScheduleWindow({ endDate: future.toISOString() }, now)).toBe(true);
        });

        it('treats an unparseable date as no bound (previous inline behaviour)', () => {
            expect(isWithinScheduleWindow({ startDate: 'not-a-date' }, now)).toBe(true);
            expect(isWithinScheduleWindow({ endDate: 'not-a-date' }, now)).toBe(true);
        });
    });

    describe('isLinkVisibleOnPublicPage()', () => {
        it('hides links toggled invisible even inside their window', () => {
            expect(isLinkVisibleOnPublicPage({ visible: false }, now)).toBe(false);
            expect(isLinkVisibleOnPublicPage({ visible: false, startDate: past, endDate: future }, now)).toBe(false);
            expect(isLinkVisibleOnPublicPage({ visible: null }, now)).toBe(false);
            expect(isLinkVisibleOnPublicPage({}, now)).toBe(false);
        });

        it('shows visible links only inside their window', () => {
            expect(isLinkVisibleOnPublicPage({ visible: true }, now)).toBe(true);
            expect(isLinkVisibleOnPublicPage({ visible: true, startDate: future }, now)).toBe(false);
            expect(isLinkVisibleOnPublicPage({ visible: true, endDate: past }, now)).toBe(false);
            expect(isLinkVisibleOnPublicPage({ visible: true, startDate: past, endDate: future }, now)).toBe(true);
        });
    });

    describe('getScheduleStatus()', () => {
        it('reports scheduled, expired, and live', () => {
            expect(getScheduleStatus({ startDate: future }, now)).toBe('scheduled');
            expect(getScheduleStatus({ endDate: past }, now)).toBe('expired');
            expect(getScheduleStatus({ startDate: past, endDate: future }, now)).toBe('live');
            expect(getScheduleStatus({}, now)).toBe('live');
        });
    });
});
