import Image from "next/image";

/**
 * Light placeholder echoing the reference's work cards: two overlapping
 * page mock-ups on a soft grey ground, tinted with the project accent.
 * Shown until real artwork is dropped into /public/projects/<slug>/.
 */
export function Placeholder({
  title,
  accent = "#E26205",
  className,
}: {
  title: string;
  accent?: string;
  category?: string;
  className?: string;
}) {
  const id = title.replace(/[^a-z0-9]/gi, "").toLowerCase();
  return (
    <div
      className={className}
      style={{ background: "#F1F0ED" }}
      role="img"
      aria-label={`${title} — placeholder artwork`}
    >
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`g-${id}`} cx="85%" cy="10%" r="80%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <filter id={`s-${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#0b0b0b" floodOpacity="0.14" />
          </filter>
        </defs>
        <rect width="800" height="600" fill={`url(#g-${id})`} />

        {/* back page */}
        <g filter={`url(#s-${id})`}>
          <rect x="96" y="74" width="352" height="470" rx="14" fill="#ffffff" />
        </g>
        <rect x="120" y="98" width="70" height="8" rx="4" fill="#0b0b0b" fillOpacity="0.75" />
        <rect x="120" y="128" width="210" height="14" rx="7" fill="#0b0b0b" fillOpacity="0.85" />
        <rect x="120" y="150" width="160" height="14" rx="7" fill="#0b0b0b" fillOpacity="0.85" />
        <rect x="120" y="182" width="300" height="150" rx="10" fill={accent} fillOpacity="0.85" />
        <rect x="120" y="350" width="92" height="76" rx="8" fill="#0b0b0b" fillOpacity="0.06" />
        <rect x="224" y="350" width="92" height="76" rx="8" fill="#0b0b0b" fillOpacity="0.06" />
        <rect x="328" y="350" width="92" height="76" rx="8" fill={accent} fillOpacity="0.18" />
        <rect x="120" y="446" width="240" height="8" rx="4" fill="#0b0b0b" fillOpacity="0.1" />
        <rect x="120" y="464" width="190" height="8" rx="4" fill="#0b0b0b" fillOpacity="0.1" />

        {/* front page */}
        <g filter={`url(#s-${id})`}>
          <rect x="400" y="128" width="312" height="430" rx="14" fill="#ffffff" />
        </g>
        <rect x="424" y="152" width="120" height="12" rx="6" fill="#0b0b0b" fillOpacity="0.85" />
        <rect x="424" y="172" width="90" height="12" rx="6" fill={accent} />
        <rect x="424" y="200" width="264" height="8" rx="4" fill="#0b0b0b" fillOpacity="0.1" />
        <rect x="424" y="216" width="220" height="8" rx="4" fill="#0b0b0b" fillOpacity="0.1" />
        <rect x="424" y="244" width="126" height="120" rx="10" fill="#0b0b0b" fillOpacity="0.08" />
        <rect x="562" y="244" width="126" height="120" rx="10" fill={accent} fillOpacity="0.3" />
        <rect x="424" y="380" width="264" height="92" rx="10" fill="#0b0b0b" fillOpacity="0.86" />
        <rect x="444" y="400" width="110" height="10" rx="5" fill="#ffffff" fillOpacity="0.9" />
        <rect x="444" y="420" width="80" height="22" rx="11" fill={accent} />
      </svg>
    </div>
  );
}

/**
 * Renders a real image when a src is provided, otherwise the premium
 * placeholder. Keeps every consumer simple and resilient to missing assets.
 */
export function ProjectImage({
  src,
  alt,
  title,
  accent,
  category,
  className,
  sizes,
  priority,
  fit = "cover",
}: {
  src?: string;
  alt: string;
  title: string;
  accent?: string;
  category?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "contain" shows the whole artwork (letterboxed on the surface colour). */
  fit?: "cover" | "contain";
}) {
  if (!src) {
    return (
      <div className={`overflow-hidden ${className ?? "relative"}`}>
        <Placeholder
          title={title}
          accent={accent}
          category={category}
          className="absolute inset-0"
        />
      </div>
    );
  }
  return (
    <div className={`overflow-hidden ${className ?? "relative"}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        className={fit === "contain" ? "object-contain" : "object-cover"}
        priority={priority}
      />
    </div>
  );
}
