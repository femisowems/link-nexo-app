/**
 * Pure ownership predicates mirroring the checks the server actions in
 * `src/app/actions.ts` perform inline after loading a row, e.g.:
 *
 *     if (!link || link.profile.userId !== session.user.id) {
 *         throw new Error("Unauthorized");
 *     }
 *
 * The actions are database-bound, so the decision itself is extracted
 * here where it can be unit tested deterministically.
 */

/** True when `profile` exists and belongs to `userId`. */
export function ownsProfile<T extends { userId: string }>(
    userId: string | null | undefined,
    profile: T | null | undefined
): profile is T {
    if (!userId || !profile) return false;
    return profile.userId === userId;
}

/**
 * True when a profile-owned resource (a link, a social, …) exists and
 * its parent profile belongs to `userId`.
 */
export function ownsProfileResource<T extends { profile: { userId: string } }>(
    userId: string | null | undefined,
    resource: T | null | undefined
): resource is T {
    if (!userId || !resource) return false;
    return resource.profile.userId === userId;
}
