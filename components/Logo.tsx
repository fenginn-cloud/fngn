import { cn } from "@/lib/utils";
import { ThemedImage } from "./ThemedImage";

/** FNGN Digital logo (transparent PNG, 1058×385). Height is set via className. */
export function Logo({
  className,
  eager,
}: {
  className?: string;
  eager?: boolean;
}) {
  return (
    <ThemedImage
      src="/brand/fngn-digital-logo.png"
      darkSrc="/brand/fngn-digital-logo-dark.png"
      alt="FNGN Digital"
      width={1058}
      height={385}
      sizes="140px"
      loading={eager ? "eager" : "lazy"}
      className={cn("h-10 w-auto shrink-0 select-none", className)}
    />
  );
}
