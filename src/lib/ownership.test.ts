import { describe, it, expect } from 'vitest';
import { ownsProfile, ownsProfileResource } from './ownership';

describe('ownership', () => {
    describe('ownsProfile()', () => {
        it('is true only when the profile belongs to the user', () => {
            expect(ownsProfile('user-1', { userId: 'user-1' })).toBe(true);
            expect(ownsProfile('user-1', { userId: 'user-2' })).toBe(false);
        });

        it('is false for a missing profile or missing user', () => {
            expect(ownsProfile('user-1', null)).toBe(false);
            expect(ownsProfile('user-1', undefined)).toBe(false);
            expect(ownsProfile(null, { userId: 'user-1' })).toBe(false);
            expect(ownsProfile(undefined, { userId: 'user-1' })).toBe(false);
            expect(ownsProfile('', { userId: '' })).toBe(false);
        });
    });

    describe('ownsProfileResource()', () => {
        it('is true only when the resource profile belongs to the user', () => {
            expect(ownsProfileResource('user-1', { profile: { userId: 'user-1' } })).toBe(true);
            expect(ownsProfileResource('user-1', { profile: { userId: 'user-2' } })).toBe(false);
        });

        it('is false for a missing resource or missing user', () => {
            expect(ownsProfileResource('user-1', null)).toBe(false);
            expect(ownsProfileResource('user-1', undefined)).toBe(false);
            expect(ownsProfileResource(null, { profile: { userId: 'user-1' } })).toBe(false);
            expect(ownsProfileResource(undefined, { profile: { userId: 'user-1' } })).toBe(false);
        });
    });
});
