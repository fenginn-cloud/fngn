// Reel 17 — "Çoğu ajans sana sadece reklam yapar. Biz bütün sistemi kurarız." (agency promo, text on the beat)
// Timed 1:1 to the reference's cuts (seconds = song time; music17.mp3 is the reference's own track).
// Yellow look → FNGN orange; every visual is drawn here or reuses our own earlier reel assets.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Img, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, SITE, fonts, s } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.2) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pio = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
// Turkish-VO version: the scenes keep their design times; WARP maps real time → design time so each scene
// stretches to its spoken line (knots: [real, design]).
const WarpCtx = createContext(false);
const KNOTS: [number, number][] = [[0.00, 0.00], [0.15, 0.15], [2.93, 1.90], [6.16, 3.90], [6.51, 4.45], [7.30, 5.40], [8.54, 6.05], [9.63, 6.95], [10.96, 7.75], [11.51, 8.85], [11.71, 9.05], [13.06, 9.85], [14.79, 11.20], [15.14, 11.65], [17.31, 13.70], [17.61, 13.85], [20.17, 15.40], [20.57, 15.75], [21.82, 17.30], [24.11, 18.25], [24.41, 18.45], [24.91, 19.00], [25.97, 19.95], [27.27, 21.85], [29.25, 22.90], [29.55, 23.40], [31.69, 24.25], [32.99, 24.85]];
const warp = (r: number) => interpolate(r, KNOTS.map((k) => k[0]), KNOTS.map((k) => k[1]), clamp);
const useT = () => {
  const f = useCurrentFrame() / 30;
  return useContext(WarpCtx) ? warp(f) : f;
};
const END = 24.85;
export const REEL17_FRAMES = s(END);
const END_TR = 32.99;
export const REEL17TR_FRAMES = s(END_TR);

const OR = LOGO_ORANGE, INK = "#111", CREAM = "#FFF7EF";

/* glowing light background (orange instead of the reference's yellow) */
const Light: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const t = useT();
  const a = 20 + Math.sin(t * 0.8) * 6;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${a}% 8%, rgba(255,140,40,0.85), transparent 45%), radial-gradient(ellipse at ${100 - a}% 96%, rgba(255,110,10,0.95), transparent 50%), ${CREAM}`, overflow: "hidden" }}>
      {children}
    </AbsoluteFill>
  );
};
const Dark: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% ${108 + Math.sin(t) * 4}%, rgba(255,110,10,0.9), rgba(120,40,0,0.5) 30%, transparent 55%), radial-gradient(ellipse at 80% 0%, rgba(255,120,20,0.18), transparent 40%), #050505`, overflow: "hidden" }}>
      {children}
    </AbsoluteFill>
  );
};
const blurIn = (t: number, a: number, d = 0.18) => ({ opacity: pr(t, a, d), filter: `blur(${(1 - pr(t, a, d)) * 14}px)` });

/* typewriter with caret */
const Typing: React.FC<{ text: string; a: number; b: number; style?: React.CSSProperties }> = ({ text, a, b, style }) => {
  const t = useT();
  const n = Math.round(interpolate(t, [a, b], [0, text.length], clamp));
  return <span style={style}>{text.slice(0, n)}<span style={{ opacity: Math.floor(t * 4) % 2 ? 1 : 0, fontWeight: 300 }}>|</span></span>;
};

