// Reel 30 — FNGN brand motion piece (no voice). Adapts the reference "logo build" film: a tilted artboard with a
// column grid, the FNGN wordmark drawn anchor by anchor with a pen tool, filled, shown as a wireframe on black, lit
// with a glow hit, a 3D extrude wipe, the logo on a browser (fngn.com.tr) and a phone, the tagline, a logo pattern
// wall, a rotating 3D logo with orbiting site mockups, the wordmark typed letter by letter with a radial burst, end card.
// Audio: music30.mp3 (big hit at 16 s) + generated SFX (r30_*.mp3).
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, SITE, fonts, s } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pio = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const useT = () => useCurrentFrame() / 30;

const OR = LOGO_ORANGE, NAVY = LOGO_NAVY, CREAM = "#f4f1ea", DARK = "#0b0a0d";
// timeline (s)
const T = { grid: 0.8, pen0: 1.4, pen1: 5.0, fill: 5.0, flat: 5.8, wire: 6.4, glow: 7.0, wipe: 8.0, web: 8.7, tag: 10.8, wall: 12.8, orbit: 13.8, type: 15.2, hit: 16.0, END: 20.0 };
export const REEL30_FRAMES = s(T.END);

/* ---------- wordmark geometry (same as brand Logo, viewBox 1762 x 368) ---------- */
type P = [number, number];
const F_PTS: P[] = [[0, 0], [402, 0], [402, 96], [87, 96], [87, 135], [402, 135], [402, 228], [87, 228], [87, 368], [0, 368]];
const N_PTS = (dx: number): P[] => [[440, 0], [552, 0], [755, 268], [755, 0], [850, 0], [850, 368], [738, 368], [537, 100], [537, 368], [440, 368]].map(([x, y]) => [x + dx, y] as P);
const G_PTS: P[] = [[977, 0], [1307, 0], [1307, 89], [999, 89], [975, 113], [975, 247], [999, 271], [1223, 271], [1223, 229], [1109, 229], [1109, 165], [1307, 165], [1307, 368], [977, 368], [887, 278], [887, 90]];
const SHAPES: P[][] = [F_PTS, N_PTS(0), G_PTS, N_PTS(910)];
const ALL = SHAPES.flatMap((sh, si) => sh.map((p, pi) => ({ p, si, pi })));
const N_PATH = (dx: number) => `M${440 + dx} 0 H${552 + dx} L${755 + dx} 268 V0 H${850 + dx} V368 H${738 + dx} L${537 + dx} 100 V368 H${440 + dx} Z`;
const G_PATH = "M977 0 H1307 V89 H999 Q975 89 975 113 V247 Q975 271 999 271 H1223 V229 H1109 V165 H1307 V368 H977 Q887 368 887 278 V90 Q887 0 977 0 Z";
const F_PATH = "M0 0 H402 V96 H87 V135 H402 V228 H87 V368 H0 Z";
const FILL_PATHS = [F_PATH, N_PATH(0), G_PATH, N_PATH(910)];
const penTimes = ALL.map((_, i) => T.pen0 + (i / (ALL.length - 1)) * (T.pen1 - T.pen0 - 0.2));

