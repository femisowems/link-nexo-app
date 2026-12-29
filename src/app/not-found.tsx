import type { Metadata } from "next";
import Link from "next/link";
import { Link2 } from "lucide-react";

export const metadata: Metadata = {
    title: "Page Not Found | Link-Nexo",
    description: "This page could not be found on Link-Nexo.",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center bg-slate-50 px-4 py-24 text-center dark:bg-slate-950">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
                <Link2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-300">
                404
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                This page isn&apos;t here
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                The link may be mistyped, or the profile may have moved.
                Check the address and try again.
            </p>
            <Link
                href="/"
                className="mt-8 inline-flex h-11 items-center rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
            >
                Back to Link-Nexo
            </Link>
        </div>
    );
}
