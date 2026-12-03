import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Inline "globe + arrow" glyph used beside headlines (reference motif). */
export function GlobeArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 66 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        "inline-block h-[0.62em] w-auto shrink-0 align-[0.02em] text-accent",
        className,
      )}
    >
      <circle cx="16" cy="16" r="13.5" />
      <ellipse cx="16" cy="16" rx="6.5" ry="13.5" />
      <ellipse cx="26" cy="16" rx="6.5" ry="13.5" />
      <path d="M33 16h29" />
      <path d="M55.5 9.5 62 16l-6.5 6.5" />
    </svg>
  );
}

/** Thin-line starburst used as a quiet background ornament. */
export function Starburst({ className }: { className?: string }) {
  const rays = Array.from({ length: 8 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none text-foreground/[0.07]", className)}
    >
      {rays.map((deg) => (
        <line
          key={deg}
          x1="100"
          y1="6"
          x2="100"
          y2="194"
          stroke="currentColor"
          strokeWidth="1.2"
          transform={`rotate(${deg} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Outline pill with an arrow — the reference's "↗ Let's Talk" button. */
export function ArrowPill({
  href,
  children,
  onClick,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  onClick?: () => void;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn("btn-ghost group shrink-0", className)}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
      {children}
    </a>
  );
}

/**
 * Branded composition shown where the reference uses a team photo, until a
 * real photo is provided (no stock imagery). Abstract "digital work" scene:
 * a browser window, content blocks and a phone, in the FNGN palette.
 */
export function WorkspaceArt({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden bg-[linear-gradient(135deg,#F7EEE6_0%,#F1EFEC_55%,#ECEAE6_100%)]",
        className,
      )}
    >
      {/* soft orange glow */}
      <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      {/* concentric rings */}
      <svg
        viewBox="0 0 400 400"
        className="absolute -right-24 -bottom-28 h-[26rem] w-[26rem] text-accent/25"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="200" cy="200" r="190" strokeDasharray="2 9" />
        <circle cx="200" cy="200" r="140" />
        <circle cx="200" cy="200" r="90" strokeDasharray="1 7" />
      </svg>

      {/* browser window */}
      <div className="absolute left-[8%] top-[14%] w-[62%] rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(11,11,11,0.35)] ring-1 ring-black/5">
        <div className="flex items-center gap-1.5 border-b border-black/5 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 h-2.5 w-1/3 rounded-full bg-black/5" />
        </div>
        <div className="grid grid-cols-5 gap-3 p-4 sm:p-5">
          <div className="col-span-3 space-y-2.5">
            <div className="h-3 w-4/5 rounded-full bg-foreground/80" />
            <div className="h-3 w-3/5 rounded-full bg-foreground/80" />
            <div className="h-2 w-full rounded-full bg-black/10" />
            <div className="h-2 w-5/6 rounded-full bg-black/10" />
            <div className="mt-3 h-6 w-24 rounded-full bg-accent" />
          </div>
          <div className="col-span-2 aspect-square rounded-xl bg-[linear-gradient(145deg,#E26205,#F59A52)]" />
          <div className="col-span-5 mt-1 grid grid-cols-3 gap-3">
            <div className="h-14 rounded-lg bg-black/[0.05]" />
            <div className="h-14 rounded-lg bg-black/[0.05]" />
            <div className="h-14 rounded-lg bg-accent/15" />
          </div>
        </div>
      </div>

      {/* phone */}
      <div className="absolute bottom-[10%] right-[9%] w-[22%] min-w-[96px] rounded-[1.4rem] bg-foreground p-1.5 shadow-[0_30px_60px_-24px_rgba(11,11,11,0.5)]">
        <div className="space-y-2 rounded-[1.1rem] bg-white p-2.5">
          <div className="mx-auto h-1.5 w-8 rounded-full bg-black/10" />
          <div className="aspect-[4/5] rounded-lg bg-[linear-gradient(160deg,#F59A52,#E26205)]" />
          <div className="h-1.5 w-4/5 rounded-full bg-foreground/70" />
          <div className="h-1.5 w-3/5 rounded-full bg-black/10" />
        </div>
      </div>
    </div>
  );
}

/** Warm orange panel with rings — the small hero image slot. */
export function AccentArt({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#F28A3C_0%,#E26205_55%,#C24F00_100%)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 400 400"
        className="absolute -bottom-24 -right-24 h-[22rem] w-[22rem] text-white/25"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="200" cy="200" r="190" strokeDasharray="2 9" />
        <circle cx="200" cy="200" r="130" />
        <circle cx="200" cy="200" r="70" strokeDasharray="1 7" />
      </svg>
      <span className="absolute bottom-6 right-6 font-sans text-6xl font-semibold tracking-tightest text-white/15 sm:text-7xl">
        FNGN
      </span>
    </div>
  );
}