/* pen-built wordmark: anchors + outlines + guides + fills */
const Build: React.FC<{ t: number; ink: string; guides?: boolean; fill: number[]; wire?: boolean; pen?: boolean }> = ({ t, ink, guides = true, fill, wire = true, pen = true }) => {
  const placed = penTimes.filter((pt) => t >= pt).length;
  const tip = placed > 0 ? ALL[placed - 1] : null;
  return (
    <svg viewBox="-80 -80 1922 528" width="100%" style={{ overflow: "visible", display: "block" }}>
      {guides && ALL.slice(0, placed).map(({ p }, i) => {
        const o = 0.3 * (1 - pr(t, penTimes[i] + 0.4, 0.6)) + 0.05;
        return <g key={i} opacity={o}><line x1={-2000} x2={4000} y1={p[1]} y2={p[1]} stroke={OR} strokeWidth={2} /><line y1={-2000} y2={2500} x1={p[0]} x2={p[0]} stroke={OR} strokeWidth={2} /></g>;
      })}
      {FILL_PATHS.map((d, i) => <path key={i} d={d} fill={i === 3 ? OR : ink} opacity={fill[i]} />)}
      {wire && SHAPES.map((sh, si) => {
        const pts = ALL.map((a, i) => ({ ...a, i })).filter((a) => a.si === si && a.i < placed);
        if (!pts.length) return null;
        const closed = pts.length === sh.length && t > penTimes[pts[pts.length - 1].i] + 0.08;
        return <polyline key={si} points={pts.map(({ p }) => p.join(",")).join(" ") + (closed ? ` ${sh[0].join(",")}` : "")} fill="none" stroke={ink} strokeWidth={5} strokeLinejoin="round" />;
      })}
      {wire && ALL.slice(0, placed).map(({ p }, i) => {
        const k = pop(t, penTimes[i], 0.2);
        return <rect key={i} x={p[0] - 11} y={p[1] - 11} width={22} height={22} fill={i === placed - 1 ? ink : "#fff"} stroke={ink} strokeWidth={4} transform={`rotate(0) scale(1)`} opacity={k} />;
      })}
      {pen && tip && t < T.pen1 + 0.1 && (
        <g transform={`translate(${tip.p[0] + 14} ${tip.p[1] + 14}) rotate(-20)`}>
          <path d="M0 0 L26 70 L0 58 L-26 70 Z" fill={NAVY} stroke="#fff" strokeWidth={4} />
          <circle cx={0} cy={36} r={6} fill={OR} />
        </g>
      )}
    </svg>
  );
};

