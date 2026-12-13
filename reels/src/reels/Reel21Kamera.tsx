// Reel 21 — "Sitende bir güvenlik kamerası var, sadece hiç açmadın." (Microsoft Clarity: session recordings,
// rage clicks, heatmaps, AI referrals). Same light paper style as Reel 19/20, no presenter. Example business: an auto
// repair shop in Sakarya. VO = vo21.mp3 (W21 word times, S21 sentence starts), music = music21.mp3.
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S21, VO21_END, W21 } from "./words21";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pio = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const useT = () => useCurrentFrame() / 30;
const END = VO21_END;
export const REEL21_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W21.find(([x, a]) => x.startsWith(word) && a >= S21[sent] - 0.01); return w ? w[1] : S21[sent]; };

const PAPER = "#F3F1EC", INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#d9d4cc", GREEN = "#2fae66", BLUE = "#1a73e8", RED = "#e0262b";
const card: React.CSSProperties = { background: "#fff", borderRadius: 26, boxShadow: "0 24px 60px -24px rgba(32,35,50,0.35)", border: `2px solid ${LINE}` };

/* ---------- captions ---------- */
const SENTS: number[][] = (() => {
  const out: number[][] = [];
  let i = 0;
  S21.forEach((_, k) => {
    const next = k + 1 < S21.length ? S21[k + 1] : 1e9;
    const g: number[] = [];
    while (i < W21.length && W21[i][1] < next - 0.01) g.push(i++);
    out.push(g);
  });
  return out;
})();
const KEY = new Set(["güvenlik", "kamerası", "açmadın.", "Microsoft", "Clarity.", "Ücretsiz", "herkesin", "tekrar", "Sakarya'da", "Google'da", "fiyatlara", "Randevu", "Al", "bir,", "iki,", "üç", "Hiçbir", "işaretliyor", "Öfkeli", "tıklama.", "40", "rakibe", "asla", "bozuk", "şehirden", "kaldığını", "Isı", "haritasıyla", "kaydırdığını", "Kimsenin", "ChatGPT,", "Gemini", "Perplexity'den", "sınırı", "kartı", "Wix,", "Shopify,", "WordPress,", "her", "KAMERA", "DM'den", "Takip"]);
const Caption: React.FC = () => {
  const t = useT();
  const si = SENTS.findIndex((g, n) => g.length && t >= W21[g[0]][1] - 0.1 && (n + 1 >= SENTS.length || !SENTS[n + 1].length || t < W21[SENTS[n + 1][0]][1] - 0.1));
  if (si < 0) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 170, display: "flex", flexWrap: "wrap", gap: "0 16px", fontFamily: fonts.sans, fontWeight: 500, fontSize: 62, lineHeight: 1.18, color: INK, letterSpacing: "-0.02em" }}>
      {SENTS[si].map((i) => {
        const on = pr(t, W21[i][1] - 0.05, 0.15);
        const word = W21[i][0];
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 6}px)`, ...(KEY.has(word) ? { fontFamily: fonts.serif, fontSize: 72, color: OR } : {}) }}>{word}</span>;
      })}
    </div>
  );
};

const Stamp: React.FC<{ text: string; t: number; a: number; x: number; y: number; rot?: number; color?: string; size?: number }> = ({ text, t, a, x, y, rot = -10, color = OR, size = 84 }) => {
  if (t < a) return null;
  const k = interpolate(t, [a, a + 0.18], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: pr(t, a, 0.08), padding: "8px 30px", border: `8px solid ${color}`, borderRadius: 16, fontFamily: fonts.display, fontWeight: 800, fontSize: size, color, background: "rgba(255,255,255,0.75)", whiteSpace: "nowrap" }}>{text}</div>;
};
const Lines: React.FC<{ n: number; w?: number[]; h?: number }> = ({ n, w = [0.9, 0.7, 0.8, 0.6], h = 12 }) => <>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ height: h, borderRadius: h / 2, background: "#e4e0da", width: `${w[i % w.length] * 100}%`, marginTop: h }} />)}</>;
const MsTiles: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <span style={{ display: "inline-grid", gridTemplateColumns: "1fr 1fr", gap: size * 0.08, width: size, height: size }}>{["#f25022", "#7fba00", "#00a4ef", "#ffb900"].map((c) => <span key={c} style={{ background: c }} />)}</span>
);
const ClarityTag: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "14px 26px", ...card, borderRadius: 18, transform: `scale(${scale})`, transformOrigin: "0 50%" }}>
    <MsTiles /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: INK }}>Microsoft <b>Clarity</b></span>
  </div>
);
const GDots: React.FC<{ size?: number }> = ({ size = 30 }) => <span style={{ display: "inline-flex", gap: 2 }}>{["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"].map((c, i) => <span key={i} style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: size, color: c }}>{"Google"[i]}</span>)}</span>;

/* security camera on a wall arm; rec = 0..1 */
const Camera: React.FC<{ x: number; y: number; rec: number; t: number; scale?: number; cone?: number }> = ({ x, y, rec, t, scale = 1, cone = 0 }) => {
  const blink = rec > 0.5 ? (Math.floor(t * 2) % 2 ? 1 : 0.35) : 0.15;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, transformOrigin: "100% 0" }}>
      {cone > 0 && (
        <svg width={700} height={700} style={{ position: "absolute", left: -560, top: 40, opacity: cone }}>
          <defs><radialGradient id="cone" cx="0.85" cy="0.05" r="0.9"><stop offset="0" stopColor={RED} stopOpacity={0.45} /><stop offset="1" stopColor={RED} stopOpacity={0} /></radialGradient></defs>
          <path d="M560 40 L40 520 L360 660 Z" fill="url(#cone)" />
        </svg>
      )}
      <svg width={300} height={220} viewBox="0 0 300 220">
        <rect x="250" y="0" width="40" height="90" rx="10" fill="#fff" stroke={INK} strokeWidth="5" />
        <path d="M260 60 L210 95" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <g transform="rotate(28 160 110)">
          <rect x="40" y="70" width="200" height="80" rx="18" fill="#fff" stroke={INK} strokeWidth="6" />
          <rect x="16" y="78" width="40" height="64" rx="10" fill={INK} />
          <circle cx="30" cy="110" r="14" fill="#555" />
          <circle cx="210" cy="95" r="9" fill={RED} opacity={blink} />
          <text x="120" y="122" fontFamily={fonts.display} fontWeight={800} fontSize="30" fill={rec > 0.5 ? RED : "#bbb"} textAnchor="middle">{rec > 0.5 ? "REC" : "OFF"}</text>
        </g>
      </svg>
    </div>
  );
};

/* phone frame */
const Phone: React.FC<{ x: number; y: number; w?: number; h?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w = 420, h = 820, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 54, background: "#111", padding: 14, boxShadow: "0 30px 70px -25px rgba(0,0,0,0.5)", ...style }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 42, background: "#fff", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "50%", top: 12, width: 110, height: 30, borderRadius: 15, background: "#111", transform: "translateX(-50%)", zIndex: 5 }} />
      {children}
    </div>
  </div>
);

/* the auto shop website (long, scrollable) */
const BOOK_Y = 1010; // y of the Randevu Al button inside the site content
const ShopSite: React.FC<{ scroll: number; press?: number; dead?: number }> = ({ scroll, press = 0, dead = 0 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-scroll}px)` }}>
    <div style={{ height: 80, padding: "46px 22px 0", fontFamily: fonts.display, fontWeight: 800, fontSize: 22, color: INK }}>USTA OTO SERVİS</div>
    <div style={{ height: 290, margin: "10px 16px", borderRadius: 18, background: INK, padding: 22, color: "#fff" }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 36, lineHeight: 1.05 }}>Güvenilir oto tamiri</div>
      <div style={{ fontFamily: fonts.sans, fontSize: 18, opacity: 0.7, marginTop: 8 }}>Sakarya · Adapazarı</div>
      <svg width={300} height={110} viewBox="0 0 300 110" style={{ marginTop: 26 }}><path d="M20 80 Q30 45 80 40 L130 18 Q180 10 220 38 L270 48 Q290 55 285 80 Z" fill={RED} /><circle cx="80" cy="84" r="20" fill="#222" stroke="#fff" strokeWidth="5" /><circle cx="230" cy="84" r="20" fill="#222" stroke="#fff" strokeWidth="5" /></svg>
    </div>
    <div style={{ height: 260, padding: "20px 22px" }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 28, color: INK }}>Hizmetler</div>
      <div style={{ display: "flex", gap: 16, marginTop: 18 }}>{["#2fae66", "#1a73e8", OR].map((c) => <div key={c} style={{ flex: 1, height: 120, borderRadius: 18, background: "#f3f1ec", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 54, height: 54, borderRadius: 27, border: `8px solid ${c}` }} /></div>)}</div>
    </div>
    <div style={{ height: 330, padding: "20px 22px" }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 28, color: INK }}>Fiyatlar</div>
      {[["Yağ bakımı", "₺1.500"], ["Fren balatası", "₺2.200"], ["Periyodik bakım", "₺4.800"]].map(([a, b]) => (
        <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "18px 4px", borderBottom: `2px solid #eee`, fontFamily: fonts.sans, fontSize: 24, color: INK }}><span>{a}</span><b>{b}</b></div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 30, right: 30, top: BOOK_Y, height: 84, borderRadius: 999, background: dead > 0.5 ? "#b9b4ad" : RED, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, transform: `scale(${1 - press * 0.06})` }}>Randevu Al</div>
    <div style={{ height: 300 }} />
  </div>
);

