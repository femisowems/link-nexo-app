"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* Approved homepage redesign (deep green + lime editorial), built from the
   link-nexo-mockups Space, Landing → Proposed. Sample content is labelled;
   only real, working features are described. */

const GH = "https://github.com/femisowems/link-nexo-app";
const SERIF = "Georgia, 'Iowan Old Style', 'Times New Roman', serif";
const DOTS =
  "radial-gradient(rgba(242,184,128,.16) 1.2px, transparent 1.3px)";

const btn =
  "inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-[.95rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ln-accent)";
const btnDark = `${btn} bg-(--ln-deep) text-white hover:bg-(--ln-mid)`;
const btnLime = `${btn} bg-(--ln-lime) text-(--ln-lime-ink) hover:bg-[#d4f78a]`;
const btnGhost = `${btn} border-[1.5px] border-(--ln-deep) bg-[#fffaf1] text-(--ln-deep) hover:bg-(--ln-pale)`;
const btnOutlineLight = `${btn} border-[1.5px] border-white/55 text-white hover:bg-white/10 focus-visible:outline-(--ln-lime)`;
const kicker =
  "text-[.74rem] font-extrabold uppercase tracking-[.09em] text-(--ln-accent)";
const kickerLime =
  "text-[.74rem] font-extrabold uppercase tracking-[.09em] text-(--ln-lime)";
const h2 = "text-[1.85rem] leading-[1.12] font-medium tracking-[-.02em] text-(--ln-deep) sm:text-[2.1rem]";
const body = "text-[1.02rem] leading-relaxed text-(--ln-body)";

function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="relative block h-[22px] w-[22px] rounded-[7px] bg-(--ln-deep)">
        <span className="absolute inset-[6px] rounded-full bg-(--ln-lime)" />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-(--ln-deep)">Link-Nexo</span>
      <span className="rounded-full border border-[#e0a468] bg-[#fbe3c8] px-2 py-0.5 text-[.68rem] font-extrabold uppercase tracking-wide text-(--ln-lime-ink-2)">
        Beta
      </span>
    </span>
  );
}

type Dot = { name: string; hex: string };