/* ---------- 1. artboard ---------- */
const PerspBg: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 45%, #ffffff 0%, ${CREAM} 70%, #e9e4d8 100%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={540 + (i - 7) * 40 + t * 10} y1={-100} x2={540 + (i - 7) * 260} y2={2000} stroke={OR} strokeWidth={1.2} opacity={0.5} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={`h${i}`} x1={-100} y1={700 + i * 70 - t * 6} x2={1180} y2={640 + i * 90} stroke={OR} strokeWidth={1} opacity={0.4} />)}
    </svg>
  </AbsoluteFill>
);
const SceneBoard: React.FC = () => {
  const t = useT();
  const inK = pio(t, 0, 1.1);
  const flat = pio(t, T.fill + 0.2, 0.6);
  const rotY = interpolate(inK, [0, 1], [-38, -20]) * (1 - flat), rotX = 10 * (1 - flat), rotZ = -4 * (1 - flat);
  const sc = interpolate(inK, [0, 1], [0.45, 1]) * (1 + 0.12 * flat) * (1 + 0.3 * pio(t, T.pen0 - 0.3, 1.2) - 0.18 * pio(t, T.fill, 0.7));
  const fill = SHAPES.map((_, i) => pr(t, T.fill + i * 0.12, 0.25));
  const grid = pr(t, T.grid, 0.5);
  const cur = t < T.pen0 ? { x: interpolate(t, [0.4, 1.3], [760, 840], clamp), y: interpolate(t, [0.4, 1.3], [520, 610], clamp) } : null;
  return (
    <AbsoluteFill>
      <PerspBg t={t} />
      <AbsoluteFill style={{ perspective: 1800, alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 820, height: 1060, transform: `scale(${sc}) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg)`, background: "#fff", borderRadius: 30, boxShadow: "0 60px 120px -40px rgba(60,40,10,0.35)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", gap: 14, padding: "0 30px", opacity: grid * (1 - flat * 0.7) }}>
            {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ flex: 1, background: "rgba(234,108,45,0.09)", transform: `scaleY(${pr(t, T.grid + i * 0.05, 0.4)})`, transformOrigin: "50% 0" }} />)}
          </div>
          <div style={{ position: "absolute", left: 22, top: 330, width: 50, padding: "16px 0", borderRadius: 25, background: NAVY, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: 1 - flat }}>
            {["✎", "◻", "○", "↖", "+"].map((g, i) => <span key={i} style={{ color: i === 0 && t > T.pen0 - 0.2 ? OR : "#fff", fontSize: 24, lineHeight: 1 }}>{g}</span>)}
          </div>
          <div style={{ position: "absolute", right: 22, top: 360, width: 44, padding: "12px 0", borderRadius: 22, background: "#fff", boxShadow: "0 6px 18px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: (1 - flat) * pr(t, 0.6, 0.3) }}>
            {["#e9e6df", OR, NAVY].map((c, i) => <span key={i} style={{ width: 22, height: 22, borderRadius: 11, background: c, boxShadow: i === 1 && t > T.fill ? `0 0 0 4px rgba(234,108,45,0.3)` : "none" }} />)}
          </div>
          <div style={{ position: "absolute", left: 90, right: 90, top: 440 }}><Build t={t} ink={NAVY} fill={fill} guides={t < T.fill + 0.6} wire={t < T.fill + 0.5} /></div>
          {cur && <svg width={40} height={40} style={{ position: "absolute", left: cur.x - 60, top: cur.y - 120 }}><path d="M4 2 L4 30 L12 22 L18 36 L23 34 L17 20 L28 20 Z" fill={NAVY} stroke="#fff" strokeWidth={2} /></svg>}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 2. flat white with logo ---------- */
const SceneFlat: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: "#fff", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${1 + 0.05 * pr(t, T.flat, 0.6)})` }}><Logo width={760} color={NAVY} sub={false} /></div>
      <div style={{ position: "absolute", left: 230, right: 230, top: 1150, height: 90, display: "flex", gap: 10, opacity: 0.5 * (1 - pr(t, T.flat + 0.2, 0.4)) }}>{Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ flex: 1, background: "rgba(234,108,45,0.2)" }} />)}</div>
    </AbsoluteFill>
  );
};

/* ---------- 3. black: wireframe then glow hit ---------- */
const DarkBg: React.FC<{ glow?: number }> = ({ glow = 0.6 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(55% 32% at 50% 48%, rgba(234,108,45,${0.22 * glow}) 0%, rgba(40,20,10,${0.5 * glow}) 45%, ${DARK} 80%)` }} />
);
const Glow3D: React.FC<{ width: number; depth?: number; color?: string }> = ({ width, depth = 10, color = "#fff" }) => (
  <div style={{ position: "relative" }}>
    {Array.from({ length: depth }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: (depth - i) * 1.6, top: (depth - i) * 2.2, opacity: 1 }}><Logo width={width} color={i === depth - 1 ? "#c9c2b6" : "#6b625a"} accent="#8a3b14" sub={false} /></div>
    ))}
    <div style={{ position: "relative", filter: `drop-shadow(0 0 28px rgba(234,108,45,0.55))` }}><Logo width={width} color={color} sub={false} /></div>
  </div>
);
const SceneDark: React.FC = () => {
  const t = useT();
  const lit = t >= T.glow;
  const k = pr(t, T.glow, 0.5);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <DarkBg glow={lit ? 1 : 0.4} />
      {!lit ? (
        <div style={{ width: 800, opacity: pr(t, T.wire, 0.25) }}><Build t={99} ink={OR} fill={[0, 0, 0, 0]} guides={false} pen={false} /></div>
      ) : (
        <div style={{ transform: `scale(${1.25 - 0.25 * k}) rotateZ(${(1 - k) * -3}deg)` }}><Glow3D width={720} /></div>
      )}
      {lit && <AbsoluteFill style={{ background: "#fff", opacity: interpolate(t, [T.glow, T.glow + 0.25], [0.7, 0], clamp) }} />}
    </AbsoluteFill>
  );
};