/* ---------- 0–2. camera on the site, Clarity, every visitor ---------- */
const SceneCam: React.FC = () => {
  const t = useT();
  const on = t >= S21[1] + 0.1;
  const off = pr(t, at("açmadın.", 0), 0.3);
  const free = pop(t, at("Ücretsiz", 2), 0.35);
  const list = t >= at("herkesin", 2) - 0.1;
  const visitors: [string, string][] = [["Sakarya", "0:40"], ["İstanbul", "2:15"], ["Kocaeli", "1:03"], ["Ankara", "3:27"], ["Bursa", "0:52"]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 90, right: 160, top: 600, ...card, padding: 0, overflow: "hidden", transform: `translateY(${pio(t, at("herkesin", 2) - 0.3, 0.5) * -40}px)` }}>
        <div style={{ height: 54, background: "#f2efea", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 14, fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>www.sitenin-adi.com</span></div>
        {!list ? (
          <div style={{ padding: 36 }}>
            <div style={{ height: 260, borderRadius: 18, background: INK, padding: 28, color: "#fff" }}>
              <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 50 }}>Usta Oto Servis</div>
              <div style={{ fontFamily: fonts.sans, fontSize: 24, opacity: 0.7, marginTop: 8 }}>Sakarya · 7/24 yol yardım</div>
              <div style={{ marginTop: 34, display: "inline-block", padding: "14px 28px", borderRadius: 999, background: RED, fontFamily: fonts.sans, fontWeight: 700, fontSize: 24 }}>Randevu Al</div>
            </div>
            <div style={{ display: "flex", gap: 18, marginTop: 26 }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 130, borderRadius: 18, background: "#f3f1ec" }} />)}</div>
          </div>
        ) : (
          <div style={{ padding: "24px 30px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK }}><MsTiles size={26} />Kayıtlar</div>
            {visitors.map(([c, d], i) => {
              const k = pr(t, at("herkesin", 2) + i * 0.25, 0.3);
              return (
                <div key={c} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 16, padding: "16px 18px", borderRadius: 16, background: "#f7f5f1", opacity: k, transform: `translateX(${(1 - k) * 50}px)` }}>
                  <div style={{ width: 52, height: 52, borderRadius: 26, background: ["#ffd8c4", "#c9e6ff", "#d3f2dd", "#fde7a8", "#e8d8ff"][i] }} />
                  <div style={{ flex: 1 }}><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: INK }}>Ziyaretçi #{4827 - i * 13}</div><div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>{c} · Mobil</div></div>
                  <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 26, color: "#666" }}>{d}</span>
                  <div style={{ width: 54, height: 54, borderRadius: 27, background: INK, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={22} height={22} viewBox="0 0 10 10"><path d="M2 1 L9 5 L2 9 Z" fill="#fff" /></svg></div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Camera x={720} y={430} rec={on ? 1 : 0} t={t} cone={on ? pr(t, S21[1] + 0.1, 0.4) : 0} />
      {!on && off > 0 && (
        <div style={{ position: "absolute", left: 640, top: 690, padding: "12px 22px", borderRadius: 999, background: "#fff", border: `4px solid ${INK}`, display: "flex", alignItems: "center", gap: 14, fontFamily: fonts.display, fontWeight: 800, fontSize: 34, color: INK, transform: `scale(${off})` }}>
          <span style={{ width: 70, height: 38, borderRadius: 19, background: "#ccc", position: "relative" }}><span style={{ position: "absolute", left: 4, top: 4, width: 30, height: 30, borderRadius: 15, background: "#fff" }} /></span>KAPALI
        </div>
      )}
      {on && t < S21[2] + 2 && <div style={{ position: "absolute", left: 90, top: 470, opacity: pr(t, S21[1] + 0.2, 0.3) }}><ClarityTag scale={pop(t, S21[1] + 0.2, 0.4)} /></div>}
      {free > 0 && <div style={{ position: "absolute", left: 830, top: 1300, width: 170, height: 170, borderRadius: 85, background: RED, color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `rotate(-12deg) scale(${free})`, boxShadow: "0 20px 40px -15px rgba(224,38,43,0.6)" }}><span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 64 }}>₺0</span><span style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 22 }}>ÜCRETSİZ</span></div>}
    </AbsoluteFill>
  );
};