/* ---------- 1. Çoğu ajans sana [🔊] reklam satar. (0 – 1.85) ---------- */
const S1: React.FC = () => {
  const t = useT();
  const shift = interpolate(t, [0.75, 0.95], [0, 1], clamp);
  return (
    <Light>
      <div style={{ position: "absolute", top: 880, left: 0, right: 0, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 84, color: INK, letterSpacing: "-0.03em" }}>
        {shift < 1 ? (
          <span style={{ opacity: 1 - shift, filter: `blur(${shift * 12}px)` }}>
            <span style={blurIn(t, 0.15)}>Çoğu </span><span style={blurIn(t, 0.33)}>ajans</span>
          </span>
        ) : (
          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "10px 22px", maxWidth: 900 }}>
            <span style={blurIn(t, 0.85)}>sana sadece</span>
            <span style={{ width: 110, height: 110, borderRadius: 28, background: INK, display: "inline-flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, 1.1)}) rotate(${(1 - pop(t, 1.1)) * -30}deg)` }}>
              <svg width={60} height={60} viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6L7 10H3z" fill={OR} /><path d="M16 8.5c1.2 1 1.2 6 0 7M18.5 6c2.4 2.2 2.4 9.8 0 12" stroke={OR} strokeWidth={1.8} fill="none" strokeLinecap="round" /></svg>
            </span>
            <span style={blurIn(t, 1.25)}>reklam yapar.</span>
          </span>
        )}
      </div>
    </Light>
  );
};

/* ---------- 2. Biz sistemi kurarız + growth card (1.85 – 4.3) ---------- */
const S2: React.FC = () => {
  const t = useT();
  const slide = interpolate(t, [1.85, 2.75], [700, -900], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const card = interpolate(t, [2.6, 3.0], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const pct = Math.round(interpolate(t, [2.8, 3.9], [0, 27], { ...clamp, easing: Easing.out(Easing.quad) }));
  const line = interpolate(t, [2.8, 3.9], [0, 1], clamp);
  return (
    <Light>
      {t < 2.8 && <div style={{ position: "absolute", top: 860, left: slide, whiteSpace: "nowrap", fontFamily: fonts.display, fontWeight: 700, fontSize: 150, color: INK, letterSpacing: "-0.04em", filter: `blur(${Math.abs(interpolate(t, [1.85, 2.3, 2.75], [10, 0, 10], clamp))}px)` }}>Biz bütün sistemi kurarız</div>}
      <div style={{ position: "absolute", left: 540, top: 960, width: 760, height: 520, transform: `translate(-50%,-50%) scale(${0.6 + card * 0.4}) translateX(${(1 - card) * 500}px)`, opacity: card, borderRadius: 44, background: "#0b0b0b", padding: "50px 54px", boxShadow: "0 50px 120px -30px rgba(0,0,0,0.6)" }}>
        <div style={{ fontFamily: fonts.sans, fontSize: 30, color: "#a5a5a5" }}>Dönüşüm oranı</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 6 }}>
          <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 104, color: "#fff" }}>%{pct}</span>
          <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: OR }}>▲ {(pct * 0.47).toFixed(1)}%</span>
        </div>
        <svg width={652} height={150} style={{ marginTop: 6 }}>
          <path d="M0 140 C 120 130, 200 120, 300 95 S 480 60, 652 20" stroke={OR} strokeWidth={5} fill="none" strokeDasharray={760} strokeDashoffset={760 * (1 - line)} />
        </svg>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-end", height: 70 }}>
          {[0.5, 0.8, 0.6, 1, 0.75].map((h, i) => <div key={i} style={{ width: 22, height: 70 * h * pr(t, 3.0 + i * 0.08, 0.3), borderRadius: 8, background: OR }} />)}
          <span style={{ marginLeft: 20, fontFamily: fonts.sans, fontSize: 24, color: "#8a8a8a" }}>Haftalık büyüme</span>
        </div>
      </div>
    </Light>
  );
};

