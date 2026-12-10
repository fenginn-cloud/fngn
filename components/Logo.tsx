import Image from "next/image";
import { cn } from "@/lib/utils";

/** FNGN Digital logo (transparent PNG, 1058×385). Height is set via className. */
export function Logo({
  className,
  priority,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/fngn-digital-logo.png"
      alt="FNGN Digital"
      width={1058}
      height={385}
      priority={priority}
      className={cn("h-10 w-auto shrink-0 select-none", className)}
    />
  );
}