/* ---------- 3. someone in Sakarya finds you on Google ---------- */
const SceneFind: React.FC = () => {
  const t = useT();
  const tap = interpolate(t, [at("buluyor.", 3), at("buluyor.", 3) + 0.12, at("buluyor.", 3) + 0.3], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Phone x={300} y={560} w={480} h={900} style={{ transform: `scale(${0.9 + pop(t, S21[3], 0.4) * 0.1})` }}>
        <div style={{ padding: "60px 22px 0" }}>
          <GDots size={34} />
          <div style={{ marginTop: 14, height: 54, borderRadius: 27, border: `2px solid ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 20, fontFamily: fonts.sans, fontSize: 22, color: "#555" }}>oto servis yakınımda</div>
          <div style={{ marginTop: 18, height: 230, borderRadius: 18, background: "#e8efe6", position: "relative", overflow: "hidden" }}>
            <svg width="100%" height="100%" viewBox="0 0 400 230"><path d="M0 150 L400 90 M120 0 L170 230 M0 40 L400 200" stroke="#fff" strokeWidth="14" /></svg>
            <svg width={56} height={70} viewBox="0 0 24 30" style={{ position: "absolute", left: 170, top: 60, transform: `translateY(${(1 - pop(t, at("Sakarya'da", 3), 0.4)) * -60}px)` }}><path d="M12 0 C5 0 0 5 0 12 C0 21 12 30 12 30 C12 30 24 21 24 12 C24 5 19 0 12 0 Z" fill={RED} /><circle cx="12" cy="12" r="5" fill="#fff" /></svg>
          </div>
          <div style={{ marginTop: 18, padding: "16px 18px", borderRadius: 16, border: `3px solid ${t > at("oto", 3) ? OR : "transparent"}`, background: tap > 0 ? "#fff1e8" : "#fff" }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: BLUE }}>Usta Oto Servis</div>
            <div style={{ fontFamily: fonts.sans, fontSize: 20, color: "#666", marginTop: 4 }}>★ 4,7 · Adapazarı · Açık</div>
          </div>
          <Lines n={3} />
        </div>
      </Phone>
      <div style={{ position: "absolute", left: 640, top: 600, padding: "14px 24px", borderRadius: 16, background: INK, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 40, transform: `rotate(6deg) scale(${pop(t, at("Sakarya'da", 3), 0.4)})` }}>📍 SAKARYA</div>
      <div style={{ position: "absolute", left: 470, top: 1060, width: 90, height: 90, borderRadius: 45, background: `rgba(234,108,45,${0.35 * tap})`, border: `4px solid rgba(234,108,45,${tap})`, transform: `scale(${0.6 + tap * 0.6})` }} />
    </AbsoluteFill>
  );
};

/* ---------- 4–9. Clarity recording player ---------- */
const mmss = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
const ScenePlayer: React.FC = () => {
  const t = useT();
  const taps = [at("bir,", 5), at("iki,", 5), at("üç", 5)];
  const nTaps = taps.filter((a) => t >= a).length;
  const press = Math.max(...taps.map((a) => interpolate(t, [a, a + 0.08, a + 0.22], [0, 1, 0], clamp)));
  const scroll = interpolate(t, [at("giriyor,", 4), at("hizmetleri", 4), at("geçiyor,", 4), at("fiyatlara", 4), at("gidiyor.", 4)], [0, 0, 330, 330, 640], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const dead = t >= at("Hiçbir", 6) ? 1 : 0;
  const exitT = at("çıkıyor,", 9);
  const sess = interpolate(t, [S21[4], at("bir,", 5), exitT], [0, 31, 40], clamp);
  const gone = pr(t, exitT, 0.3);
  const rage = t >= at("Öfkeli", 8);
  const events: [string, string, number, boolean?][] = [
    ["0:00", "Ana sayfaya girdi", at("giriyor,", 4)],
    ["0:06", "Hizmetleri geçti", at("hizmetleri", 4)],
    ["0:14", "Fiyatlara baktı", at("fiyatlara", 4)],
    ["0:31", "Randevu Al'a dokundu", at("bir,", 5)],
    ["0:33", "Öfkeli tıklama", at("Öfkeli", 8), true],
    ["0:40", "Siteden çıktı", exitT],
  ];
  const shakeBtn = t > at("Hiçbir", 6) && t < at("olmuyor.", 6) + 0.4 ? Math.sin(t * 60) * 6 : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: 500, height: 1180, ...card, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 26px", borderBottom: `2px solid ${LINE}`, fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: INK }}>
          <MsTiles size={26} />Kayıt · Ziyaretçi #4827<span style={{ marginLeft: "auto", fontWeight: 500, color: "#888", fontSize: 22 }}>📍 Sakarya · Mobil</span>
        </div>
        <Phone x={26} y={100} w={440} h={880} style={{ opacity: 1 - gone * 0.6 }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${shakeBtn}px)` }}><ShopSite scroll={scroll} press={press} dead={dead} /></div>
          {taps.map((a, i) => {
            const k = interpolate(t, [a, a + 0.5], [0, 1], clamp);
            return t >= a && k < 1 ? <div key={i} style={{ position: "absolute", left: 200 - 40 - k * 40, top: BOOK_Y - scroll + 42 - 40 - k * 40, width: 80 + k * 80, height: 80 + k * 80, borderRadius: "50%", border: `5px solid rgba(234,108,45,${1 - k})` }} /> : null;
          })}
          {gone > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(32,35,50,${0.75 * gone})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 40 }}>Oturum bitti</div>}
        </Phone>
        <div style={{ position: "absolute", left: 500, right: 24, top: 110 }}>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: "#888", marginBottom: 6 }}>OLAYLAR</div>
          {events.map(([tm, label, a, bad]) => {
            const k = pr(t, a, 0.3);
            if (k <= 0) return null;
            return (
              <div key={label} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12, padding: "14px 14px", borderRadius: 14, background: bad ? "#ffe9e9" : "#f7f5f1", border: `3px solid ${bad ? RED : "transparent"}`, opacity: k, transform: `translateY(${(1 - k) * 20}px) scale(${bad ? 1 + (1 - pr(t, a + 0.1, 0.3)) * 0.12 : 1})` }}>
                <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 22, color: "#888" }}>{tm}</span>
                <span style={{ fontFamily: fonts.sans, fontWeight: bad ? 800 : 600, fontSize: 24, color: bad ? RED : INK, lineHeight: 1.2 }}>{label}{label.startsWith("Randevu") && nTaps > 1 ? ` ×${nTaps}` : ""}</span>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 30, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: INK, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={20} height={20} viewBox="0 0 10 10">{gone > 0.5 ? <rect x="1" y="1" width="8" height="8" fill="#fff" /> : <><rect x="1" y="1" width="3" height="8" fill="#fff" /><rect x="6" y="1" width="3" height="8" fill="#fff" /></>}</svg></div>
          <div style={{ flex: 1, height: 12, borderRadius: 6, background: "#eee", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(sess / 40) * 100}%`, borderRadius: 6, background: OR }} />
            {rage && <div style={{ position: "absolute", left: `${(33 / 40) * 100}%`, top: -8, width: 28, height: 28, borderRadius: 14, background: RED, transform: "translateX(-50%)" }} />}
          </div>
          <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 28, color: INK }}>{mmss(sess)}</span>
        </div>
      </div>
      {nTaps > 0 && t < S21[7] && <div style={{ position: "absolute", left: 300, top: 1380, padding: "8px 22px", borderRadius: 16, background: "#fff", border: `6px solid ${OR}`, fontFamily: fonts.display, fontWeight: 800, fontSize: 70, color: OR, transform: `rotate(-8deg) scale(${pop(t, taps[nTaps - 1], 0.25)})` }}>{nTaps}×</div>}
      {dead > 0 && t < S21[7] && <div style={{ position: "absolute", left: 250, top: 760, width: 120, height: 120, borderRadius: 60, background: "#fff", ...card, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 70, color: "#bbb", transform: `scale(${pop(t, at("Hiçbir", 6), 0.3)})` }}>?</div>}
      <Stamp text="ÖFKELİ TIKLAMA" t={t < at("40", 9) ? t : -1} a={at("tıklama.", 8)} x={560} y={1500} rot={-8} color={RED} size={76} />
      {t >= exitT && <div style={{ position: "absolute", left: 640, top: 1360, padding: "10px 28px", borderRadius: 18, background: INK, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 90, transform: `rotate(-6deg) scale(${pop(t, exitT, 0.3)})` }}>0:40</div>}
    </AbsoluteFill>
  );
};

/* ---------- 9b. probably to the competitor ---------- */
const Shop: React.FC<{ name: string; color: string; dim?: boolean }> = ({ name, color, dim }) => (
  <div style={{ width: 380, opacity: dim ? 0.45 : 1 }}>
    <div style={{ height: 70, borderRadius: "14px 14px 0 0", background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 30 }}>{name}</div>
    <div style={{ height: 280, background: "#fff", border: `4px solid ${INK}`, borderTop: "none", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 20, padding: 20 }}>
      <div style={{ width: 160, height: 190, background: `repeating-linear-gradient(0deg, #ddd 0 14px, #c9c4bd 14px 18px)`, borderRadius: 6 }} />
      <div style={{ width: 90, height: 150, background: "#e4e0da", borderRadius: 6 }} />
    </div>
  </div>
);
const SceneShops: React.FC = () => {
  const t = useT();
  const a = at("büyük", 9);
  const drive = pio(t, a, 1.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 760, display: "flex", justifyContent: "space-between" }}>
        <Shop name="SENİN SERVİSİN" color={INK} dim={drive > 0.5} />
        <Shop name="RAKİP SERVİS" color={RED} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1110, height: 90, background: "#4a4d59" }}><div style={{ marginTop: 40, height: 8, background: "repeating-linear-gradient(90deg,#fff 0 50px,transparent 50px 100px)" }} /></div>
      <svg width={220} height={110} viewBox="0 0 300 110" style={{ position: "absolute", left: interpolate(drive, [0, 1], [120, 760]), top: 1060 }}><path d="M20 80 Q30 45 80 40 L130 18 Q180 10 220 38 L270 48 Q290 55 285 80 Z" fill={OR} /><circle cx="80" cy="84" r="20" fill="#222" stroke="#fff" strokeWidth="5" /><circle cx="230" cy="84" r="20" fill="#222" stroke="#fff" strokeWidth="5" /></svg>
      <div style={{ position: "absolute", left: 640, top: 1290, fontSize: 90, opacity: pr(t, at("rakibe", 9), 0.3) }}>💸</div>
    </AbsoluteFill>
  );
};

