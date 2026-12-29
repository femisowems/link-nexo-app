
import NextAuth from "next-auth";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/db";
import Credentials from "next-auth/providers/credentials";
import { users } from "@/db/schema"; // Import accounts too if needed later
import { eq } from "drizzle-orm";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { RATE_LIMITS, checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { ensureDemoUser } from "@/lib/demo-server";
import { isDemoEmail, isDemoPassword } from "@/lib/demo-account";

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: DrizzleAdapter(db),
    session: { strategy: "jwt" }, // Use JWT for credentials provider
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            authorize: async (credentials, request) => {
                const parsed = z.object({ email: z.string().email(), password: z.string().min(6) }).safeParse(credentials);
                if (!parsed.success) return null;

                const { email, password } = parsed.data;

                // Blunt credential stuffing: 10 attempts / 15 min per
                // IP + email. Returning null keeps the generic
                // "invalid email or password" error, so this reveals
                // nothing about whether the account exists.
                const limit = checkRateLimit(
                    `login:${getClientIp(request.headers)}:${email.toLowerCase()}`,
                    RATE_LIMITS.login
                );
                if (!limit.allowed) return null;

                // Private admin demo: credentials live only in server
                // env vars and are never shown publicly. A correct
                // demo password signs in and resets the sample
                // profile; a wrong one fails like any other login and
                // resets nothing.
                if (isDemoEmail(email)) {
                    if (!isDemoPassword(password)) return null;
                    try {
                        return await ensureDemoUser();
                    } catch {
                        return null;
                    }
                }

                const user = await db.query.users.findFirst({ where: eq(users.email, email) });

                if (!user) {
                    // No account found — reject login.
                    // Accounts must be created via the /signup page.
                    return null;
                }

                if (!user.password) return null; // OAuth user trying to use password?

                const passwordsMatch = await bcrypt.compare(password, user.password);
                if (passwordsMatch) return user;

                return null;
            },
        }),
        // One-click admin demo: signs into the shared, sample-labelled
        // demo account. No credentials are shown publicly — the demo
        // email/password live only in server env vars (the password
        // still works in the normal login form for the owner).
        // Rate-limited like login; each sign-in resets only the demo
        // account's rows to sample state. See src/lib/demo.ts /
        // demo-server.ts / demo-account.ts.
        Credentials({
            id: "demo",
            name: "Demo",
            credentials: {},
            authorize: async (_credentials, request) => {
                const limit = checkRateLimit(
                    `demo-login:${getClientIp(request.headers)}`,
                    RATE_LIMITS.login
                );
                if (!limit.allowed) return null;
                try {
                    return await ensureDemoUser();
                } catch {
                    return null;
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = (token.id as string) || (token.sub as string);
            }
            return session;
        },
    },
    // Extended User type to include password hash if we store it (schema needs it)
    // wait, schema `users` table doesn't have password field in the default Auth.js schema I copied!
    // I need to add password to the schema or use a separate credentials table.
    // For simplicity, let's add `password` to the `users` table definition in schema.ts FIRST.

    // STOP: I need to update schema.ts first to include password.
});
