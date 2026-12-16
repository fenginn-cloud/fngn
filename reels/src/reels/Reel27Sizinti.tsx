// Reel 27 — "Diyelim ki bu hafta sitene 100 kişi girdi. Sadece üçü randevu aldı." The site as a leaking pipe:
// visitors flow left→right, four leaks (vague headline, 9-link menu, buried prices, 10-question form) drop them into
// the pit, each leak gets sealed with its fix, the same 100 run again → 12 bookings. Ends with an FNGN offer:
// "we build the leak-free site", "DM'den yaz". Dark navy on leaks, light on fixes; Reel 19 effects (halftone, shake).
// VO = vo27.mp3 (W27/S27), music = music27.mp3.
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S27, VO27_END, W27 } from "./words27";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const useT = () => useCurrentFrame() / 30;
const END = VO27_END + 2.4;
export const REEL27_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W27.find(([x, a]) => x.startsWith(word) && a >= S27[sent] - 0.01); return w ? w[1] : S27[sent]; };

const OR = LOGO_ORANGE, BLUE = "#3d7bff", GREEN = "#2fbf71", NAVY = "#0b1630";
const mono = "'JetBrains Mono', 'SFMono-Regular', Menlo, monospace";

/* ---------- light / dark ---------- */
const LIGHT = [1, 5, 6, 9, 12, 13, 16, 19];
const lightAt = (t: number) => { let si = 0; for (let i = 0; i < S27.length; i++) if (t >= S27[i] - 0.12) si = i; return LIGHT.includes(si) ? 1 : 0; };
const lightK = (t: number) => {
  let si = 0; for (let i = 0; i < S27.length; i++) if (t >= S27[i] - 0.12) si = i;
  const cur = LIGHT.includes(si) ? 1 : 0, prev = si > 0 && LIGHT.includes(si - 1) ? 1 : 0;
  const k = pr(t, S27[si] - 0.12, 0.3);
  return prev + (cur - prev) * k;
};
const Bg: React.FC = () => {
  const t = useT();
  const k = lightK(t);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 0%, #1b3a78 0%, ${NAVY} 55%, #050b19 100%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 0%, #ffffff 0%, #e9eef8 60%, #f6efe8 100%)", opacity: k }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 40% at 90% 100%, rgba(234,108,45,0.22), transparent 70%)" }} />
    </AbsoluteFill>
  );
};
const ink = (k: number) => `rgb(${Math.round(255 - 223 * k)},${Math.round(255 - 220 * k)},${Math.round(255 - 205 * k)})`;
const dim = (k: number) => (k > 0.5 ? "rgba(32,35,50,0.45)" : "rgba(255,255,255,0.45)");

/* ---------- loss model ---------- */
const VX = [300, 480, 660, 840];
type Spill = { leak: number; a: number; n: number; run: number };
const spills = (): Spill[] => [
  ...[40, 25, 20, 12].map((n, i) => ({ leak: i, a: at("Sadece", 0) - 0.6 + i * 0.35, n, run: 0 })),
  { leak: 0, a: at("çıkıp", 4) - 0.2, n: 40, run: 1 },
  { leak: 1, a: at("hiçbirini", 8) - 0.2, n: 25, run: 1 },
  { leak: 2, a: at("düşünüp", 11) - 0.3, n: 20, run: 1 },
  { leak: 3, a: at("kaybettirir.", 15) - 0.2, n: 12, run: 1 },
  ...[30, 22, 20, 16].map((n, i) => ({ leak: i, a: at("tekrar", 17) + i * 0.3, n, run: 2 })),
];
const runAt = (t: number) => (t >= S27[17] - 0.1 ? 2 : t >= S27[3] - 0.1 ? 1 : 0);
const SPILL = 1.1;
const pileAt = (leak: number, t: number) => {
  const r = runAt(t);
  return spills().filter((x) => x.run === r && x.leak === leak).reduce((acc, x) => acc + Math.round(x.n * pr(t, x.a + 0.25, SPILL)), 0);
};
const flowAt = (t: number) => 100 - [0, 1, 2, 3].reduce((a, i) => a + pileAt(i, t), 0);
const introduced = (i: number, t: number) => t >= [at("dört", 2), S27[7], S27[10], S27[14]][i] - 0.1 || (runAt(t) > 0 && t >= [S27[3], S27[7], S27[10], S27[14]][i] - 0.1);
const sealedAt = (i: number) => [S27[5], S27[9], S27[12], S27[16]][i];