/* ---------- 10. you'd never know the button was broken ---------- */
const SceneBroken: React.FC = () => {
  const t = useT();
  const cross = pr(t, at("olmasa", 10), 0.35);
  const brk = pio(t, at("bozuk", 10), 0.35);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - brk * 0.3 }}>
        <Camera x={660} y={470} rec={0} t={t} scale={1.1} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={`M720 500 L${720 + 260 * cross} ${500 + 220 * cross}`} stroke={RED} strokeWidth={16} strokeLinecap="round" />
          <path d={`M980 500 L${980 - 260 * cross} ${500 + 220 * cross}`} stroke={RED} strokeWidth={16} strokeLinecap="round" />
        </svg>
      </div>
      {[0, 1].map((side) => (
        <div key={side} style={{ position: "absolute", left: 190, top: 1000, width: 700, height: 160, overflow: "hidden", clipPath: side ? "polygon(52% 0,100% 0,100% 100%,46% 100%,50% 55%,44% 40%)" : "polygon(0 0,52% 0,44% 40%,50% 55%,46% 100%,0 100%)", transform: `translate(${(side ? 1 : -1) * brk * 40}px, ${brk * (side ? 20 : -10)}px) rotate(${(side ? 1 : -1) * brk * 8}deg)` }}>
          <div style={{ width: 700, height: 160, borderRadius: 999, background: RED, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 64 }}>Randevu Al</div>
        </div>
      ))}
      <Stamp text="BOZUK" t={t} a={at("bozuk", 10) + 0.15} x={700} y={1300} rot={-10} color={RED} size={96} />
    </AbsoluteFill>
  );
};