/* ---------- 4. extrude zoom + diagonal wipe ---------- */
const SceneWipe: React.FC = () => {
  const t = useT();
  const z = pio(t, T.wipe, 0.7);
  const wipe = pio(t, T.wipe + 0.25, 0.45);
  return (
    <AbsoluteFill style={{ background: DARK, overflow: "hidden" }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${1 + z * 5}) rotateZ(${z * 12}deg)`, transformOrigin: "62% 50%" }}><Glow3D width={720} depth={14} /></AbsoluteFill>
      <div style={{ position: "absolute", left: -600, top: -400, width: 900, height: 3000, background: CREAM, transform: `translateX(${interpolate(wipe, [0, 1], [-900, 1800])}px) rotate(20deg)`, boxShadow: `-40px 0 0 ${OR}, -70px 0 0 #fff` }} />
      <AbsoluteFill style={{ background: CREAM, clipPath: `polygon(0 0, ${wipe * 140 - 30}% 0, ${wipe * 140 - 60}% 100%, 0 100%)` }} />
    </AbsoluteFill>
  );
};

/* ---------- 5. browser + phone ---------- */
const SceneWeb: React.FC = () => {
  const t = useT();
  const a = T.web;
  const url = SITE.slice(0, Math.round(SITE.length * pr(t, a + 0.3, 0.6)));
  const ph = pop(t, a + 0.7, 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 45%, #fff 0%, ${CREAM} 75%)` }}>
      <div style={{ position: "absolute", left: 70, top: 520, width: 560, height: 820, borderRadius: 26, background: "#fbf8f2", boxShadow: "0 40px 80px -30px rgba(60,40,10,0.35)", overflow: "hidden", transform: `translateY(${(1 - pr(t, a, 0.5)) * 300}px) rotate(${(1 - pr(t, a, 0.5)) * -6}deg)` }}>
        <div style={{ height: 64, background: NAVY, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}
          <div style={{ flex: 1, marginLeft: 14, padding: "8px 16px", borderRadius: 18, background: "#2d3142", color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 22 }}>🔒 {url}<span style={{ opacity: Math.floor(t * 3) % 2 }}>|</span></div>
        </div>
        <div style={{ padding: "26px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><Logo width={120} color={NAVY} sub={false} /><div style={{ display: "flex", gap: 10 }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 40, height: 8, borderRadius: 4, background: "#ddd6ca" }} />)}</div></div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 90, transform: `scale(${pop(t, a + 0.9, 0.5)})` }}><Logo width={380} color={NAVY} /></div>
        <div style={{ textAlign: "center", marginTop: 50, fontFamily: fonts.display, fontWeight: 800, fontSize: 36, color: NAVY, opacity: pr(t, a + 1.1, 0.3) }}>Müşteri getiren web siteleri</div>
        <div style={{ margin: "30px auto 0", width: 180, padding: "14px 0", borderRadius: 30, background: NAVY, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, transform: `scale(${pop(t, a + 1.3, 0.4)})` }}>Teklif al →</div>
      </div>
      <div style={{ position: "absolute", left: 670, top: 640, width: 340, height: 680, borderRadius: 52, border: `10px solid ${NAVY}`, background: "#fbf8f2", transform: `scale(${ph})`, padding: "70px 26px 0" }}>
        <div style={{ position: "absolute", left: "50%", top: 14, width: 100, height: 26, marginLeft: -50, borderRadius: 13, background: NAVY }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>{Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ aspectRatio: "1", borderRadius: 16, background: i === 1 ? "#efd9c3" : "#e7e2d8" }} />)}</div>
        <div style={{ margin: "70px auto 0", width: 150, height: 150, borderRadius: 36, background: "#000", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", transform: `scale(${pop(t, a + 1.1, 0.4)})` }}>
          <Logo width={110} />
          <span style={{ position: "absolute", right: -8, top: -8, width: 30, height: 30, borderRadius: 15, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, a + 1.5, 0.3)})` }}>3</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 70 }}>{Array.from({ length: 4 }).map((_, i) => <div key={i} style={{ aspectRatio: "1", borderRadius: 16, background: "#e7e2d8" }} />)}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. what we do: services pop in, then the promise ---------- */
const SERVICES: [string, string][] = [["🌐", "Web sitesi"], ["🔍", "SEO"], ["📍", "Google Haritalar"], ["✦", "Marka & logo"], ["📱", "Sosyal medya"]];
const svcAt = (i: number) => T.tag + 0.35 + i * 0.22;
const SceneTag: React.FC = () => {
  const t = useT();
  const a = T.tag;
  const up = pio(t, a + 0.1, 0.4);
  const fin = pr(t, a + 1.45, 0.35);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <DarkBg />
      <div style={{ position: "absolute", top: 760 - 330 * up, transform: `scale(${1 - 0.3 * up})`, filter: "drop-shadow(0 0 30px rgba(234,108,45,0.5))" }}><Logo width={620} sub={false} /></div>
      <div style={{ position: "absolute", top: 690, left: 120, right: 120, display: "flex", flexDirection: "column", gap: 22 }}>
        {SERVICES.map(([ic, l], i) => {
          const k = pop(t, svcAt(i), 0.3);
          const main = i < 2;
          return (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 24, padding: "20px 34px", borderRadius: 22, background: main ? OR : "rgba(255,255,255,0.06)", border: main ? "none" : "2px solid rgba(234,108,45,0.45)", transform: `translateX(${(1 - k) * (i % 2 ? 80 : -80)}px) scale(${0.8 + 0.2 * k})`, opacity: Math.min(1, k * 1.4) }}>
              <span style={{ fontSize: 50, width: 60, textAlign: "center", color: "#fff" }}>{ic}</span>
              <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 58, color: "#fff", letterSpacing: "-0.02em" }}>{l}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 66, color: "#fff", opacity: fin, filter: `blur(${(1 - fin) * 8}px)` }}>Hepsi tek amaç için: <span style={{ color: OR }}>müşteri.</span></div>
    </AbsoluteFill>
  );
};

/* ---------- 7. logo pattern wall ---------- */
const SceneWall: React.FC = () => {
  const t = useT();
  const a = T.wall;
  const z = pio(t, a, 1.0);
  return (
    <AbsoluteFill style={{ background: DARK, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${1.5 - 0.4 * z}) rotate(-8deg)`, opacity: 1 - pr(t, T.orbit - 0.25, 0.25) }}>
        {Array.from({ length: 13 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => {
          const v = Math.floor(random(`w${r}-${c}`) * 3);
          const k = pr(t, a + random(`d${r}-${c}`) * 0.5, 0.25);
          return (
            <div key={`${r}-${c}`} style={{ position: "absolute", left: -120 + c * 290 + (r % 2) * 145, top: -150 + r * 175, opacity: k * (v === 2 ? 0.35 : 0.9) }}>
              <Logo width={200} sub={false} color={v === 0 ? "#fff" : v === 1 ? OR : "#fff"} accent={v === 1 ? "#fff" : OR} />
            </div>
          );
        }))}
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `radial-gradient(40% 20% at 50% 50%, ${DARK} 30%, rgba(11,10,13,0) 100%)` }}>
        <div style={{ transform: `scale(${pop(t, a + 0.2, 0.5)})`, filter: "drop-shadow(0 0 30px rgba(234,108,45,0.6))" }}><Logo width={700} sub={false} /></div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 8. rotating 3D logo + orbiting mockups ---------- */