/* ---------- big caption ---------- */
const CHUNKS: number[][] = (() => {
  const out: number[][] = [];
  let cur: number[] = [];
  const starts = new Set(S27.map((st) => W27.findIndex(([, a]) => a >= st - 0.01)));
  W27.forEach(([w], i) => {
    if (starts.has(i) && cur.length) { out.push(cur); cur = []; }
    cur.push(i);
    const len = cur.map((j) => W27[j][0].length).reduce((x, y) => x + y + 1, 0);
    if (/[,.:!?"]$/.test(w) || cur.length >= 3 || len > 17) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
const KEY = new Set(["üçü", "Hayır.", "kaçırıyor.", "dört", "sızıntı", "sızıntı:", "Çözüm:", "üç", "\"Serdivan'da", "Randevu", "Dokuz", "hiçbirini", "üçe", "randevuya", "gömülmüş.", "pahalı", "\"Detaylı", "bin", "beş", "yüz", "on", "kaybettirir.", "tek", "saati", "On", "iki", "dört", "kat", "az", "sızıntıya", "biz", "ücretsiz", "baştan"]);
const Caption: React.FC = () => {
  const t = useT();
  let ci = -1;
  for (let k = 0; k < CHUNKS.length; k++) if (t >= W27[CHUNKS[k][0]][1] - 0.06) ci = k;
  if (ci < 0 || t > VO27_END + 0.3) return null;
  const g = CHUNKS[ci];
  const lk = lightK(t);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, display: "flex", flexWrap: "wrap", gap: "0 22px", fontFamily: fonts.display, fontWeight: 800, fontSize: 96, lineHeight: 1.02, letterSpacing: "-0.03em", color: ink(lk) }}>
      {g.map((i) => {
        const on = pr(t, W27[i][1] - 0.05, 0.14);
        const word = W27[i][0].toLocaleUpperCase("tr-TR");
        const key = KEY.has(W27[i][0]);
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 8}px)`, color: key ? (lightAt(t) ? BLUE : OR) : undefined, transform: `translateY(${(1 - on) * 12}px)` }}>{word}</span>;
      })}
    </div>
  );
};

/* ---------- header + counter ---------- */
const Header: React.FC = () => {
  const t = useT();
  const lk = lightK(t);
  const n = flowAt(t);
  const final = t >= at("On", 17) + 0.6 || (runAt(t) === 0 && t >= at("üçü", 0));
  const label = final ? "RANDEVU" : t >= S27[17] - 0.1 ? "YENİDEN · AKIŞTA" : "HÂLÂ SİTEDE";
  const drop = spills().some((x) => t > x.a + 0.25 && t < x.a + 0.25 + SPILL);
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 70, display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 22, color: dim(lk), letterSpacing: "0.08em" }}>
        <span>FNGN DİJİTAL · SIZINTI TESTİ</span><span>ÖRNEK SENARYO</span>
      </div>
      <div style={{ position: "absolute", right: 60, top: 120, textAlign: "right" }}>
        <div style={{ fontFamily: mono, fontSize: 22, color: dim(lk), letterSpacing: "0.08em" }}>{label}</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: "-0.04em", color: final ? OR : drop ? OR : ink(lk), fontVariantNumeric: "tabular-nums" }}>{n}</div>
      </div>
    </>
  );
};

/* ---------- pipe, valves, pit, booked ---------- */
const PIPE_Y = 1190, PIT_TOP = 1330, PIT_BOT = 1690;
const Pipe: React.FC = () => {
  const t = useT();
  const lk = lightK(t);
  const line = lk > 0.5 ? "rgba(32,35,50,0.35)" : "rgba(160,190,255,0.45)";
  const flowDots = [];
  const n = 26;
  for (let i = 0; i < n; i++) {
    const x = 70 + (((i / n) * 960 + t * 190 + random(`f${i}`) * 40) % 960);
    // thin out after open leaks
    let alive = true;
    for (let v = 0; v < 4; v++) if (x > VX[v] && introduced(v, t) && t < sealedAt(v) && random(`k${i}-${v}`) < 0.35) alive = false;
    if (t >= sealedAt(3) && runAt(t) === 1) alive = true;
    if (!alive) continue;
    flowDots.push(<circle key={i} cx={x} cy={PIPE_Y + (random(`y${i}`) - 0.5) * 26} r={8} fill={OR} />);
  }
  // falling particles
  const falling: React.ReactNode[] = [];
  spills().filter((x) => x.run === runAt(t)).forEach((sp, si) => {
    for (let j = 0; j < Math.min(sp.n, 26); j++) {
      const d = random(`d${si}-${j}`) * SPILL;
      const p = (t - sp.a - d) / 0.55;
      if (p <= 0 || p >= 1) continue;
      const x0 = VX[sp.leak] + (random(`x${si}-${j}`) - 0.5) * 30;
      const x = x0 + (random(`v${si}-${j}`) - 0.3) * 120 * p;
      const y = PIPE_Y + 20 + (PIT_BOT - 40 - PIPE_Y) * p * p;
      falling.push(<circle key={`${si}-${j}`} cx={x} cy={y} r={8} fill={OR} />);
    }
  });
  // piles
  const piles = [0, 1, 2, 3].map((v) => {
    const c = pileAt(v, t);
    if (c <= 0) return null;
    const cols = 9, r = 7.5, gap = 17;
    const dots = [];
    for (let k = 0; k < c; k++) {
      const col = k % cols, row = Math.floor(k / cols);
      dots.push(<circle key={k} cx={VX[v] - ((cols - 1) * gap) / 2 + col * gap + (row % 2) * 4} cy={PIT_BOT - 16 - row * 15} r={r} fill={OR} />);
    }
    return (
      <g key={v}>
        {dots}
        <text x={VX[v]} y={PIT_BOT - 30 - Math.ceil(c / 9) * 15} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={34} fill={OR}>-{c}</text>
      </g>
    );
  });
  const booked = flowAtEnd(t);
  const bdots = [];
  for (let k = 0; k < booked; k++) bdots.push(<circle key={k} cx={938 + (k % 3) * 26} cy={PIT_BOT - 18 - Math.floor(k / 3) * 26} r={10} fill={OR} />);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {/* pipe */}
      <rect x={40} y={PIPE_Y - 34} width={1000} height={68} rx={34} fill={lk > 0.5 ? "rgba(32,35,50,0.04)" : "rgba(255,255,255,0.04)"} stroke={line} strokeWidth={3} />
      <circle cx={80} cy={PIPE_Y} r={26} fill="none" stroke={line} strokeWidth={3} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={80} y1={PIPE_Y} x2={80 + Math.cos(t * 6 + k * 1.57) * 22} y2={PIPE_Y + Math.sin(t * 6 + k * 1.57) * 22} stroke={line} strokeWidth={3} />)}
      <text x={60} y={PIPE_Y - 50} fontFamily={mono} fontSize={20} fill={dim(lk)}>ZİYARETÇİLER</text>
      {flowDots}
      {/* valves */}
      {VX.map((x, v) => {
        if (!introduced(v, t)) return null;
        const intro = [at("dört", 2), S27[7], S27[10], S27[14]][v];
        const k = runAt(t) === 0 ? pop(t, intro + v * 0.12, 0.35) : 1;
        const sealed = t >= sealedAt(v) + 0.2 && runAt(t) >= 1;
        const sk = sealed ? pop(t, sealedAt(v) + 0.2, 0.4) : 0;
        const c = sealed ? (lk > 0.5 ? BLUE : "#7fb0ff") : OR;
        const active = !sealed && runAt(t) === 1 && t >= [S27[3], S27[7], S27[10], S27[14]][v] - 0.1;
        return (
          <g key={v} transform={`translate(${x} ${PIPE_Y}) scale(${k})`}>
            <circle r={30} fill="none" stroke={c} strokeWidth={4} opacity={0.9} />
            {active && <circle r={30 + (t * 30) % 22} fill="none" stroke={OR} strokeWidth={3} opacity={1 - ((t * 30) % 22) / 22} />}
            <line x1={-40} x2={40} y1={0} y2={0} stroke={c} strokeWidth={3} />
            <line x1={0} x2={0} y1={-40} y2={40} stroke={c} strokeWidth={3} />
            <circle r={8} fill={c} />
            <text y={66} textAnchor="middle" fontFamily={mono} fontSize={19} fill={c} fontWeight={700}>{sealed ? "KAPANDI" : `SIZINTI ${v + 1}`}</text>
            {sealed && <rect x={-34} y={-6} width={68} height={12} rx={6} fill={c} opacity={sk} />}
          </g>
        );
      })}
      {/* pit */}
      <path d={`M60 ${PIT_TOP} L60 ${PIT_BOT} L880 ${PIT_BOT} L880 ${PIT_TOP}`} fill="none" stroke={line} strokeWidth={3} />
      <text x={78} y={PIT_TOP + 34} fontFamily={mono} fontSize={20} fill={dim(lk)}>ÇIKIP GİDENLER</text>
      <path d={`M910 ${PIT_TOP} L910 ${PIT_BOT} L1030 ${PIT_BOT} L1030 ${PIT_TOP}`} fill={lk > 0.5 ? "rgba(234,108,45,0.06)" : "rgba(234,108,45,0.08)"} stroke={OR} strokeWidth={3} />
      <text x={970} y={PIT_TOP + 34} textAnchor="middle" fontFamily={mono} fontSize={18} fill={OR} fontWeight={700}>RANDEVU</text>
      {piles}
      {bdots}
      {falling}
      <text x={60} y={1790} fontFamily={mono} fontSize={19} fill={dim(lk)}>100 ZİYARETÇİ · TEMSİLİ HESAPLAMA</text>
      <text x={1020} y={1790} textAnchor="end" fontFamily={mono} fontSize={19} fill={dim(lk)}>{HANDLE}</text>
    </svg>
  );
};
// bookings appear once a run's last leak has finished spilling
const flowAtEnd = (t: number) => {
  const r = runAt(t);
  const last = spills().filter((x) => x.run === r).reduce((m, x) => Math.max(m, x.a + 0.25 + SPILL), 0);
  const n = r === 2 ? 12 : 3;
  return Math.round(n * pr(t, last - 0.2, 0.6));
};

/* ---------- site mockup ---------- */
const Site: React.FC = () => {
  const t = useT();
  const fixed = (i: number) => t >= sealedAt(i) + 0.15;
  const h1 = fixed(0);
  const btn = t >= at("Randevu", 6) - 0.1;
  const nav3 = fixed(1);
  const price = t >= at("\"Detaylı", 12) - 0.1;
  const navHot = t >= S27[7] - 0.1 && t < S27[9];
  const heroHot = t >= S27[3] - 0.1 && t < S27[5];
  const priceHot = t >= S27[10] - 0.1 && t < S27[12];
  const count = t >= at("üç", 4) && t < at("çıkıp", 4) + 0.3 ? Math.max(0, 3 - Math.floor((t - at("üç", 4)) / 0.9)) : -1;
  const links9 = ["Anasayfa", "Hakkımızda", "Galeri", "Blog", "Ekip", "Referanslar", "SSS", "Kampanyalar", "İletişim"];
  const shown9 = t < S27[7] ? 9 : Math.min(9, 4 + Math.floor(Math.max(0, t - at("anasayfa,", 7)) / 0.45) + 0);
  const k = pop(t, 0.1, 0.5);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 610, height: 430, borderRadius: 26, background: "#fff", overflow: "hidden", transform: `scale(${0.92 + 0.08 * k})`, opacity: k, boxShadow: "0 40px 80px -30px rgba(0,0,0,0.55)" }}>
      <div style={{ height: 44, background: "#eef0f4", display: "flex", alignItems: "center", gap: 9, padding: "0 18px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}<span style={{ marginLeft: 12, fontFamily: mono, fontSize: 19, color: "#8a8f9c" }}>yerinde-oto-temizlik.com</span></div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 24px", borderBottom: "2px solid #f0f0f0", outline: navHot ? `4px solid ${OR}` : "none", outlineOffset: -4 }}>
        <b style={{ fontFamily: fonts.sans, fontSize: 21, color: NAVY, marginRight: "auto" }}>PARLAK OTO</b>
        {nav3 ? (
          <>{["Hizmetler", "Fiyatlar"].map((l) => <span key={l} style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 19, color: "#555" }}>{l}</span>)}<span style={{ padding: "7px 16px", borderRadius: 999, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 18 }}>Randevu</span></>
        ) : (
          links9.slice(0, shown9).map((l) => <span key={l} style={{ fontFamily: fonts.sans, fontSize: 13.5, color: "#666" }}>{l}</span>)
        )}
      </div>
      <div style={{ display: "flex", padding: "26px 24px 0", gap: 20, position: "relative" }}>
        <div style={{ flex: 1, outline: heroHot ? `4px solid ${OR}` : "none", outlineOffset: 8, borderRadius: 8 }}>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: h1 ? 40 : 54, lineHeight: 1.05, color: NAVY }}>{h1 ? <>Serdivan&apos;da yerinde<br /><span style={{ color: BLUE }}>oto detaylı temizlik</span></> : "Hoş geldiniz."}</div>
          {!h1 && <div style={{ marginTop: 16 }}>{[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 10, width: `${w * 100}%`, borderRadius: 5, background: "#eceef2", marginTop: 10 }} />)}</div>}
          {price && <div style={{ marginTop: 14, display: "inline-block", padding: "8px 16px", borderRadius: 999, border: `3px solid ${BLUE}`, fontFamily: fonts.sans, fontWeight: 800, fontSize: 21, color: BLUE, transform: `scale(${pop(t, at("\"Detaylı", 12) - 0.1, 0.35)})`, transformOrigin: "0 50%" }}>Detaylı temizlik · ₺1.500&apos;den</div>}
          {btn && <div style={{ marginTop: 16, width: 230, padding: "13px 0", borderRadius: 14, background: OR, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 22, transform: `scale(${pop(t, at("Randevu", 6) - 0.1, 0.35)})`, transformOrigin: "0 50%" }}>Randevu al →</div>}
        </div>
        <svg width={250} height={190} viewBox="0 0 250 190" style={{ borderRadius: 16, background: "#e9eef6", flexShrink: 0 }}>
          <path d="M30 130 Q40 95 80 90 L110 65 Q125 55 150 55 L180 58 Q200 62 210 90 Q228 95 228 120 L228 135 L30 135 Z" fill="#9fb3cc" />
          <circle cx="75" cy="138" r="20" fill="#41506a" /><circle cx="190" cy="138" r="20" fill="#41506a" />
          <path d="M115 72 L148 64 L175 66 L190 90 L108 90 Z" fill="#dfe8f3" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 50} 40 l6 -12 l6 12 l-6 12 z`} fill="#fff" opacity={0.9} />)}
        </svg>
        {count >= 0 && <div style={{ position: "absolute", right: 120, top: 70, width: 110, height: 110, borderRadius: 55, background: NAVY, border: `6px solid ${OR}`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 60 }}>{count}</div>}
      </div>
      {t >= S27[10] - 0.1 && (
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 18, display: "flex", gap: 12, alignItems: "center", outline: priceHot ? `4px solid ${OR}` : "none", outlineOffset: 6, borderRadius: 10 }}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ flex: 1, height: 52, borderRadius: 10, background: "#f1f3f7" }} />)}
          <span style={{ padding: "8px 12px", borderRadius: 8, background: price ? "#e8f8ef" : "#fff1e9", fontFamily: mono, fontSize: 16, color: price ? GREEN : OR, fontWeight: 700, whiteSpace: "nowrap" }}>{price ? "FİYAT ÜSTTE ✓" : "FİYATLAR → SAYFA 4"}</span>
        </div>
      )}
      {t >= at("pahalı", 11) - 0.1 && t < S27[12] && <div style={{ position: "absolute", left: 330, top: 120, padding: "14px 26px", borderRadius: 18, background: OR, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 44, transform: `scale(${pop(t, at("pahalı", 11) - 0.1, 0.3)}) rotate(-6deg)` }}>₺₺₺?</div>}
      {t >= at("Seçenek", 8) && t < S27[9] && <CursorWander t={t} />}
    </div>
  );
};
const CursorWander: React.FC<{ t: number }> = ({ t }) => (
  <svg width="44" height="44" viewBox="0 0 24 24" style={{ position: "absolute", left: 480 + Math.sin(t * 3.1) * 220, top: 60 + Math.cos(t * 2.3) * 14, filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    <path d="M4 2 L4 20 L9 15.5 L12.5 22 L15.5 20.6 L12.2 14.3 L19 14 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

/* booking form: 10 questions → one tap */
const Booking: React.FC = () => {
  const t = useT();
  const one = t >= sealedAt(3) + 0.15;
  const qs = ["Ad", "Soyad", "Telefon", "E-posta", "Adres", "Araç markası", "Model", "Yıl", "Renk", "Not"];
  const pick = t >= at("saati", 16);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 610, height: 430, borderRadius: 26, background: "#fff", overflow: "hidden", boxShadow: "0 40px 80px -30px rgba(0,0,0,0.55)", transform: `scale(${0.94 + 0.06 * pop(t, S27[14], 0.4)})` }}>
      <div style={{ height: 44, background: "#eef0f4", display: "flex", alignItems: "center", gap: 9, padding: "0 18px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}<span style={{ marginLeft: 12, fontFamily: mono, fontSize: 19, color: "#8a8f9c" }}>yerinde-oto-temizlik.com/randevu</span></div>
      <div style={{ padding: "22px 28px" }}>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 34, color: NAVY }}>Randevu al</div>
        {!one ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px", marginTop: 14 }}>
            {qs.map((q, i) => (
              <div key={q} style={{ height: 50, borderRadius: 10, border: "2px solid #e6e8ee", padding: "0 14px", display: "flex", alignItems: "center", fontFamily: fonts.sans, fontSize: 19, color: "#9aa0ad", opacity: pr(t, at("on", 14) + i * 0.06, 0.2) }}>
                {q}{i === 9 && <span style={{ marginLeft: "auto", fontFamily: mono, fontSize: 15, color: OR, fontWeight: 700 }}>10 SORU</span>}
              </div>
            ))}
          </div>
        ) : (
          <>
            <div style={{ fontFamily: fonts.sans, fontSize: 21, color: "#7a8090", marginTop: 6 }}>Cumartesi · uygun saatler</div>
            <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
              {["10:00", "11:30", "14:00", "16:30"].map((h, i) => (
                <div key={h} style={{ flex: 1, padding: "20px 0", borderRadius: 16, textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 28, border: `3px solid ${pick && i === 1 ? BLUE : "#e6e8ee"}`, background: pick && i === 1 ? BLUE : "#fff", color: pick && i === 1 ? "#fff" : NAVY }}>{h}</div>
              ))}
            </div>
            <div style={{ marginTop: 26, padding: "20px 0", borderRadius: 16, background: OR, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 28, opacity: pick ? 1 : 0.4 }}>Tek dokunuşla randevu al →</div>
            <div style={{ marginTop: 12, textAlign: "center", fontFamily: fonts.sans, fontSize: 19, color: "#9aa0ad", opacity: pr(t, at("gerisini", 16), 0.3) }}>Araç bilgilerini randevudan sonra soruyoruz</div>
          </>
        )}
      </div>
    </div>
  );
};