/* ---------- 3. pills: Reklam · Huni · Web sitesi · Takip (4.3 – 8.85) ---------- */
const THUMBS = ["ref/ink15a.png", "ref/sil16_pair.png", "ref/still09.png", "ref/ink15b.png", "ref/sil16_hand.png"];
const Pill: React.FC<{ label: string; on: number; light?: boolean; search?: boolean; typed?: number; size?: number }> = ({ label, on, light, search, typed = 1, size = 96 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.3, padding: `${size * 0.22}px ${size * 0.5}px`, borderRadius: 999, background: light ? `linear-gradient(180deg,#fff,#ffe6cc)` : "rgba(18,18,18,0.82)", border: `${size * 0.04}px solid ${light ? OR : "rgba(255,255,255,0.55)"}`, boxShadow: light ? `0 0 40px rgba(255,120,20,0.6)` : "inset 0 0 30px rgba(255,255,255,0.08)", backdropFilter: "blur(6px)", opacity: on, transform: `scale(${0.85 + on * 0.15})`, whiteSpace: "nowrap" }}>
    <span style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: size, color: light ? INK : "#fff", letterSpacing: "-0.03em" }}>{label.slice(0, Math.round(label.length * typed))}</span>
    {search && <span style={{ width: size * 1.05, height: size * 1.05, borderRadius: 999, background: INK, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke={OR} strokeWidth="2.6" fill="none" /><path d="M15 15l5.5 5.5" stroke={OR} strokeWidth="2.6" strokeLinecap="round" /></svg>
    </span>}
  </div>
);
const S3: React.FC = () => {
  const t = useT();
  const items: { label: string; a: number; b: number; light?: boolean; search?: boolean }[] = [
    { label: "Reklam", a: 4.4, b: 5.35 },
    { label: "Satış sayfası", a: 5.35, b: 6.0 },
    { label: "Web sitesi", a: 6.0, b: 6.85, light: true, search: true },
    { label: "Müşteri takibi", a: 6.9, b: 7.75 },
  ];
  const row = t >= 7.8;
  return (
    <Dark>
      {/* flying ad creatives around "Reklam" */}
      {t < 5.6 && THUMBS.map((src, i) => {
        const k = interpolate(t, [4.3 + i * 0.07, 5.3 + i * 0.05], [0, 1], clamp);
        const y = interpolate(k, [0, 1], [1700, -300]) + i * 90;
        return <Img key={i} src={staticFile(src)} style={{ position: "absolute", left: 300 + ((i * 173) % 360), top: y, width: 300, height: 380, objectFit: "cover", borderRadius: 14, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", transform: `rotate(${(i % 2 ? 1 : -1) * 6}deg)`, filter: `blur(${Math.abs(0.5 - k) * 6}px)` }} />;
      })}
      {!row && items.map((it, i) => {
        if (t < it.a - 0.1 || t >= it.b) return null;
        const x = interpolate(t, [it.a - 0.1, it.a + 0.15, it.b - 0.15, it.b], [700, 0, 0, -700], { ...clamp, easing: Easing.inOut(Easing.cubic) });
        const typed = it.search ? interpolate(t, [it.a + 0.1, it.a + 0.55], [0, 1], clamp) : 1;
        return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 870, display: "flex", justifyContent: "center", transform: `translateX(${x}px)`, filter: `blur(${Math.min(12, Math.abs(x) / 40)}px)` }}><Pill label={it.label} on={1} light={it.light} search={it.search} typed={typed} /></div>;
      })}
      {row && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", gap: 18, transform: `scale(${interpolate(t, [7.8, 8.7], [1.25, 1], clamp)})` }}>
          {items.map((it, i) => <Pill key={i} label={it.label} on={pr(t, 7.8 + i * 0.06)} light={it.light} search={it.search} size={36} />)}
        </div>
      )}
      {row && <Img src={staticFile(THUMBS[1])} style={{ position: "absolute", left: 30, top: 700, width: 190, height: 250, objectFit: "cover", borderRadius: 10, opacity: pr(t, 7.85) }} />}
    </Dark>
  );
};

