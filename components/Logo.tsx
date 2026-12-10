import { cn } from "@/lib/utils";

/**
 * FNGN Digital wordmark. Text-based until a logo file is provided —
 * swap the contents for an <Image src="/logo.svg" /> when it arrives.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2 whitespace-nowrap", className)}>
      <span
        aria-hidden="true"
        className="relative flex h-7 w-7 items-center justify-center rounded-full bg-foreground"
      >
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>
      <span className="text-[1.05rem] leading-none tracking-tight">
        <span className="font-semibold">FNGN</span>{" "}
        <span className="font-light">Digital</span>
      </span>
    </span>
  );
}
