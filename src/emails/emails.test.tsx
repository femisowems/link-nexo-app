import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { VerificationEmail } from './VerificationEmail';
import { PasswordResetEmail } from './PasswordResetEmail';

// Render smoke tests only — no email is sent and no network is touched.
describe('email templates', () => {
    it('renders the verification email with its link and expiry', () => {
        const url = 'https://example.com/verify-email?token=test-token';
        const html = renderToStaticMarkup(<VerificationEmail verifyUrl={url} />);
        expect(html).toContain('Verify your email');
        expect(html).toContain(url);
        expect(html).toContain('24 hours');
    });

    it('renders the password reset email with its link and expiry', () => {
        const url = 'https://example.com/reset-password?token=test-token';
        const html = renderToStaticMarkup(<PasswordResetEmail resetUrl={url} />);
        expect(html).toContain('Reset your password');
        expect(html).toContain(url);
        expect(html).toContain('1 hour');
    });
});
