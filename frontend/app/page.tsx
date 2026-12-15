import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Eye, FileSearch, ShieldCheck, X } from "lucide-react";
import { Arcs } from "@/components/fx/Arcs";
import { Logo } from "@/components/shell/Logo";
import { buttonClass } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/Score";
import { focusRing } from "@/components/ui/styles";
import { cx } from "@/lib/format";

// Public landing page. Signed-in visitors never see it: middleware sends them to /dashboard.
export const metadata: Metadata = { title: { absolute: "RoleTailor · Tailor your resume to every role, honestly" } };

const STEPS = [
  { title: "Add your resume", body: "Upload Word or PDF, or paste the text. Scanned PDFs are read for you." },
  { title: "Add the job", body: "Paste the posting, or a link from the job board." },
  { title: "RoleTailor rewrites for the role", body: "It maps your experience to what the job asks for and rewrites each section." },
  { title: "Every claim is checked", body: "Rewrites that add facts you never wrote are caught before you see them." },
];

const PRINCIPLES = [
  { icon: ShieldCheck, title: "Only your facts", body: "RoleTailor rephrases and reorders what is already on your resume. It does not invent titles, numbers or skills." },
  { icon: Eye, title: "Every change in view", body: "See each edit next to your original wording. Accept or reject it, one at a time." },
  { icon: FileSearch, title: "Two kinds of reader", body: "An ATS match score for the screening software, and a hiring manager view for the person who reads it next." },
];

const linkClass = cx("rounded-md px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-tint hover:text-ink", focusRing);

export default function Landing() {
  return (
    <div className="bg-white text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <Logo href="/" />
          <nav aria-label="Main" className="ml-auto hidden md:block">
            <ul className="flex items-center gap-1">
              <li>
                <a href="#how-it-works" className={linkClass}>
                  How it works
                </a>
              </li>
              <li>
                <a href="#honest" className={linkClass}>
                  Why it&apos;s honest
                </a>
              </li>
              <li>
                <Link href="/login" className={linkClass}>
                  Sign in
                </Link>
              </li>
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <Link href="/login" className={cx(buttonClass("ghost", "sm"), "md:hidden")}>
              Sign in
            </Link>
            <Link href="/register" className={buttonClass("primary", "sm")}>
              Start free
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="text-[2.5rem] font-medium leading-[1.02] tracking-tightest sm:text-5xl lg:text-[3.5rem]">
              Tailor your resume
              <br />
              to every role.
              <br />
              Honestly.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-muted sm:text-xl">
              Upload your resume and paste a job posting. RoleTailor rewrites your experience around what the role asks for, and you
              approve every change.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className={buttonClass("primary", "lg")}>
                Start free
              </Link>
              <a href="#how-it-works" className={buttonClass("soft", "lg")}>
                See how it works
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-muted">10 tailored resumes free. No card required.</p>
          </div>

          <HeroPreview />
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-16 rounded-t-3xl bg-tint py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-medium leading-tight tracking-tightest sm:text-[2.5rem]">How RoleTailor tailors a resume.</h2>
              <p className="mt-4 max-w-md text-lg text-ink-muted">
                A short pipeline of focused steps, each one checked, instead of one big rewrite you have to trust.
              </p>
              <div className="mt-10 flex items-end gap-4">
                <span className="text-7xl font-medium leading-none tracking-tightest sm:text-8xl">10</span>
                <span className="pb-2 text-base text-ink-muted">
                  tailored resumes free
                  <br />
                  when you sign up
                </span>
              </div>
            </div>
            <ol className="relative ml-3.5 space-y-8 border-l border-ink/15 pl-8">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[2.85rem] top-0 grid h-7 w-7 place-items-center rounded-full bg-tint text-sm font-medium ring-1 ring-ink"
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{s.title}</h3>
                  <p className="mt-1 text-base text-ink-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Principles */}
        <section id="honest" className="scroll-mt-16 -mt-6 rounded-t-3xl bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-medium leading-tight tracking-tightest sm:text-[2.5rem]">Nothing invented. Nothing hidden.</h2>
              <p className="mt-4 text-lg text-ink-muted">You stay the author. RoleTailor does the fitting.</p>
            </div>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line md:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <li key={p.title} className="bg-white p-6 sm:p-8">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-tint" aria-hidden>
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-base text-ink-muted">{p.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-base text-ink-muted">Works with what you already have</p>
                <p className="mt-1 text-lg font-medium">Word · PDF · Pasted text · Job posting links</p>
              </div>
              <Link
                href="/register"
                className={cx("inline-flex items-center gap-1.5 rounded py-0.5 font-medium text-ink hover:underline hover:underline-offset-4", focusRing)}
              >
                Create your free account <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="px-4 pb-4 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink px-6 py-20 text-center text-white sm:py-24">
            <Arcs />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-3xl font-medium leading-tight tracking-tightest sm:text-[2.5rem]">
                Your next application, tailored to the role and reviewed by you
              </h2>
              <Link href="/register" className={cx(buttonClass("primary", "lg"), "mt-8 focus-visible:ring-offset-ink")}>
                Start free
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-ink-muted sm:px-6">
        <p>© {new Date().getFullYear()} RoleTailor</p>
        <ul className="flex gap-1">
          <li>
            <Link href="/login" className={linkClass}>
              Sign in
            </Link>
          </li>
          <li>
            <Link href="/register" className={linkClass}>
              Create account
            </Link>
          </li>
        </ul>
      </footer>
    </div>
  );
}

/** Illustrative product preview: one bullet before and after, plus the ATS match change. Example content only. */
function HeroPreview() {
  return (
    <figure className="relative">
      <div className="rounded-2xl bg-tint p-4 sm:p-6">
        <div className="rounded-xl bg-white p-5 ring-1 ring-line sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">Experience · bullet 2</p>
            <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-medium text-ink-muted">Senior Data Engineer</span>
          </div>
          <div className="mt-4 space-y-3 text-[0.9375rem]">
            <p className="flex gap-2.5 rounded-lg bg-red-50 p-3 text-ink-muted">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden />
              <span>
                <span className="sr-only">Before: </span>Worked on data pipelines for reporting.
              </span>
            </p>
            <p className="flex gap-2.5 rounded-lg bg-emerald-50 p-3 text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden />
              <span>
                <span className="sr-only">After: </span>Built and maintained the Airflow pipelines behind weekly finance reporting.
              </span>
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-5">
            <div aria-hidden className="flex items-center gap-4">
              <ScoreRing value={64} label="Before" size={72} />
              <ArrowRight className="h-4 w-4 text-ink-muted" />
              <ScoreRing value={91} label="After" size={72} />
            </div>
            <p className="max-w-[9rem] text-right text-sm text-ink-muted">ATS match for this job</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-muted">An illustrative example, not a real result.</figcaption>
    </figure>
  );
}