/* CTA: we build the leak-free site */
const Offer: React.FC = () => {
  const t = useT();
  const items: [string, string][] = [["Net başlık: ne iş, hangi bölge", "net"], ["Sade menü: 3 bağlantı", "sade"], ["Görünür başlangıç fiyatı", "görünür"], ["Tek dokunuşla randevu", "tek"]];
  const dm = at("DM'den", 21);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 600, borderRadius: 28, background: "#fff", padding: "30px 34px", boxShadow: "0 40px 80px -30px rgba(0,0,0,0.6)", transform: `scale(${pop(t, S27[20], 0.45)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ padding: "6px 14px", borderRadius: 10, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 22 }}>FNGN</span>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 36, color: NAVY }}>Sızıntısız web sitesi</span>
      </div>
      {t < dm ? items.map(([l, w], i) => {
        const k = pr(t, at(w, 20) - 0.1, 0.25);
        return (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20, opacity: 0.35 + 0.65 * k }}>
            <span style={{ width: 40, height: 40, borderRadius: 20, background: k > 0.5 ? GREEN : "#e6e8ee", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, transform: `scale(${0.7 + 0.3 * k})` }}>✓</span>
            <span style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 32, color: NAVY }}>{l}</span>
          </div>
        );
      }) : (
        <>
          <div style={{ marginTop: 22, display: "flex", gap: 14, alignItems: "flex-end", transform: `scale(${pop(t, dm, 0.35)})`, transformOrigin: "100% 100%", justifyContent: "flex-end" }}>
            <div style={{ padding: "18px 30px", borderRadius: "26px 26px 6px 26px", background: `linear-gradient(135deg, #7b3fe4, ${OR})`, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 34 }}>Merhaba, siteme bakar mısınız? 👋</div>
          </div>
          <div style={{ marginTop: 14, display: "flex", gap: 14, alignItems: "flex-end", opacity: pr(t, at("siteni", 21), 0.3) }}>
            <div style={{ padding: "18px 24px", borderRadius: "26px 26px 26px 6px", background: "#eef0f4", fontFamily: fonts.sans, fontSize: 27, lineHeight: 1.35, color: NAVY }}>
              🔍 Siteni ücretsiz inceleyelim<br />
              <span style={{ opacity: pr(t, at("yeni", 21), 0.3) }}>🛠 İstersen yeni siteni <b>baştan biz yapalım</b></span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

/* halftone transition */
const Halftone: React.FC<{ at: number; light: boolean }> = ({ at: a, light }) => {
  const t = useT();
  const k = interpolate(t, [a - 0.2, a, a + 0.2], [0, 1, 0], clamp);
  if (k <= 0) return null;
  const dots = [];
  for (let y = 0; y < 1920; y += 60) for (let x = 0; x < 1080; x += 60) {
    const d = Math.hypot(x - 540, y - 960) / 1100;
    dots.push(<circle key={`${x}-${y}`} cx={x + ((y / 60) % 2) * 30} cy={y} r={Math.max(0, 44 * k - d * 18)} fill={light ? "#ffffff" : NAVY} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{dots}</svg>;
};

export const Reel27Sizinti: React.FC = () => {
  const t = useT();
  const endA = VO27_END + 0.4;
  const hit = spills().find((x) => x.run === 1 && t > x.a + 0.25 && t < x.a + 0.5);
  const shake = hit ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 16 : 0;
  const booking = t >= S27[14] - 0.1 && t < S27[17] - 0.1;
  const offer = t >= S27[20] - 0.1;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA, 0.4), transform: `translateX(${shake}px)` }}>
        <Header />
        {offer ? <Offer /> : booking ? <Booking /> : <Site />}
        <Pipe />
        <Caption />
      </AbsoluteFill>
      {[3, 7, 10, 14, 17, 20].map((i) => <Halftone key={i} at={S27[i] - 0.1} light={false} />)}
      {t > endA + 0.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: pr(t, endA + 0.4, 0.5) }}><Logo width={480} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: "#fff" }}>{HANDLE}</span><span style={{ fontFamily: mono, fontSize: 24, color: "rgba(255,255,255,0.6)" }}>DM’den yazın</span></div>}
      <Audio src={staticFile("music27.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1.2, END], [0, 0.14, 0.14, 0], clamp)} />
      <Audio src={staticFile("vo27.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