/* ---------- 11. dashboard: visitors, cities, time ---------- */
const SceneDash: React.FC = () => {
  const t = useT();
  const n = Math.round(interpolate(t, [at("Kaç", 11), at("Kaç", 11) + 1.2], [0, 1284], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const cities: [string, number][] = [["Sakarya", 0.92], ["İstanbul", 0.55], ["Kocaeli", 0.38], ["Ankara", 0.2]];
  const cs = at("şehirden", 11), ks = at("kaldığını", 11);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 540, ...card, padding: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK }}><MsTiles size={26} />Pano · Son 30 gün</div>
        <div style={{ marginTop: 24, padding: "20px 24px", borderRadius: 18, background: "#f7f5f1" }}>
          <div style={{ fontFamily: fonts.sans, fontSize: 24, color: "#888" }}>Oturumlar</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
            <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: INK }}>{n.toLocaleString("tr-TR")}</span>
            <svg width={360} height={90} viewBox="0 0 360 90" style={{ marginBottom: 20 }}><path d="M0 70 C40 30 70 80 110 50 S180 20 220 45 S300 10 360 25" stroke={RED} strokeWidth={6} fill="none" strokeDasharray={500} strokeDashoffset={500 * (1 - pr(t, at("Kaç", 11), 1.2))} /></svg>
          </div>
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 22 }}>
          <div style={{ flex: 1.5, padding: "20px 24px", borderRadius: 18, background: "#f7f5f1", opacity: pr(t, cs - 0.2, 0.3) }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 24, color: "#888", marginBottom: 8 }}>Şehirler</div>
            {cities.map(([c, v], i) => (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
                <span style={{ width: 130, fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: INK }}>{c}</span>
                <div style={{ flex: 1, height: 18, borderRadius: 9, background: "#e7e2db" }}><div style={{ height: "100%", borderRadius: 9, width: `${v * 100 * pr(t, cs + i * 0.12, 0.5)}%`, background: i === 0 ? RED : "#9aa0b4" }} /></div>
              </div>
            ))}
          </div>
          <div style={{ flex: 1, padding: "20px 24px", borderRadius: 18, background: "#f7f5f1", opacity: pr(t, ks - 0.2, 0.3), transform: `scale(${0.9 + pop(t, ks - 0.2, 0.4) * 0.1})` }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 24, color: "#888" }}>Ort. süre</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: INK, marginTop: 20 }}>2:01</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 12. heatmap + scroll depth ---------- */
