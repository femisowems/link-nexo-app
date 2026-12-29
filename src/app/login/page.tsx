"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, Link2 } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isDemoLoading, setIsDemoLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();
    const searchParams = useSearchParams();
    const { showToast } = useToast();

    useEffect(() => {
        if (searchParams.get("registered") === "true") {
            showToast("Account created! Please log in.");
        }
        if (searchParams.get("reset") === "true") {
            showToast("Password updated! Please log in with your new password.");
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError("Invalid email or password. Please try again.");
            } else {
                router.push("/admin");
                router.refresh();
            }
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDemoLogin = async () => {
        setIsDemoLoading(true);
        setError("");
        try {
            const result = await signIn("demo", { redirect: false });
            if (result?.error) {
                setError("The demo is busy right now. Please try again in a moment.");
            } else {
                router.push("/admin");
                router.refresh();
            }
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsDemoLoading(false);
        }
    };

    return (
        <div className="auth-root">
            <div className="auth-bg" aria-hidden="true" />
            <div className="relative z-[1] flex w-full max-w-[920px] flex-col items-stretch justify-center gap-5 lg:flex-row lg:items-center">
            <div className="auth-card mx-auto lg:mx-0">
                {/* Brand */}
                <Link href="/" className="auth-brand">
                    <div className="auth-logo">
                        <Link2 size={22} strokeWidth={2.5} />
                    </div>
                    <span className="auth-logo-name">Link-Nexo</span>
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-violet-700">Beta</span>
                </Link>

                <div className="auth-header">
                    <h1 className="auth-title">Log in to Link-Nexo</h1>
                    <p className="auth-subtitle">Log in to manage your profiles and links</p>
                </div>

                {/* Inline error */}
                <div aria-live="polite" aria-atomic="true">
                    {error && <div className="auth-alert">{error}</div>}
                </div>

                <form onSubmit={handleLogin} className="auth-form" noValidate>
                    {/* Email */}
                    <div className="auth-field">
                        <label htmlFor="email" className="auth-label">Email</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`auth-input${error ? " auth-input-error" : ""}`}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="auth-field">
                        <div className="auth-label-row">
                            <label htmlFor="password" className="auth-label">Password</label>
                            <Link href="/forgot-password" className="auth-link text-xs">Forgot password?</Link>
                        </div>
                        <div className="auth-input-wrap">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                className={`auth-input${error ? " auth-input-error" : ""}`}
                                required
                            />
                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="auth-eye-btn"
                                onClick={() => setShowPassword((v) => !v)}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" disabled={isLoading} className="auth-submit-btn">
                        {isLoading && <Loader2 className="auth-spinner" />}
                        Log in
                    </button>
                </form>

                <p className="auth-footer-text">
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="auth-link">Create an account</Link>
                </p>
            </div>

            {/* Admin demo panel */}
            <aside
                aria-label="Admin demo"
                className="mx-auto w-full max-w-[420px] rounded-[26px] bg-[#3d2113] px-7 py-8 text-white shadow-[0_18px_40px_rgba(61,33,19,.25)] lg:mx-0 lg:max-w-[400px]"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(242,184,128,.16) 1.2px, transparent 1.3px)",
                    backgroundSize: "18px 18px",
                }}
            >
                <span className="inline-block rounded-full border border-[#e0a468] bg-[#fbe3c8] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#5c2c0e]">
                    Sample data
                </span>
                <h2
                    className="mt-4 text-[1.7rem] leading-[1.12] font-medium tracking-[-.02em]"
                    style={{ fontFamily: "Georgia, 'Iowan Old Style', serif" }}
                >
                    Try the admin demo
                </h2>
                <p className="mt-3 text-[.95rem] leading-relaxed text-[#efd3b8]">
                    One click into a sample account — add, reorder, hide and
                    schedule links, try the themes, and see the preview update.
                    Everything resets to the sample profile on the next demo
                    sign-in, so explore freely.
                </p>
                <button
                    type="button"
                    onClick={handleDemoLogin}
                    disabled={isDemoLoading}
                    className="mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f2b880] px-6 py-3 font-bold text-[#3d1c08] transition-colors hover:bg-[#f7c491] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b880] disabled:opacity-70"
                >
                    {isDemoLoading && <Loader2 className="auth-spinner" />}
                    Open the admin demo
                </button>
                <p className="mt-4 text-center text-[.9rem] text-[#efd3b8]">
                    Or see it as a visitor:{" "}
                    <Link
                        href="/sample-demo"
                        className="font-bold text-[#f2b880] underline decoration-[#f2b880]/50 underline-offset-4 hover:decoration-[#f2b880]"
                    >
                        the sample profile
                    </Link>
                </p>
                <p className="mt-5 border-t border-white/15 pt-4 text-[.82rem] leading-relaxed text-[#d9ab7f]">
                    Shared demo account with sample data only — no account
                    needed, and account settings stay locked.
                </p>
            </aside>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense>
            <LoginForm />
        </Suspense>
    );
}
