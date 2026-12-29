/**
 * Pure link-scheduling logic, extracted from the public profile page
 * (`src/app/[handle]/page.tsx`) so the visibility window can be unit
 * tested without a database. Behaviour is unchanged from the inline
 * filter it replaced:
 *
 * - a link with `visible` falsy is never shown publicly;
 * - a link whose start date is still in the future is hidden;
 * - a link whose end date has passed is hidden;
 * - both bounds are inclusive: a link starting or ending exactly at
 *   `now` is shown.
 *
 * Dates may be `Date` objects (as stored) or strings (as serialised to
 * the client). An unparseable date compares false against `now` in both
 * directions, so it behaves like having no bound — matching the previous
 * inline behaviour.
 */

export interface SchedulableLink {
    visible?: boolean | null;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
}

export type ScheduleStatus = "scheduled" | "expired" | "live";

/** True when `now` falls inside the link's start/end window (inclusive). */
export function isWithinScheduleWindow(
    link: Pick<SchedulableLink, "startDate" | "endDate">,
    now: Date
): boolean {
    if (link.startDate && new Date(link.startDate) > now) return false;
    if (link.endDate && new Date(link.endDate) < now) return false;
    return true;
}

/** True when the link should appear on the public profile page at `now`. */
export function isLinkVisibleOnPublicPage(link: SchedulableLink, now: Date): boolean {
    if (!link.visible) return false;
    return isWithinScheduleWindow(link, now);
}

/**
 * Display status for a link's schedule, mirroring the badge logic in
 * `LinkCard`: not yet started → "scheduled", window passed → "expired",
 * otherwise "live" (including links with no schedule at all).
 */
export function getScheduleStatus(
    link: Pick<SchedulableLink, "startDate" | "endDate">,
    now: Date
): ScheduleStatus {
    if (link.startDate && new Date(link.startDate) > now) return "scheduled";
    if (link.endDate && new Date(link.endDate) < now) return "expired";
    return "live";
}