const Mock: React.FC<{ kind: number }> = ({ kind }) => kind === 0 ? (
  <div style={{ width: 120, height: 230, borderRadius: 22, border: "6px solid #222", background: "#f3efe7", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 64, height: 64, borderRadius: 16, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo width={48} sub={false} /></div></div>
) : kind === 1 ? (
  <div style={{ width: 260, height: 170, borderRadius: 14, background: "#fbf8f2", overflow: "hidden" }}><div style={{ height: 22, background: NAVY }} /><div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}><Logo width={150} color={NAVY} sub={false} /></div></div>
) : (
  <div style={{ width: 210, padding: "12px 14px", borderRadius: 14, background: "#fff", fontFamily: fonts.sans }}><div style={{ fontSize: 15, color: "#5f6368" }}>🔍 hizmetin + şehrin</div><div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}><span style={{ width: 26, height: 26, borderRadius: 13, background: OR, color: "#fff", fontWeight: 800, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>1</span><span style={{ fontWeight: 800, fontSize: 19, color: NAVY }}>Senin işletmen</span></div><div style={{ fontSize: 14, color: "#fbbc05", marginTop: 4 }}>★★★★★</div></div>
);
const SceneOrbit: React.FC = () => {
  const t = useT();
  const a = T.orbit;
  const items = Array.from({ length: 7 }, (_, i) => ({ i, ang: i * ((Math.PI * 2) / 7) + (t - a) * 1.6, kind: i % 3 }));
  const sorted = [...items].sort((x, y) => Math.sin(x.ang) - Math.sin(y.ang));
  const ry = Math.sin((t - a) * 2.2) * 28;
  const render = (front: boolean) => sorted.filter((it) => (Math.sin(it.ang) > 0) === front).map(({ i, ang, kind }) => {
    const d = Math.sin(ang);
    const x = 540 + Math.cos(ang) * 430, y = 960 + d * 120 - Math.cos(ang) * 60;
    return <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.65 + 0.35 * (d + 1) / 2}) rotate(${Math.cos(ang) * 14}deg)`, opacity: (0.55 + 0.45 * (d + 1) / 2) * pr(t, a, 0.3), filter: `blur(${(1 - (d + 1) / 2) * 3}px)` }}><Mock kind={kind} /></div>;
  });
  return (
    <AbsoluteFill>
      <DarkBg />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><ellipse cx={540} cy={960} rx={430} ry={130} fill="none" stroke="rgba(234,108,45,0.35)" strokeWidth={2} /></svg>
      {render(false)}
      <AbsoluteFill style={{ perspective: 1400, alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `rotateY(${ry}deg) scale(${0.9 + 0.1 * pr(t, a, 0.5)})` }}><Glow3D width={600} depth={12} /></div>
      </AbsoluteFill>
      {render(true)}
    </AbsoluteFill>
  );
};

/* ---------- 9. typed wordmark + radial burst + end card ---------- */
const STOPS = [0, 402, 850, 1307, 1762];
const SceneType: React.FC = () => {
  const t = useT();
  const n = t < T.type ? 0 : Math.min(4, 1 + Math.floor((t - T.type) / 0.2));
  const W = 840;
  const hit = t >= T.hit;
  const b = pr(t, T.hit, 0.8);
  const end = pio(t, T.hit + 1.6, 0.6);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <DarkBg glow={hit ? 1 : 0.6} />
      {hit && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - end * 0.85 }}>
          <g transform={`translate(540 900) rotate(${(t - T.hit) * 25}) scale(${0.6 + 0.6 * b})`}>
            {Array.from({ length: 72 }).map((_, i) => {
              const L = 30 + random(`L${i}`) * 90, r0 = 330 + random(`r${i}`) * 40;
              const ang = (i / 72) * Math.PI * 2;
              return <line key={i} x1={Math.cos(ang) * r0} y1={Math.sin(ang) * r0} x2={Math.cos(ang) * (r0 + L)} y2={Math.sin(ang) * (r0 + L)} stroke={OR} strokeWidth={i % 6 === 0 ? 5 : 2.5} opacity={1 - b * 0.4} />;
            })}
            <circle r={300} fill="none" stroke={OR} strokeWidth={3} opacity={0.8} />
            <circle r={420 * b} fill="none" stroke="#fff" strokeWidth={2} opacity={1 - b} />
            {Array.from({ length: 60 }).map((_, i) => {
              const ang = random(`pa${i}`) * Math.PI * 2, rr = 120 + random(`pr${i}`) * 480 * b;
              return <circle key={`p${i}`} cx={Math.cos(ang) * rr} cy={Math.sin(ang) * rr} r={2 + random(`ps${i}`) * 4} fill={i % 3 ? OR : "#fff"} opacity={(1 - b) * 0.9 + 0.1} />;
            })}
          </g>
        </svg>
      )}
      <div style={{ position: "relative", transform: `translateY(${-60 * end}px) scale(${(hit ? 1.08 - 0.08 * pr(t, T.hit, 0.4) : 1) * (1 - 0.2 * end)})`, filter: hit ? "drop-shadow(0 0 34px rgba(234,108,45,0.6))" : "none" }}>
        <div style={{ width: (W * STOPS[n]) / 1762, overflow: "hidden" }}><div style={{ width: W }}><Logo width={W} sub={false} /></div></div>
        {n > 0 && n < 4 && <div style={{ position: "absolute", left: (W * STOPS[n]) / 1762 + 14, top: 10, width: 10, height: 150, background: OR, opacity: Math.floor(t * 8) % 2 }} />}
      </div>
      <div style={{ position: "absolute", top: 1060, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: pr(t, T.hit + 0.3, 0.5) }}>
        <span style={{ fontFamily: fonts.sans, fontWeight: 300, fontSize: 62, letterSpacing: "0.55em", color: "#fff", marginRight: "-0.55em", transform: `translateY(${-60 * end}px)` }}>DIGITAL</span>
        <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 40, color: "#fff", borderBottom: `3px solid ${OR}`, paddingBottom: 6, opacity: end, transform: `translateY(${-40 * end}px)` }}>{SITE}</span>
        <span style={{ fontFamily: fonts.sans, fontSize: 32, color: "rgba(255,255,255,0.6)", opacity: end, transform: `translateY(${-40 * end}px)` }}>{HANDLE}</span>
      </div>
      {hit && <AbsoluteFill style={{ background: "#fff", opacity: interpolate(t, [T.hit, T.hit + 0.3], [0.8, 0], clamp) }} />}
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={Math.round(at * 30)} layout="none"><Audio src={staticFile(src)} volume={vol} /></Sequence>
);

export const Reel30Marka: React.FC = () => {
  const t = useT();
  const shake = (h: number) => (t > h && t < h + 0.25 ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 18 * (1 - (t - h) / 0.25) : 0);
  const sh = shake(T.glow) + shake(T.hit);
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <AbsoluteFill style={{ transform: `translate(${sh}px, ${sh * 0.6}px)` }}>
        <Scene from={0} to={T.flat}><SceneBoard /></Scene>
        <Scene from={T.flat} to={T.wire}><SceneFlat /></Scene>
        <Scene from={T.wire} to={T.wipe}><SceneDark /></Scene>
        <Scene from={T.wipe} to={T.web}><SceneWipe /></Scene>
        <Scene from={T.web} to={T.tag}><SceneWeb /></Scene>
        <Scene from={T.tag} to={T.wall}><SceneTag /></Scene>
        <Scene from={T.wall} to={T.orbit}><SceneWall /></Scene>
        <Scene from={T.orbit} to={T.type}><SceneOrbit /></Scene>
        <Scene from={T.type} to={T.END}><SceneType /></Scene>
      </AbsoluteFill>
      <Audio src={staticFile("music30.mp3")} volume={(f) => interpolate(f / 30, [0, 0.3, T.END - 1.5, T.END], [0, 0.55, 0.55, 0], clamp)} />
      <Sfx at={0.5} src="r30_click.mp3" vol={0.4} />
      {penTimes.filter((_, i) => i % 3 === 0).map((pt, i) => <Sfx key={i} at={pt} src="r30_click.mp3" vol={0.18} />)}
      <Sfx at={T.flat - 0.3} src="r30_whoosh.mp3" vol={0.45} />
      <Sfx at={T.glow - 0.05} src="r30_impact.mp3" vol={0.7} />
      <Sfx at={T.wipe} src="r30_whoosh.mp3" vol={0.6} />
      <Sfx at={T.web + 0.3} src="r30_type.mp3" vol={0.35} />
      <Sfx at={T.tag - 0.2} src="r30_whoosh.mp3" vol={0.4} />
      {SERVICES.map((_, i) => <Sfx key={`s${i}`} at={svcAt(i)} src="r30_click.mp3" vol={0.35} />)}
      <Sfx at={T.wall - 0.2} src="r30_whoosh.mp3" vol={0.5} />
      <Sfx at={T.orbit} src="r30_riser.mp3" vol={0.45} />
      <Sfx at={T.type} src="r30_type.mp3" vol={0.5} />
      <Sfx at={T.hit - 0.05} src="r30_impact.mp3" vol={0.8} />
      <Sfx at={T.hit} src="r30_shimmer.mp3" vol={0.5} />
    </AbsoluteFill>
  );
};