function ThemeDots({
  dots,
  accent,
  setAccent,
  label,
  align = "center",
}: {
  dots: Dot[];
  accent: string;
  setAccent: (hex: string) => void;
  label: string;
  align?: "center" | "start";
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex gap-3 ${align === "center" ? "justify-center" : "justify-start"}`}
    >
      {dots.map((d) => {
        const pressed = accent === d.hex;
        return (
          <button
            key={d.hex}
            type="button"
            aria-label={`${d.name} theme`}
            aria-pressed={pressed}
            onClick={() => setAccent(d.hex)}
            className="h-[34px] w-[34px] shrink-0 cursor-pointer rounded-full border-2 border-white/85 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ln-lime)"
            style={{
              backgroundColor: d.hex,
              boxShadow: pressed
                ? "0 0 0 2px #3d2113, 0 0 0 4px #f2b880"
                : undefined,
            }}
          />
        );
      })}
    </div>
  );
}

function SamplePhone({
  initial,
  name,
  handleLine,
  chips,
  links,
  accent,
  footnote,
}: {
  initial: string;
  name: string;
  handleLine: string;
  chips: string[];
  links: string[];
  accent: string;
  footnote: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[305px] rounded-[30px] bg-[#fffaf1] px-5 pt-6 pb-5 text-center shadow-[0_24px_50px_rgba(0,0,0,.32)]">
      <div
        aria-hidden="true"
        className="mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-full text-[1.7rem] text-white transition-colors duration-300 motion-reduce:transition-none"
        style={{ backgroundColor: accent, fontFamily: SERIF }}
      >
        {initial}
      </div>
      <p className="mt-3 text-[1.3rem] text-(--ln-ink)" style={{ fontFamily: SERIF }}>
        {name}
      </p>
      <p className="mt-1 text-[.88rem] text-(--ln-faint)">{handleLine}</p>
      <div aria-hidden="true" className="mt-3 flex justify-center gap-2">
        {chips.map((c) => (
          <span
            key={c}
            className="rounded-full border border-[#dbe6de] px-2.5 py-1 text-[.7rem] font-extrabold text-(--ln-body)"
          >
            {c}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="mt-4 space-y-2.5">
        {links.map((l, i) => (
          <div
            key={l}
            className="rounded-full border-[1.5px] px-3.5 py-3 text-[.92rem] font-bold transition-colors duration-300 motion-reduce:transition-none"
            style={
              i === 0
                ? { backgroundColor: accent, borderColor: accent, color: "#fff" }
                : { borderColor: "#10201b", color: "#10201b" }
            }
          >
            {l}
          </div>
        ))}
      </div>
      <p className="mt-4 text-[.78rem] text-[#8a9a91]">{footnote}</p>
    </div>
  );
}

const PHONE1_DOTS: Dot[] = [
  { name: "Forest", hex: "#2e7d54" },
  { name: "Blue", hex: "#1d4ed8" },
  { name: "Ember", hex: "#c2410c" },
  { name: "Ink", hex: "#111827" },
];
const PHONE2_DOTS: Dot[] = [
  { name: "Violet", hex: "#7c3aed" },
  { name: "Teal", hex: "#0f766e" },
  { name: "Rose", hex: "#be123c" },
  { name: "Amber", hex: "#b45309" },
];

export default function Home() {
  const router = useRouter();
  const [handle, setHandle] = useState("yourname");
  const [accent1, setAccent1] = useState("#a63d1f");
  const [accent2, setAccent2] = useState("#7c3aed");

  const claim = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = handle.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
    router.push(clean ? `/signup?handle=${encodeURIComponent(clean)}` : "/signup");
  };

  return (
    <div
      className="min-h-screen bg-[#fbf2e4] font-sans text-(--ln-ink)"
      style={
        {
          "--ln-deep": "#3d2113",
          "--ln-darkest": "#2a150b",
          "--ln-mid": "#55301b",
          "--ln-accent": "#a63d1f",
          "--ln-lime": "#f2b880",
          "--ln-lime-ink": "#3d1c08",
          "--ln-lime-ink-2": "#5c2c0e",
          "--ln-pale": "#f7e8d2",
          "--ln-pale-2": "#f3dfc4",
          "--ln-ink": "#2e1b10",
          "--ln-body": "#5f4130",
          "--ln-muted": "#6b4a36",
          "--ln-faint": "#77563f",
          "--ln-hairline": "#ecd9c2",
          "--ln-on-dark": "#efd3b8",
          "--ln-on-dark-2": "#e3bd97",
          "--ln-on-dark-3": "#d9ab7f",
        } as React.CSSProperties
      }
    >
      <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        {/* S1 Nav */}
        <nav
          aria-label="Homepage navigation"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-(--ln-hairline) py-4"
        >
          <Link href="/" aria-label="Link-Nexo home" className="rounded-full focus-visible:outline-2 focus-visible:outline-(--ln-accent)">
            <Logo />
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link href="#features" className="hidden text-[.9rem] font-semibold text-(--ln-body) hover:text-(--ln-deep) sm:block">Features</Link>
            <Link href="#themes" className="hidden text-[.9rem] font-semibold text-(--ln-body) hover:text-(--ln-deep) sm:block">Themes</Link>
            <Link href="/login" className="text-[.9rem] font-semibold text-(--ln-body) hover:text-(--ln-deep)">Log in</Link>
            <Link href="/signup" className={`${btnLime} min-h-[40px] px-5`}>Sign up</Link>
          </div>
        </nav>

        {/* S2 Hero */}
        <section className="pt-10 pb-8 sm:pt-14">
          <p className="inline-block rounded-full border border-(--ln-on-dark-2) bg-(--ln-pale) px-3.5 py-1.5 text-[.78rem] font-bold uppercase tracking-[.06em] text-[#8f3418]">
            One address for everything you share
          </p>
          <h1
            className="mt-5 max-w-[13em] text-[clamp(2.35rem,8vw,3.9rem)] leading-[1.02] font-medium tracking-[-.02em] text-(--ln-deep)"
            style={{ fontFamily: SERIF }}
          >
            Every link that matters,{" "}
            <em className="text-(--ln-accent)">on one calm page.</em>
          </h1>
          <p className={`mt-5 max-w-[34em] ${body}`}>
            Claim a handle, add your links, and share a single page that sits
            happily in a social bio, on a QR code, or under your email
            signature. No clutter, no maze of settings — just the pieces a
            link page needs.
          </p>
          <form
            onSubmit={claim}
            className="mt-7 flex max-w-[520px] flex-wrap items-stretch overflow-hidden rounded-full border-[1.5px] border-(--ln-deep) bg-[#fffaf1] max-[460px]:rounded-[26px]"
          >
            <span aria-hidden="true" className="flex items-center pl-5 text-[.86rem] whitespace-nowrap text-(--ln-faint) max-[460px]:w-full max-[460px]:pt-3">
              link-nexo-app.vercel.app/
            </span>
            <label htmlFor="claim-handle" className="sr-only">Choose your handle</label>
            <input
              id="claim-handle"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 py-3.5 pl-1 text-[.95rem] font-[650] text-(--ln-ink) outline-none max-[460px]:pl-5"
            />
            <button
              type="submit"
              className="cursor-pointer bg-(--ln-deep) px-6 text-[.95rem] font-bold whitespace-nowrap text-white transition-colors hover:bg-(--ln-mid) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--ln-lime) max-[460px]:m-2 max-[460px]:ml-auto max-[460px]:rounded-full max-[460px]:py-2.5"
            >
              Claim your link
            </button>
          </form>
          <p className="mt-3 text-[.84rem] text-(--ln-faint)">
            Beta, by StarterDev. Everything described on this page works today.
          </p>
        </section>

        {/* S3 Stage + phone 1 */}
        <section
          aria-label="Sample profile preview"
          className="rounded-[26px] bg-(--ln-deep) px-4 py-8 sm:px-8 sm:py-12"
          style={{ backgroundImage: DOTS, backgroundSize: "18px 18px" }}
        >
          <SamplePhone
            initial="S"
            name="Sarah Lee"
            handleLine="@sarahlee · Sample profile — photographer"
            chips={["IG", "X", "YT", "GH"]}
            links={["Sample: My portfolio", "Sample: Latest video", "Sample: Book a shoot"]}
            accent={accent1}
            footnote="Sample profile, shown with the live preview"
          />
          <p className="mt-6 text-center text-[.82rem] text-(--ln-on-dark)">Try a theme:</p>
          <div className="mt-3">
            <ThemeDots dots={PHONE1_DOTS} accent={accent1} setAccent={setAccent1} label="Try a sample theme colour" />
          </div>
        </section>

        {/* S4 Feature strip */}
        <section aria-label="Real features" className="py-10 text-center">
          <p className="font-[750] text-(--ln-deep)">Working today, on every profile</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {["Drag to reorder", "Schedule links", "Socials up top", "Themes & appearance", "QR share", "Preview as you edit", "JSON export"].map((f) => (
              <li key={f} className="rounded-full bg-(--ln-pale-2) px-3 py-[7px] text-[.83rem] font-bold text-(--ln-deep)">{f}</li>
            ))}
          </ul>
        </section>

        {/* S5 Feature cards */}
        <section id="features" className="scroll-mt-6 py-8">
          <div className="text-center">
            <h2 className={h2} style={{ fontFamily: SERIF }}>
              All your essential links,
              <br />
              <em className="text-(--ln-accent)">accessible in one simple page.</em>
            </h2>
            <p className={`mx-auto mt-4 max-w-[36em] ${body}`}>
              Three things a link page has to get right — how it looks, how it
              edits, and who controls it.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Themes you can actually tune",
                text: "Accent colour, fonts and link styles, adjusted in Settings with a preview beside every change.",
                art: (
                  <div aria-hidden="true" className="flex items-center justify-center gap-3">
                    <span className="h-[34px] w-[34px] rounded-full bg-(--ln-lime)" />
                    <span className="h-[34px] w-[34px] rounded-full bg-[#eda27a]" />
                    <span className="h-[34px] w-[34px] rounded-full bg-white" />
                  </div>
                ),
              },
              {
                title: "Preview as you edit",
                text: "Inline editing with a live preview, so the page you see while building is the page visitors get.",
                art: (
                  <div aria-hidden="true" className="w-full max-w-[190px] space-y-2">
                    <div className="h-3.5 w-[72%] rounded-full bg-(--ln-lime)" />
                    <div className="h-3.5 w-full rounded-full bg-white" />
                    <div className="h-3.5 w-[56%] rounded-full bg-white/65" />
                  </div>
                ),
              },
              {
                title: "Open source, and yours",
                text: "MIT-licensed code on GitHub, and a JSON export of your profile whenever you want a copy.",
                art: (
                  <span aria-hidden="true" className="font-mono text-[2rem] text-(--ln-lime)">&lt;/&gt;</span>
                ),
              },
            ].map((c) => (
              <article key={c.title} className="rounded-[22px] bg-(--ln-deep) p-4 pb-6">
                <div className="flex h-[104px] items-center justify-center rounded-2xl bg-(--ln-mid) px-6">{c.art}</div>
                <h3 className="mt-5 px-2 text-[1.05rem] font-bold text-white">{c.title}</h3>
                <p className="mt-2 px-2 text-[.92rem] leading-relaxed text-(--ln-on-dark-2)">{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* S6 Showcase */}
        <section className="my-8 rounded-[26px] bg-(--ln-pale-2) px-4 py-10 text-center sm:px-8">
          <p className={kicker}>Sample profile</p>
          <h2 className={`mt-3 ${h2}`} style={{ fontFamily: SERIF }}>
            “One page for my portfolio,
            <br />
            videos and bookings.”
          </h2>
          <p className={`mx-auto mt-4 max-w-[34em] ${body}`}>
            That is the whole idea — shown here with a sample profile, exactly
            as a visitor would see it.
          </p>
          <div aria-hidden="true" className="mx-auto mt-8 max-w-[360px] overflow-hidden rounded-[20px] bg-[#fffaf1] text-left shadow-[0_18px_40px_rgba(7,51,42,.14)]">
            <div className="flex items-center gap-3 bg-(--ln-hairline) px-4 py-2.5">
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#9dbfab]" />
                ))}
              </span>
              <span className="min-w-0 flex-1 truncate rounded-full bg-[#fffaf1] px-3 py-1 text-[.78rem] text-(--ln-muted)">
                link-nexo-app.vercel.app/elenabrooks
              </span>
            </div>
            <div className="px-5 py-6 text-center">
              <div className="mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-full bg-(--ln-accent) text-[1.3rem] text-white" style={{ fontFamily: SERIF }}>E</div>
              <p className="mt-2.5 text-[1.15rem] text-(--ln-ink)" style={{ fontFamily: SERIF }}>Elena Brooks</p>
              <p className="mt-0.5 text-[.84rem] text-(--ln-faint)">@elenabrooks · Sample profile — photographer</p>
              <div className="mt-3 flex justify-center gap-2">
                {["IG", "X", "YT", "GH"].map((c) => (
                  <span key={c} className="rounded-full border border-[#dbe6de] px-2.5 py-1 text-[.7rem] font-extrabold text-(--ln-body)">{c}</span>
                ))}
              </div>
              <div className="mt-4 space-y-2.5">
                {["Sample: My portfolio", "Sample: Latest video", "Sample: Book a shoot"].map((l, i) => (
                  <div
                    key={l}
                    className="rounded-full border-[1.5px] px-3.5 py-2.5 text-[.9rem] font-bold"
                    style={i === 0 ? { backgroundColor: "var(--ln-accent)", borderColor: "var(--ln-accent)", color: "#fff" } : { borderColor: "#10201b", color: "#10201b" }}
                  >
                    {l}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-5 text-[.9rem] text-(--ln-muted)">
            <strong className="text-(--ln-ink)">Elena Brooks</strong> · Sample profile, not a real person
          </p>
        </section>

        {/* S7 Editing split */}
        <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12">
          <div aria-hidden="true" className="rounded-[22px] bg-(--ln-mid) p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="font-extrabold text-white">Your links</p>
              <span className="rounded-full bg-(--ln-lime)/20 px-2.5 py-1 text-[.68rem] font-extrabold tracking-wide text-(--ln-lime)">SAMPLE</span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                { t: "Sample: My portfolio", s: "example.com/portfolio", pill: "Live", pillCls: "bg-[#e9f7d8] text-(--ln-lime-ink-2)", dim: false },
                { t: "Sample: Latest video", s: "Shows Jan 5 – Jan 12", pill: "Scheduled", pillCls: "bg-[#fdf0d5] text-[#7a5200]", dim: false },
                { t: "Sample: Old workshop", s: "Not shown publicly", pill: "Hidden", pillCls: "bg-[#eef2f0] text-(--ln-muted)", dim: true },
              ].map((r) => (
                <div key={r.t} className={`flex items-center gap-3 rounded-[14px] bg-[#fffaf1] px-4 py-3 ${r.dim ? "opacity-[.62]" : ""}`}>
                  <span className="text-[#94a89c]">⠿</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[.92rem] font-bold text-(--ln-ink)">{r.t}</span>
                    <span className="block truncate text-[.8rem] text-(--ln-faint)">{r.s}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[.72rem] font-extrabold ${r.pillCls}`}>{r.pill}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[.84rem] text-(--ln-on-dark-2)">Drag to reorder · changes save as you edit</p>
          </div>
          <div>
            <p className={kicker}>Editing</p>
            <h2 className={`mt-3 ${h2}`} style={{ fontFamily: SERIF }}>
              See every change before anyone else does.
            </h2>
            <p className={`mt-4 ${body}`}>
              Add, edit, hide and drag links into order while the preview
              updates beside you. Schedule a link to appear and disappear on
              its own — a launch, an event, a seasonal page — and keep drafts
              hidden until they are ready.
            </p>
            <Link href="/signup" className={`${btnDark} mt-6`}>See how editing works</Link>
          </div>
        </section>

        {/* S8 Themes dark split */}
        <section
          id="themes"
          className="my-4 grid scroll-mt-6 items-center gap-8 rounded-[26px] bg-(--ln-deep) px-5 py-10 sm:px-8 md:grid-cols-2 md:gap-12"
          style={{ backgroundImage: DOTS, backgroundSize: "18px 18px" }}
        >
          <div>
            <p className={kickerLime}>Themes</p>
            <h2 className="mt-3 text-[1.85rem] leading-[1.12] font-medium tracking-[-.02em] text-white sm:text-[2.1rem]" style={{ fontFamily: SERIF }}>
              Your colours, your type, your page.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-(--ln-on-dark)">
              Pick an accent, a font and a link style that match the rest of
              your work. Try the dots — this sample profile recolours the same
              way a real one does in Settings.
            </p>
            <div className="mt-6">
              <ThemeDots dots={PHONE2_DOTS} accent={accent2} setAccent={setAccent2} label="Try a sample theme colour on the second preview" align="start" />
            </div>
          </div>
          <SamplePhone
            initial="J"
            name="Jordan Kim"
            handleLine="@jordankim · Sample profile — designer"
            chips={["IG", "DR", "GH"]}
            links={["Sample: Design work", "Sample: Case studies"]}
            accent={accent2}
            footnote="Sample profile"
          />
        </section>

        {/* S9 Sharing split */}
        <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12">
          <div aria-hidden="true" className="rounded-[22px] bg-(--ln-pale-2) px-5 py-8 text-center">
            <div className="relative mx-auto h-[190px] w-[190px] rounded-full border-[1.5px] border-dashed border-[#9dbfab]">
              <span className="absolute top-1/2 left-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-(--ln-accent) text-[1.2rem] text-white" style={{ fontFamily: SERIF }}>S</span>
              {[
                { c: "IG", pos: "top-2 left-2" },
                { c: "X", pos: "top-2 right-2" },
                { c: "YT", pos: "right-2 bottom-2" },
                { c: "GH", pos: "bottom-2 left-2" },
              ].map((o) => (
                <span key={o.c} className={`absolute ${o.pos} flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#fffaf1] text-[.72rem] font-extrabold text-(--ln-body) shadow-md`}>
                  {o.c}
                </span>
              ))}
            </div>
            <div className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-2xl bg-[#fffaf1] px-4 py-3 text-left shadow-sm">
              <span
                className="block h-16 w-16 shrink-0 rounded-lg border-2 border-(--ln-deep)"
                style={{ background: "repeating-conic-gradient(#07332a 0% 25%, #ffffff 0% 50%) 0 0 / 16px 16px" }}
              />
              <span className="text-[.84rem] leading-snug text-(--ln-muted)">
                QR for every profile
                <br />
                sample pattern
              </span>
            </div>
          </div>
          <div>
            <p className={kicker}>Sharing</p>
            <h2 className={`mt-3 ${h2}`} style={{ fontFamily: SERIF }}>
              Links, socials and a QR code, together.
            </h2>
            <p className={`mt-4 ${body}`}>
              Your social profiles sit in one row at the top of the page, your
              links below them, and every profile gets a QR code for print,
              slides and in-person sharing. Copy the address, or show the code
              — both land on the same page.
            </p>
            <Link href="/sarah.dev" className={`${btnGhost} mt-6`}>See a sample profile</Link>
          </div>
        </section>

        {/* S10 Open-source dark split */}
        <section
          className="my-4 grid items-center gap-8 rounded-[26px] bg-(--ln-deep) px-5 py-10 sm:px-8 md:grid-cols-2 md:gap-12"
          style={{ backgroundImage: DOTS, backgroundSize: "18px 18px" }}
        >
          <div>
            <p className={kickerLime}>Open source</p>
            <h2 className="mt-3 text-[1.85rem] leading-[1.12] font-medium tracking-[-.02em] text-white sm:text-[2.1rem]" style={{ fontFamily: SERIF }}>
              Built in the open. MIT licensed.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-(--ln-on-dark)">
              Link-Nexo is developed in public on GitHub — read the code,
              follow the roadmap in the open, or run your own copy. The
              community files sit right beside the source.
            </p>
            <a href={GH} target="_blank" rel="noreferrer" className={`${btnLime} mt-6`}>
              View on GitHub
            </a>
          </div>
          <div
            aria-label="Sample of the public repository contents"
            className="rounded-[20px] border border-[rgba(200,241,105,.28)] bg-(--ln-darkest) p-5"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2.5 w-2.5 rounded-full bg-(--ln-accent)" />
                ))}
              </span>
              <span className="font-mono text-[.88rem] text-(--ln-lime)">femisowems / link-nexo-app</span>
            </div>
            <ul className="mt-3">
              {[
                ["README", "What it is, how to run it"],
                ["Contributing", "How to help"],
                ["Code of conduct", "How we work together"],
                ["Security", "Reporting a problem"],
                ["Accessibility", "Our accessibility notes"],
                ["MIT license", "Use it, fork it, learn from it"],
              ].map(([name, desc]) => (
                <li key={name} className="flex items-baseline justify-between gap-4 border-t border-white/12 py-2.5">
                  <span className="text-[.92rem] font-semibold text-white">{name}</span>
                  <span className="text-right text-[.85rem] text-(--ln-on-dark-3)">{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* S11 Sample people */}
        <section className="py-10 text-center">
          <h2 className={h2} style={{ fontFamily: SERIF }}>
            Pages for creators, developers,
            <br />
            <em className="text-(--ln-accent)">and everyone with links to share.</em>
          </h2>
          <p className={`mx-auto mt-4 max-w-[34em] ${body}`}>
            Sample profiles — examples of how a page can look, not real people.
          </p>
          <div className="mt-8 grid gap-4 text-center sm:grid-cols-2 lg:grid-cols-3">
            {[
              { ini: "MR", color: "#a63d1f", name: "Marcus Reid", role: "Videographer · sample", blurb: "Showreel, latest uploads and bookings on one page." },
              { ini: "AC", color: "#1d4ed8", name: "Amara Chen", role: "Illustrator · sample", blurb: "Portfolio, prints and commissions, in order." },
              { ini: "AR", color: "#c2410c", name: "Alex Rivera", role: "Developer · sample", blurb: "Repos, writing and socials in one row." },
              { ini: "MP", color: "#7c3aed", name: "Maya Patel", role: "Music teacher · sample", blurb: "Lessons, recitals and a contact link." },
              { ini: "TO", color: "#0f766e", name: "Tobi Okafor", role: "Podcaster · sample", blurb: "Latest episode scheduled to appear on release day." },
              { ini: "HS", color: "#111827", name: "Harbor Studio", role: "Small studio · sample", blurb: "Work, team pages and a QR code for the door." },
            ].map((p) => (
              <article key={p.name} className="rounded-[20px] bg-(--ln-pale) p-[18px]">
                <div
                  aria-hidden="true"
                  className="mx-auto flex h-[54px] w-[54px] items-center justify-center rounded-full text-[.95rem] font-bold text-white"
                  style={{ backgroundColor: p.color }}
                >
                  {p.ini}
                </div>
                <h3 className="mt-3 font-bold text-(--ln-ink)">{p.name}</h3>
                <p className="mt-0.5 text-[.84rem] font-bold text-(--ln-accent)">{p.role}</p>
                <p className="mt-2 text-[.9rem] leading-relaxed text-(--ln-muted)">{p.blurb}</p>
              </article>
            ))}
          </div>
          <Link href="/signup" className={`${btnDark} mt-8`}>Claim your handle</Link>
        </section>

        {/* S12 Steps */}
        <section className="py-8">
          <h2 className={`text-center ${h2}`} style={{ fontFamily: SERIF }}>
            Get started in 3 steps.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                n: "1",
                title: "Claim",
                text: "Sign up and pick a handle that is yours.",
                art: <span className="font-mono text-[.85rem]">…vercel.app/you</span>,
              },
              {
                n: "2",
                title: "Customize",
                text: "Add your links and pick a theme that matches your work.",
                art: (
                  <span aria-hidden="true" className="flex justify-center gap-2">
                    {["#2e7d54", "#1d4ed8", "#c2410c"].map((c) => (
                      <span key={c} className="h-[22px] w-[22px] rounded-full" style={{ backgroundColor: c }} />
                    ))}
                  </span>
                ),
              },
              {
                n: "3",
                title: "Share",
                text: "Post the address or QR code anywhere people find you.",
                art: <span className="text-[.85rem]">IG · X · YT · QR</span>,
              },
            ].map((s) => (
              <article key={s.n} className="rounded-[18px] bg-(--ln-pale) p-4 pb-5">
                <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-(--ln-deep) text-[.85rem] font-extrabold text-(--ln-lime)">
                  {s.n}
                </span>
                <h3 className="mt-3 font-bold text-(--ln-deep)">{s.title}</h3>
                <p className="mt-1.5 text-[.9rem] leading-relaxed text-(--ln-muted)">{s.text}</p>
                <div className="mt-4 rounded-xl border border-[#e2c9ab] bg-[#fffaf1] px-3 py-2.5 text-center font-bold text-(--ln-body)">
                  {s.art}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* S13 Lime CTA band */}
        <section className="my-6 rounded-[26px] bg-(--ln-lime) px-6 py-8 sm:px-10 sm:py-10">
          <h2 className="text-[2rem] leading-[1.12] font-medium tracking-[-.02em] text-(--ln-lime-ink)" style={{ fontFamily: SERIF }}>
            Your page is one handle away.
          </h2>
          <p className="mt-3 text-[1.02rem] text-(--ln-lime-ink-2)">
            Claim yours, add your links, and share one address everywhere.
          </p>
          <Link href="/signup" className={`${btnDark} mt-6`}>Create your Link-Nexo</Link>
        </section>

        {/* S14 FAQ */}
        <section className="mx-auto max-w-[720px] py-10">
          <h2 className={`text-center ${h2}`} style={{ fontFamily: SERIF }}>
            Frequently asked questions
          </h2>
          <div className="mt-8">
            {[
              {
                q: "What is Link-Nexo?",
                a: "A link-in-bio page: one address that holds your links and social profiles, with themes, scheduling and a QR code for sharing. It is currently in Beta.",
              },
              {
                q: "Is Link-Nexo open source?",
                a: "Yes — the code is public on GitHub under the MIT license, so you can read it, learn from it, or run your own copy.",
              },
              {
                q: "Can I take my data with me?",
                a: "Yes. Export your profile as JSON any time from Settings.",
              },
              {
                q: "Is my data private?",
                a: "Your public page shows only the links and socials you choose to publish. Hidden and scheduled links stay out of sight until you show them, and everything else stays in your account.",
              },
            ].map((f) => (
              <details key={f.q} className="group border-t border-(--ln-hairline) last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-[750] text-(--ln-ink) focus-visible:outline-2 focus-visible:outline-(--ln-accent) [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-(--ln-accent) transition-transform group-open:rotate-180">
                    <svg fill="none" height="22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="22"><path d="M6 9l6 6 6-6" /></svg>
                  </span>
                </summary>
                <p className="pb-5 text-[.94rem] leading-relaxed text-(--ln-muted)">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* S15 Dark closing CTA */}
        <section
          className="my-4 rounded-[26px] bg-(--ln-darkest) px-6 py-12 text-center"
          style={{ backgroundImage: DOTS, backgroundSize: "18px 18px" }}
        >
          <h2 className="mx-auto max-w-[16em] text-[2.05rem] leading-[1.12] font-medium tracking-[-.02em] text-white sm:text-[2.5rem]" style={{ fontFamily: SERIF }}>
            Claim your corner of the internet today
          </h2>
          <p className="mt-4 text-[1.02rem] text-(--ln-on-dark)">
            One calm page for every link that matters.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <Link href="/signup" className={btnLime}>Get started</Link>
            <a href={GH} target="_blank" rel="noreferrer" className={btnOutlineLight}>
              View GitHub
            </a>
          </div>
        </section>

        {/* S16 Footer */}
        <footer className="pt-10 pb-8">
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-[24em] text-[.95rem] leading-relaxed text-(--ln-muted)">
                One calm page for every link you share, built in the open.
              </p>
              <div className="mt-5 flex gap-2.5">
                <Link href="/login" className={`${btnGhost} min-h-[38px] px-5 text-[.88rem]`}>Log in</Link>
                <Link href="/signup" className={`${btnDark} min-h-[38px] px-5 text-[.88rem]`}>Sign up</Link>
              </div>
            </div>
            <nav aria-label="Product">
              <h3 className="font-bold text-(--ln-deep)">Product</h3>
              <ul className="mt-3 space-y-1.5 text-[.92rem] text-(--ln-muted)">
                <li><Link href="#features" className="hover:text-(--ln-deep)">Features</Link></li>
                <li><Link href="#themes" className="hover:text-(--ln-deep)">Themes</Link></li>
                <li><Link href="/sarah.dev" className="hover:text-(--ln-deep)">Sample profile</Link></li>
              </ul>
            </nav>
            <nav aria-label="Resources">
              <h3 className="font-bold text-(--ln-deep)">Resources</h3>
              <ul className="mt-3 space-y-1.5 text-[.92rem] text-(--ln-muted)">
                <li><a href={GH} target="_blank" rel="noreferrer" className="hover:text-(--ln-deep)">GitHub repository</a></li>
                <li><a href={`${GH}/blob/main/README.md`} target="_blank" rel="noreferrer" className="hover:text-(--ln-deep)">README</a></li>
                <li><a href={`${GH}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="hover:text-(--ln-deep)">Contributing</a></li>
              </ul>
            </nav>
            <nav aria-label="Legal">
              <h3 className="font-bold text-(--ln-deep)">Legal</h3>
              <ul className="mt-3 space-y-1.5 text-[.92rem] text-(--ln-muted)">
                <li><a href={`${GH}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="hover:text-(--ln-deep)">MIT license</a></li>
                <li><a href={`${GH}/blob/main/ACCESSIBILITY.md`} target="_blank" rel="noreferrer" className="hover:text-(--ln-deep)">Accessibility</a></li>
                <li><a href={`${GH}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer" className="hover:text-(--ln-deep)">Security</a></li>
              </ul>
            </nav>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-(--ln-hairline) pt-6 text-[.85rem] text-(--ln-muted)">
            <p>© 2026 Link-Nexo · MIT License</p>
            <p>a StarterDev project · Built with Next.js</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
