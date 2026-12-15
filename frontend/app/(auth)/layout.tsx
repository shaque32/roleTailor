import { ArrowRight, Check } from "lucide-react";
import { Arcs } from "@/components/fx/Arcs";
import { Logo } from "@/components/shell/Logo";
import { ScoreRing } from "@/components/ui/Score";

const POINTS = ["Only rephrases what you wrote, nothing invented", "See and approve every change", "10 tailored resumes free, no card"];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <main id="main" className="mx-auto grid min-h-screen max-w-6xl gap-10 px-4 py-6 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-10">
        <aside className="relative hidden overflow-hidden rounded-3xl bg-ink p-10 text-white lg:flex lg:flex-col">
          <Arcs />
          <div className="relative">
            <Logo href="/" tone="inverse" />
          </div>
          <div className="relative mt-auto">
            <p className="max-w-md text-[2.5rem] font-medium leading-[1.05] tracking-tightest">Tailor your resume to every role. Honestly.</p>
            <ul className="mt-8 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-base text-white/80">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500 text-ink">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 max-w-sm rounded-xl bg-white p-5 text-ink" aria-hidden>
              <p className="text-sm font-medium text-ink-muted">ATS match, example</p>
              <div className="mt-2 flex items-center justify-between gap-4">
                <ScoreRing value={64} label="Before" size={96} />
                <ArrowRight className="h-5 w-5 text-ink-muted" />
                <ScoreRing value={91} label="After" size={96} />
              </div>
            </div>
          </div>
        </aside>
        <div className="flex flex-col justify-center">
          <div className="mb-10 lg:hidden">
            <Logo href="/" />
          </div>
          <div className="w-full max-w-md lg:mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
