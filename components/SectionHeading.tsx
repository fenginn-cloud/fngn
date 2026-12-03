import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { GlobeArrow } from "./Decor";

/**
 * Reference-style section heading: medium-weight title with the globe-arrow
 * glyph, a short muted description, and an optional action on the right.
 * `eyebrow` is accepted for backwards compatibility but not rendered.
 */
export function SectionHeading({
  title,
  description,
  action,
  icon = true,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: boolean;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div
      className={
        centered
          ? "mx-auto max-w-2xl text-center"
          : "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      }
    >
      <div className={centered ? "" : "max-w-2xl"}>
        <Reveal>
          <h2 className="text-[2rem] font-medium leading-[1.08] sm:text-[2.6rem] lg:text-[2.85rem]">
            {title}
            {icon ? (
              <>
                {" "}
                <GlobeArrow />
              </>
            ) : null}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.06}>
            <p
              className={
                centered
                  ? "mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-[0.95rem]"
                  : "mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[0.95rem]"
              }
            >
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
      {action ? <Reveal delay={0.1}>{action}</Reveal> : null}
    </div>
  );
}
