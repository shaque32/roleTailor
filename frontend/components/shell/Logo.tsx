import Link from "next/link";
import { cx } from "@/lib/format";
import { focusRing } from "@/components/ui/styles";

/** RoleTailor wordmark. `tone="inverse"` is for dark navy panels. */
export function Logo({ href = "/dashboard", tone = "default" }: { href?: string; tone?: "default" | "inverse" }) {
  const inverse = tone === "inverse";
  return (
    <Link
      href={href}
      className={cx(
        "flex w-fit items-center gap-2 rounded-lg text-[1.0625rem] font-medium tracking-tight",
        inverse ? "text-white" : "text-ink",
        focusRing,
        inverse && "focus-visible:ring-offset-ink",
      )}
    >
      <span
        className={cx(
          "relative grid h-8 w-8 place-items-center rounded-lg text-xs font-semibold tracking-normal",
          inverse ? "bg-white text-ink" : "bg-ink text-white",
        )}
        aria-hidden
      >
        RT
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-brand-500 ring-2 ring-white" />
      </span>
      RoleTailor
    </Link>
  );
}