const SceneHeat: React.FC = () => {
  const t = useT();
  const heat = pr(t, at("tıkladığını,", 12) - 0.3, 0.6);
  const depth = pr(t, at("kaydırdığını", 12) - 0.2, 0.6);
  const blobs: [number, number, number][] = [[200, 250, 120], [330, 690, 110], [150, 520, 70], [240, 900, 60], [360, 380, 50]];
  const bands = [["%100", "#e0262b"], ["%78", "#f08a24"], ["%52", "#f5c518"], ["%31", "#9fd36b"], ["%12", "#6fb6f2"]];
  return (
    <AbsoluteFill>
      <Phone x={70} y={540} w={460} h={1000}>
        <div style={{ position: "absolute", inset: 0, transform: "scale(1.05)", transformOrigin: "50% 0" }}><ShopSite scroll={60} /></div>
        <svg width={432} height={972} style={{ position: "absolute", inset: 0, opacity: heat }}>
          <defs><radialGradient id="hb"><stop offset="0" stopColor="#ff2a00" stopOpacity={0.85} /><stop offset="0.45" stopColor="#ffb300" stopOpacity={0.55} /><stop offset="1" stopColor="#2bd16f" stopOpacity={0} /></radialGradient></defs>
          {blobs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * (0.6 + heat * 0.4)} fill="url(#hb)" />)}
        </svg>
      </Phone>
      <div style={{ position: "absolute", left: 580, right: 60, top: 560, ...card, padding: 26, opacity: depth, transform: `translateX(${(1 - depth) * 60}px)` }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: INK }}>Kaydırma derinliği</div>
        {bands.map(([p, c], i) => (
          <div key={p} style={{ marginTop: 14, height: 150, borderRadius: 14, background: c, opacity: 0.9, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 42, color: "#fff", transform: `scaleX(${pr(t, at("kaydırdığını", 12) + i * 0.12, 0.4)})` }}>{p}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 1580, padding: "12px 24px", borderRadius: 14, background: INK, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 40, transform: `rotate(-4deg) scale(${pop(t, at("Isı", 12), 0.4)})` }}>🔥 Isı haritası</div>
    </AbsoluteFill>
  );
};