/* ---------- 4. Bağlantılı · Tek parça gibi çalışmak için kuruldu. (8.85 – 11.4) ---------- */
const S4: React.FC = () => {
  const t = useT();
  const flash = interpolate(t, [8.8, 8.9, 9.05], [0, 1, 0], clamp);
  const words = ["Tek", "bir", "sistem", "gibi", "çalışır."];
  const wa = [9.85, 10.1, 10.3, 10.5, 10.7];
  return (
    <Light>
      {t < 9.75 && <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", transform: `scale(${pop(t, 9.05, 0.35)})` }}><Pill label="Birbirine bağlı" on={1} light size={96} /></div>}
      {t >= 9.8 && <div style={{ position: "absolute", left: 90, right: 90, top: 880, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 88, color: INK, letterSpacing: "-0.03em" }}>
        {words.map((x, i) => <span key={i} style={blurIn(t, wa[i], 0.14)}>{x} </span>)}
      </div>}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </Light>
  );
};

/* ---------- 5. site mockup: Hiçbir şey tek başına çalışmaz. (11.4 – 13.8) ---------- */
const S5: React.FC = () => {
  const t = useT();
  const inn = interpolate(t, [11.35, 11.8], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const scroll = interpolate(t, [11.8, 13.7], [0, -420], clamp);
  return (
    <Light>
      <div style={{ position: "absolute", left: 100, top: 470, fontFamily: fonts.display, fontWeight: 700, fontSize: 84, color: INK, transform: "skewX(-8deg)", lineHeight: 1.1, ...blurIn(t, 11.65) }}>Hiçbir parça<br /><span style={{ fontWeight: 500 }}>{t > 12.0 ? "kendi başına" : ""}</span></div>
      <div style={{ position: "absolute", left: 540, top: 1060, width: 840, height: 560, transform: `translate(-50%,-50%) translateX(${inn * 900}px) rotate(${inn * 8}deg)`, borderRadius: 26, overflow: "hidden", background: "#0b0b0b", boxShadow: "0 40px 100px -20px rgba(0,0,0,0.5)", border: "2px solid rgba(0,0,0,0.6)" }}>
        <div style={{ height: 44, background: "#1a1a1a", display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
          <span style={{ marginLeft: 16, fontFamily: fonts.sans, fontSize: 20, color: "#888" }}>{SITE}</span>
        </div>
        <Img src={staticFile("site/fngn-mobile-tr.jpg")} style={{ width: 840, transform: `translateY(${scroll}px)` }} />
      </div>
      <svg width={180} height={180} viewBox="0 0 24 24" style={{ position: "absolute", left: 120, top: 1240, transform: `scale(${pop(t, 11.9)}) rotate(${Math.sin(t * 3) * 8}deg)` }}><circle cx="10" cy="10" r="6.5" stroke={OR} strokeWidth="2.4" fill="none" /><path d="M15 15l5.5 5.5" stroke={OR} strokeWidth="2.6" strokeLinecap="round" /></svg>
      <div style={{ position: "absolute", right: 110, top: 1400, fontFamily: fonts.display, fontWeight: 500, fontSize: 80, color: INK, transform: "skewX(-8deg)", ...blurIn(t, 12.5) }}>bırakılmaz.</div>
    </Light>
  );
};

/* ---------- 6. photo carousel: Hiçbir şey tahmine kalmaz. (13.8 – 15.5) ---------- */
const S6: React.FC = () => {
  const t = useT();
  const pics = ["ref/sil16_hand.png", "ref/ink15b.png", "ref/still09.png", "ref/ink15a.png", "ref/sil16_pair.png"];
  const x = interpolate(t, [13.8, 15.45], [800, -1700], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <Light>
      <div style={{ position: "absolute", left: 80, top: 700, fontFamily: fonts.display, fontWeight: 700, fontSize: 84, color: INK, transform: "skewX(-8deg)", ...blurIn(t, 13.85) }}>Her adım planlı.</div>
      <div style={{ position: "absolute", top: 860, left: x, display: "flex", gap: 40 }}>
        {pics.map((p, i) => (
          <div key={i} style={{ width: 460, height: 380, borderRadius: 14, overflow: "hidden", border: "8px solid #111", background: "#111", transform: `rotate(${(i % 2 ? 1 : -1) * 2}deg)` }}>
            <Img src={staticFile(p)} style={{ width: "100%", height: 300, objectFit: "cover" }} />
            <div style={{ height: 64, background: "#111", fontFamily: fonts.sans, fontWeight: 600, fontSize: 22, color: "#fff", padding: "10px 14px" }}>FNGN · <span style={{ color: OR }}>Proje {i + 1}</span></div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 90, top: 1330, fontFamily: fonts.display, fontWeight: 700, fontSize: 96, color: INK, transform: "skewX(-8deg)", ...blurIn(t, 14.6) }}>Tahmine yer yok.</div>
    </Light>
  );
};

/* ---------- 7. dark: Bu teori değil + data rows (15.5 – 18.3) ---------- */
const ROWS = [["Sonuç", "Maliyet", "Bütçe", "Harcanan"], ["3.054", "₺19,97", "₺3.500", "₺21.049"], ["412", "₺8,40", "₺1.200", "₺3.461"], ["1.278", "₺12,10", "₺2.000", "₺15.464"], ["96", "₺31,50", "₺800", "₺3.024"]];
const S7: React.FC = () => {
  const t = useT();
  const zoom = interpolate(t, [15.6, 18.2], [1, 1.35], clamp);
  return (
    <Dark>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 78, color: "#fff", transform: `scale(${zoom * 0.95})`, ...blurIn(t, 15.75) }}>
        Bu <span style={{ fontFamily: fonts.serif, fontStyle: "italic", color: OR }}>teori</span> değil
      </div>
      <div style={{ position: "absolute", left: 540, top: 1060, transform: `translate(-50%,-50%) scale(${zoom})`, display: "flex", flexDirection: "column", gap: 12 }}>
        {Array.from({ length: 6 }).map((_, r) => {
          const row = ROWS[r % ROWS.length];
          const k = pop(t, 15.8 + r * 0.12, 0.3);
          const hi = r === 2;
          return (
            <div key={r} style={{ width: hi ? 720 : 640 - Math.abs(r - 2) * 30, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, padding: "18px 22px", borderRadius: 10, background: hi ? "#fff" : `rgba(255,255,255,${0.75 - Math.abs(r - 2) * 0.12})`, transform: `scale(${k}) translateY(${(1 - k) * 40}px)`, boxShadow: hi ? "0 20px 60px rgba(255,120,20,0.45)" : "none" }}>
              {row.map((c, j) => <span key={j} style={{ fontFamily: fonts.sans, fontWeight: r % ROWS.length === 0 ? 600 : 500, fontSize: 22, color: j === 1 && hi ? OR : INK }}>{c}</span>)}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1460, textAlign: "center", fontFamily: fonts.sans, fontSize: 44, color: "#eee", ...blurIn(t, 17.3) }}>Her liranın karşılığını görürsün.</div>
    </Dark>
  );
};

/* ---------- 8. Büyüme şansa bırakılmaz. (18.3 – 20.15) ---------- */
const S8: React.FC = () => {
  const t = useT();
  const shrink = interpolate(t, [19.0, 19.3], [1, 0.5], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 10%, rgba(255,120,20,0.25), transparent 40%), #050505" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 150 * shrink, color: "#fff", letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>
        {t < 19.0 ? <Typing text="Büyümen" a={18.45} b={18.9} /> : <Typing text="Büyümen şansa kalmaz." a={19.0} b={19.9} />}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 9. logo reveal + Pazarlamanı yönetmiyoruz. Büyüme sistemini kuruyoruz. (20.15 – END) ---------- */
const S9: React.FC = () => {
  const t = useT();
  const logo = pr(t, 20.3, 0.4) * (1 - pr(t, 21.55, 0.25));
  const sweep = interpolate(t, [20.4, 21.4], [-40, 140], clamp);
  return (
    <Light>
      <div style={{ position: "absolute", left: 540, top: 960, transform: `translate(-50%,-50%) scale(${0.9 + logo * 0.1})`, opacity: logo, WebkitMaskImage: `linear-gradient(100deg, #000 ${sweep - 40}%, rgba(0,0,0,0.35) ${sweep}%, #000 ${sweep + 40}%)` }}>
        <Logo width={640} color={LOGO_NAVY} />
      </div>
      {t >= 21.8 && t < 23.3 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 900, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 80, color: INK, letterSpacing: "-0.02em" }}>
          <Typing text="Sadece reklamını yönetmiyoruz." a={21.85} b={22.75} />
        </div>
      )}
      {t >= 23.3 && (
        <div style={{ position: "absolute", left: 40, right: 40, top: 840, textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 92, color: INK, letterSpacing: "-0.03em", lineHeight: 1.15 }}>
          <Typing text="Markanı büyütecek sistemi kuruyoruz." a={23.4} b={24.2} />
          <div style={{ marginTop: 40, fontFamily: fonts.sans, fontWeight: 500, fontSize: 32, color: "#6a4a30", opacity: pr(t, 24.25, 0.3) }}>{HANDLE}</div>
        </div>
      )}
    </Light>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill>{children}</AbsoluteFill>;
};
const Glitch: React.FC = () => {
  const t = useT();
  const on = (t > 8.75 && t < 8.9) || (t > 15.4 && t < 15.55) || (t > 20.05 && t < 20.2);
  if (!on) return null;
  return <AbsoluteFill style={{ background: random(`g${Math.floor(t * 30)}`) > 0.5 ? "#fff" : "#000", opacity: 0.5, mixBlendMode: "difference" }} />;
};

const Scenes: React.FC = () => (
  <>
    <Scene from={0} to={1.85}><S1 /></Scene>
    <Scene from={1.85} to={4.3}><S2 /></Scene>
    <Scene from={4.3} to={8.85}><S3 /></Scene>
    <Scene from={8.85} to={11.4}><S4 /></Scene>
    <Scene from={11.4} to={13.8}><S5 /></Scene>
    <Scene from={13.8} to={15.5}><S6 /></Scene>
    <Scene from={15.5} to={18.3}><S7 /></Scene>
    <Scene from={18.3} to={20.15}><S8 /></Scene>
    <Scene from={20.15} to={END}><S9 /></Scene>
    <Glitch />
  </>
);
/* Turkish voiceover version: the reference's own instrumental (English voice removed, music17inst.mp3) and the
   Turkish VO (vo17b.mp3, each line placed at the timing of the reference's English line) */
export const Reel17ImparatorlukTR: React.FC = () => (
  <WarpCtx.Provider value>
    <AbsoluteFill style={{ background: "#000" }}>
      <Scenes />
      <Audio src={staticFile("music17c.mp3")} volume={(f) => 0.8 * interpolate(f / 30, [0, END_TR - 0.8, END_TR], [1, 1, 0], clamp)} />
      <Audio src={staticFile("vo17c.mp3")} volume={1.25} />
    </AbsoluteFill>
  </WarpCtx.Provider>
);

export const Reel17Imparatorluk: React.FC<{ music?: boolean }> = ({ music = true }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={1.85}><S1 /></Scene>
    <Scene from={1.85} to={4.3}><S2 /></Scene>
    <Scene from={4.3} to={8.85}><S3 /></Scene>
    <Scene from={8.85} to={11.4}><S4 /></Scene>
    <Scene from={11.4} to={13.8}><S5 /></Scene>
    <Scene from={13.8} to={15.5}><S6 /></Scene>
    <Scene from={15.5} to={18.3}><S7 /></Scene>
    <Scene from={18.3} to={20.15}><S8 /></Scene>
    <Scene from={20.15} to={END}><S9 /></Scene>
    <Glitch />
    {music && <Audio src={staticFile("music17.mp3")} volume={(f) => interpolate(f / 30, [END - 0.5, END], [1, 0], clamp)} />}
  </AbsoluteFill>
);
export const Reel17ImparatorlukSessiz: React.FC = () => <Reel17Imparatorluk music={false} />;