/* ---------- 13–14. AI platforms channel ---------- */
const SceneAI: React.FC = () => {
  const t = useT();
  const mag = pio(t, S21[13] + 0.2, 0.8);
  const rows: [string, number][] = [["Organik arama", 412], ["Doğrudan", 198], ["Sosyal", 64], ["Yapay zekâ platformları", 37]];
  const open = t >= at("Ziyaretçilerinin", 14);
  const bots: [string, string, string][] = [["ChatGPT", "#10a37f", "ChatGPT,"], ["Gemini", "#4f7cf7", "Gemini"], ["Perplexity", "#20808d", "Perplexity'den"]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 560, ...card, padding: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK }}><MsTiles size={26} />Kanallar</div>
        {rows.map(([n, v], i) => {
          const ai = i === 3;
          return (
            <div key={n} style={{ marginTop: 18, padding: "18px 22px", borderRadius: 16, background: ai && open ? "#fff1e8" : "#f7f5f1", border: `3px solid ${ai && open ? OR : "transparent"}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: fonts.sans, fontWeight: ai ? 800 : 600, fontSize: 28, color: ai && open ? OR : INK }}><span>{n}</span><span style={{ fontFamily: fonts.display }}>{v}</span></div>
              <div style={{ marginTop: 10, height: 12, borderRadius: 6, background: "#e7e2db" }}><div style={{ height: "100%", borderRadius: 6, width: `${(v / 412) * 100}%`, background: ai ? OR : "#9aa0b4" }} /></div>
              {ai && open && (
                <div style={{ display: "flex", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
                  {bots.map(([b, c, w]) => (
                    <span key={b} style={{ padding: "12px 22px", borderRadius: 999, background: c, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, transform: `scale(${pop(t, at(w, 14) - 0.05, 0.35)})` }}>{b}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {mag > 0 && !open && (
        <svg width={260} height={260} viewBox="0 0 24 24" style={{ position: "absolute", left: interpolate(mag, [0, 1], [700, 520]), top: interpolate(mag, [0, 1], [700, 1060]) }}><circle cx="10" cy="10" r="6" stroke={INK} strokeWidth="2" fill="rgba(255,255,255,0.5)" /><path d="M15 15l5 5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" /></svg>
      )}
      <Stamp text="KİMSE BAKMIYOR" t={t < at("Ziyaretçilerinin", 14) ? t : -1} a={at("şu:", 13)} x={540} y={1500} rot={-8} color={RED} size={70} />
    </AbsoluteFill>
  );
};

/* ---------- 15–16. no limits, no card, works everywhere ---------- */
const SceneFree: React.FC = () => {
  const t = useT();
  const l1 = pr(t, at("sınırı", 15), 0.3), l2 = pr(t, at("kartı", 15), 0.3);
  const plat: [string, string, string][] = [["Wix", "#000", "Wix,"], ["Shopify", "#5e8e3e", "Shopify,"], ["WordPress", "#21759b", "WordPress,"]];
  const p2 = t >= S21[16];
  return (
    <AbsoluteFill>
      {!p2 ? (
        <>
          <div style={{ position: "absolute", left: 120, top: 660, width: 360, padding: 30, ...card, textAlign: "center", transform: `rotate(-4deg) scale(${pop(t, S21[15], 0.4)})` }}>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: INK }}>TRAFİK<br />LİMİTİ</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 80, color: INK }}>10.000</div>
            <svg width={300} height={200} style={{ position: "absolute", left: 30, top: 30 }}><path d={`M10 10 L${10 + 280 * l1} ${10 + 180 * l1}`} stroke={RED} strokeWidth={14} strokeLinecap="round" /></svg>
          </div>
          <div style={{ position: "absolute", left: 560, top: 880, width: 400, height: 250, borderRadius: 24, background: "linear-gradient(135deg,#3b5bdb,#7048e8)", padding: 28, transform: `rotate(6deg) scale(${pop(t, at("kredi", 15), 0.4)})`, boxShadow: "0 20px 50px -20px rgba(0,0,0,0.5)" }}>
            <div style={{ width: 70, height: 50, borderRadius: 10, background: "#f5c518" }} />
            <div style={{ marginTop: 50, fontFamily: "monospace", fontSize: 30, color: "#fff" }}>•••• •••• •••• 4827</div>
            <svg width={400} height={250} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M20 20 L${20 + 360 * l2} ${20 + 210 * l2}`} stroke={RED} strokeWidth={14} strokeLinecap="round" /></svg>
          </div>
          <Stamp text="ÜCRETSİZ" t={t} a={at("kartı", 15) + 0.4} x={540} y={1400} rot={-8} color={GREEN} size={96} />
        </>
      ) : (
        <>
          <div style={{ position: "absolute", left: 80, right: 80, top: 600, display: "flex", flexDirection: "column", gap: 26, alignItems: "center" }}>
            {plat.map(([n, c, w]) => (
              <div key={n} style={{ width: 640, padding: "30px 36px", ...card, display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(t, at(w, 16) - 0.05, 0.35)})` }}>
                <div style={{ width: 80, height: 80, borderRadius: 20, background: c, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 44 }}>{n[0]}</div>
                <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: INK }}>{n}</span>
                <span style={{ marginLeft: "auto", fontSize: 50, color: GREEN }}>✓</span>
              </div>
            ))}
            <div style={{ width: 640, padding: "26px 36px", borderRadius: 26, background: INK, color: "#fff", fontFamily: "monospace", fontSize: 34, transform: `scale(${pop(t, at("her", 16) - 0.05, 0.35)})` }}>
              {"<script> clarity(…) </script>"}<div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: OR, marginTop: 8 }}>+ kendi yazdığın site</div>
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 17–18. comment KAMERA, follow ---------- */
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S21[17], f = S21[18];
  const names = ["oto_ustasi", "kuafor.elif", "dis.klinigi", "cafe_sapanca", "emlak.ahmet"];
  const following = t >= at("Takip", 18) + 0.3;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 80, right: 80, top: 520, ...card, padding: 28 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK, textAlign: "center", paddingBottom: 14, borderBottom: `2px solid ${LINE}` }}>Yorumlar</div>
        {names.map((n, i) => {
          const k = pr(t, a + 0.3 + i * 0.35, 0.3);
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18, opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>
              <div style={{ width: 54, height: 54, borderRadius: 27, background: ["#ffd8c4", "#c9e6ff", "#d3f2dd", "#fde7a8", "#e8d8ff"][i] }} />
              <div><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: INK }}>{n}</div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 30, color: OR }}>KAMERA</div></div>
              <span style={{ marginLeft: "auto", fontSize: 30, color: RED }}>♥</span>
            </div>
          );
        })}
      </div>
      <Stamp text="KAMERA" t={t < f ? t : -1} a={at("KAMERA", 17)} x={760} y={700} rot={-10} color={RED} size={96} />
      <div style={{ position: "absolute", left: 140, right: 80, top: 1220, padding: "20px 26px", borderRadius: "26px 26px 26px 6px", background: INK, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, lineHeight: 1.35, transform: `scale(${pop(t, at("DM'den", 17), 0.35)})`, transformOrigin: "0 100%" }}>
        📩 Clarity kurulum rehberin ve ilk bakman gereken 3 şey hazır!
      </div>
      {t >= f && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1440, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 26px", ...card, transform: `scale(${pop(t, f, 0.35)})` }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo width={54} /></div>
            <span style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: INK }}>{HANDLE.replace("@", "")}</span>
            <span style={{ padding: "12px 26px", borderRadius: 12, background: following ? "#e7e2db" : BLUE, color: following ? INK : "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 26 }}>{following ? "Takip ediliyor ✓" : "Takip et"}</span>
          </div>
          <div style={{ opacity: pr(t, f + 1.6, 0.5) }}><Logo width={360} color={INK} /></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Halftone: React.FC<{ a: number }> = ({ a }) => {
  const t = useT();
  const k = interpolate(t, [a - 0.25, a, a + 0.25], [0, 1, 0], clamp);
  if (k <= 0) return null;
  const dots = [];
  for (let y = 0; y < 1920; y += 60) for (let x = 0; x < 1080; x += 60) {
    const d = Math.hypot(x - 540, y - 960) / 1100;
    dots.push(<circle key={`${x}-${y}`} cx={x + ((y / 60) % 2) * 30} cy={y} r={Math.max(0, 44 * k - d * 18)} fill={INK} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{dots}</svg>;
};
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel21Kamera: React.FC = () => {
  const t = useT();
  const B = (i: number) => S21[i] - 0.1;
  const shopsAt = at("büyük", 9) - 0.1;
  const shake = [at("tıklama.", 8), at("bozuk", 10)].some((a) => t > a && t < a + 0.22) ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 14 : 0;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
        <Scene from={0} to={B(3)}><SceneCam /></Scene>
        <Scene from={B(3)} to={B(4)}><SceneFind /></Scene>
        <Scene from={B(4)} to={shopsAt}><ScenePlayer /></Scene>
        <Scene from={shopsAt} to={B(10)}><SceneShops /></Scene>
        <Scene from={B(10)} to={B(11)}><SceneBroken /></Scene>
        <Scene from={B(11)} to={B(12)}><SceneDash /></Scene>
        <Scene from={B(12)} to={B(13)}><SceneHeat /></Scene>
        <Scene from={B(13)} to={B(15)}><SceneAI /></Scene>
        <Scene from={B(15)} to={B(17)}><SceneFree /></Scene>
        <Scene from={B(17)} to={END}><SceneCTA /></Scene>
      </AbsoluteFill>
      <Caption />
      <Halftone a={B(11)} />
      <Halftone a={B(17)} />
      <Audio src={staticFile("music21.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.16, 0.16, 0], clamp)} />
      <Audio src={staticFile("vo21.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
