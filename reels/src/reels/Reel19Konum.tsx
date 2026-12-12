// Reel 19 — "Google İşletme Profilin hazır. Harika! Ama bu sadece ilk adımdı." (local listings beyond Google)
// Structure follows the reference 1:1 (profile card → stopped on step one → trust → 4 more places → consistency
// → every one is a route → follow) without its presenter; platforms adapted for Turkey: Apple Business Connect,
// Bing Places, Yandex Business, Şikayetvar. All illustrations are drawn here; VO = vo19.mp3 (W19 word times).
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { W19, VO19_END } from "./words19";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pio = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const useT = () => useCurrentFrame() / 30;
const w = (i: number) => W19[i][1];
const we = (i: number) => W19[i][2];
const END = VO19_END + 0.4;
export const REEL19_FRAMES = s(END);

const PAPER = "#F3F1EC", INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#d9d4cc", GREEN = "#2fae66";
const card: React.CSSProperties = { background: "#fff", borderRadius: 26, boxShadow: "0 24px 60px -24px rgba(32,35,50,0.35)", border: `2px solid ${LINE}` };

/* ---------- captions: current sentence revealed word by word, keywords in orange serif ---------- */
const SENTS: number[][] = (() => {
  const out: number[][] = [];
  let cur: number[] = [];
  W19.forEach(([word], i) => { cur.push(i); if (/[.!?:]$/.test(word)) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  return out;
})();
const KEY = new Set(["Google", "Harika!", "ilk", "burada", "yapay", "zekâ,", "güveniyor.", "dört", "Apple", "Siri'ye", "milyardan", "Bing", "Places.", "ChatGPT", "Bing'i", "atlama.", "Yandex", "milyonlarca", "Şikayetvar.", "önce", "güven", "isim,", "adres,", "telefon.", "yol.", "takip"]);
const Caption: React.FC = () => {
  const t = useT();
  const si = SENTS.findIndex((g, n) => t >= w(g[0]) - 0.1 && (n + 1 >= SENTS.length || t < w(SENTS[n + 1][0]) - 0.1));
  if (si < 0) return null;
  const g = SENTS[si];
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 200, display: "flex", flexWrap: "wrap", gap: "0 16px", fontFamily: fonts.sans, fontWeight: 500, fontSize: 64, lineHeight: 1.2, color: INK, letterSpacing: "-0.02em" }}>
      {g.map((i) => {
        const on = pr(t, w(i) - 0.05, 0.15);
        const word = W19[i][0];
        const key = KEY.has(word);
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 6}px)`, ...(key ? { fontFamily: fonts.serif, fontSize: 74, color: OR } : {}) }}>{word}</span>;
      })}
    </div>
  );
};

/* ---------- shared pieces ---------- */
const Shop: React.FC<{ w: number }> = ({ w: W }) => (
  <svg width={W} height={W * 0.78} viewBox="0 0 300 234">
    <rect x="20" y="70" width="260" height="150" rx="10" fill="#7a3b2e" />
    <rect x="40" y="120" width="90" height="100" fill="#f6e7c8" stroke="#5a2a20" strokeWidth="4" />
    <rect x="160" y="110" width="100" height="60" fill="#bfe3f0" stroke="#5a2a20" strokeWidth="4" />
    <rect x="70" y="150" width="30" height="70" fill="#5a2a20" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${10 + i * 35} 40 h35 v32 q-17.5 18 -35 0 z`} fill={i % 2 ? "#fff" : OR} stroke="#5a2a20" strokeWidth="3" />)}
    <rect x="10" y="22" width="280" height="22" rx="6" fill="#5a2a20" />
    <rect x="120" y="0" width="60" height="26" rx="6" fill="#fff" stroke="#5a2a20" strokeWidth="3" />
  </svg>
);
const GIcon: React.FC<{ s: number }> = ({ s: S }) => (
  <svg width={S} height={S} viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="#fff" stroke={LINE} strokeWidth="2" />
    <path d="M35 24.5c0-.9-.1-1.7-.2-2.5H24v4.6h6.2c-.3 1.4-1.1 2.6-2.3 3.4v2.8h3.7c2.2-2 3.4-5 3.4-8.3z" fill="#4285F4" />
    <path d="M24 36c3.1 0 5.7-1 7.6-2.8l-3.7-2.8c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7h-3.8v2.9C15.7 33.4 19.6 36 24 36z" fill="#34A853" />
    <path d="M17.6 26.8c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2v-2.9h-3.8c-.8 1.5-1.2 3.3-1.2 5.1s.4 3.6 1.2 5.1l3.8-2.9z" fill="#FBBC05" />
    <path d="M24 17.6c1.7 0 3.2.6 4.4 1.7l3.3-3.3C29.7 14.1 27.1 13 24 13c-4.4 0-8.3 2.6-10.2 6.3l3.8 2.9c.9-2.6 3.4-4.6 6.4-4.6z" fill="#EA4335" />
  </svg>
);
type P = "apple" | "bing" | "yandex" | "sv";
const PlatIcon: React.FC<{ p: P; s: number }> = ({ p, s: S }) => {
  const bg = { apple: "#111", bing: "#0b84d8", yandex: "#fc3f1d", sv: "#2fae66" }[p];
  return (
    <div style={{ width: S, height: S, borderRadius: S / 2, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px -10px rgba(0,0,0,0.5)", border: "4px solid #fff" }}>
      {p === "apple" && <svg width={S * 0.5} height={S * 0.5} viewBox="0 0 24 24"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.9-3.1-.8C6.8 7.3 5.3 8.2 4.5 9.7c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.4 2.9 2.4 1.2 0 1.6-.8 3-.8s1.8.8 3 .7c1.3 0 2.1-1.2 2.8-2.3.9-1.3 1.3-2.6 1.3-2.7 0 0-2.4-.9-2.3-4zM14.2 5.6c.6-.8 1.1-1.8.9-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1.1.1 2.1-.5 2.8-1.3z" fill="#fff" /></svg>}
      {p === "bing" && <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: S * 0.55, color: "#fff", marginTop: -S * 0.04 }}>b</span>}
      {p === "yandex" && <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: S * 0.55, color: "#fff", marginTop: -S * 0.04 }}>Y</span>}
      {p === "sv" && <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: S * 0.5, color: "#fff", marginTop: -S * 0.04 }}>Ş</span>}
    </div>
  );
};
const Stamp: React.FC<{ text: string; t: number; at: number; x: number; y: number; rot?: number; color?: string; size?: number }> = ({ text, t, at, x, y, rot = -12, color = OR, size = 92 }) => {
  if (t < at) return null;
  const k = interpolate(t, [at, at + 0.18], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const o = interpolate(t, [at, at + 0.08], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: o, padding: "8px 30px", border: `8px solid ${color}`, borderRadius: 16, fontFamily: fonts.display, fontWeight: 800, fontSize: size, color, letterSpacing: "0.04em", background: "rgba(255,255,255,0.6)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

/* ---------- A. profile card → staircase, stopped on step one ---------- */
const SceneProfile: React.FC = () => {
  const t = useT();
  const toStairs = pio(t, w(5), 0.6);
  const people = pr(t, w(10), 0.4);
  const stop = pop(t, w(14), 0.35);
  const bars = [0.25, 0.42, 0.6, 0.78, 1];
  const progress = interpolate(t, [w(0), we(3)], [0.1, 1], clamp);
  return (
    <AbsoluteFill>
      {/* stairs */}
      <div style={{ position: "absolute", left: 90, right: 90, top: 700, height: 900, opacity: toStairs }}>
        {bars.map((b, i) => (
          <div key={i} style={{ position: "absolute", left: i * 182, bottom: 0, width: 160, height: 860 * b * pio(t, w(5) + i * 0.08, 0.4), borderRadius: "14px 14px 0 0", background: i === 0 ? "#fff" : "#ebe7e0", border: `2px solid ${LINE}` }}>
            {i > 0 && <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: "#b9b2a8" }}>ADIM {i + 1}</div>}
          </div>
        ))}
        {/* people stopped on step 1 */}
        <div style={{ position: "absolute", left: 10, bottom: 860 * 0.25 + 4, display: "flex", gap: 8, opacity: people }}>
          {[0, 1, 2].map((i) => (
            <svg key={i} width={46} height={80} viewBox="0 0 46 80"><circle cx="23" cy="14" r="12" fill={INK} /><path d="M4 80 V44 q0-16 19-16 q19 0 19 16 V80z" fill={i === 1 ? OR : INK} /></svg>
          ))}
        </div>
        <div style={{ position: "absolute", left: 120, bottom: 860 * 0.25 + 90, transform: `scale(${stop})` }}>
          <svg width={110} height={110} viewBox="0 0 100 100"><path d="M30 2h40l28 28v40L70 98H30L2 70V30z" fill="#e0262b" stroke="#fff" strokeWidth="5" /><text x="50" y="62" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="28" fill="#fff">DUR</text></svg>
        </div>
      </div>
      <Stamp text="BURADA DURDU" t={t} at={w(16)} x={540} y={1080} rot={-8} color="#e0262b" size={74} />
      {/* profile card shrinking onto step one */}
      <div style={{ position: "absolute", left: 540, top: 1000, width: 760, transform: `translate(-50%,-50%) translate(${toStairs * -250}px, ${toStairs * 300}px) scale(${1 - toStairs * 0.78})`, ...card, padding: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: "#666" }}><GIcon s={44} /> Google İşletme Profili</div>
        <div style={{ marginTop: 20, borderRadius: 18, background: "#f6efe4", display: "flex", justifyContent: "center", padding: 16 }}><Shop w={420} /></div>
        <div style={{ marginTop: 22, fontFamily: fonts.display, fontWeight: 700, fontSize: 48, color: INK }}>İşletmen</div>
        <div style={{ fontFamily: fonts.sans, fontSize: 30, color: "#f2a900", marginTop: 4 }}>★★★★★ <span style={{ color: "#888" }}>4,9 · 128 yorum</span></div>
        <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
          {["Yol tarifi", "Ara", "Web sitesi"].map((b) => <div key={b} style={{ flex: 1, padding: "14px 0", borderRadius: 999, border: `2px solid ${LINE}`, textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: "#1a73e8" }}>{b}</div>)}
        </div>
        <div style={{ marginTop: 24, height: 16, borderRadius: 8, background: "#eee" }}><div style={{ width: `${progress * 100}%`, height: 16, borderRadius: 8, background: GREEN }} /></div>
      </div>
      <Stamp text="TAMAM ✓" t={t < w(5) ? t : -1} at={w(4)} x={720} y={700} rot={14} color={GREEN} />
    </AbsoluteFill>
  );
};

/* ---------- B. desk with shop + Google pin; hub of platforms ---------- */
const SLOTS: [P, number, number, number][] = [ // platform, x, y, connected at
  ["apple", 250, 1270, w(36)],
  ["bing", 830, 1270, w(51)],
  ["yandex", 230, 860, w(62)],
  ["sv", 850, 860, w(73)],
];
const Hub: React.FC<{ showSlots: boolean }> = ({ showSlots }) => {
  const t = useT();
  const n = SLOTS.filter(([, , , a]) => t >= a).length;
  const glow = (a: number) => interpolate(t, [a, a + 0.15, a + 0.9], [0, 1, 0.3], clamp);
  const searches = [[300, 1080], [800, 1060], [420, 1420], [700, 1450], [540, 760]];
  return (
    <AbsoluteFill>
      {/* desk */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 900, height: 700, borderRadius: 30, background: "linear-gradient(180deg,#efe3cc,#e2d1b2)", border: "3px solid #d2bf9c" }}>
        {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 110 * i + 60, height: 2, background: "rgba(150,110,60,0.15)" }} />)}
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {showSlots && SLOTS.map(([p, x, y, a]) => (
          <g key={p}>
            <line x1={540} y1={1060} x2={x} y2={y} stroke={t >= a ? OR : "#cbbfab"} strokeWidth={t >= a ? 8 : 4} strokeDasharray={t >= a ? "0" : "14 12"} />
            {t >= a && <circle cx={540 + (x - 540) * ((t - a) % 1)} cy={1060 + (y - 1060) * ((t - a) % 1)} r={9} fill={OR} />}
          </g>
        ))}
      </svg>
      {/* shop + G pin */}
      <div style={{ position: "absolute", left: 540, top: 960, transform: "translate(-50%,-50%)" }}><Shop w={360} /></div>
      <div style={{ position: "absolute", left: 540, top: 1100, transform: "translate(-50%,-50%)" }}><GIcon s={110} /></div>
      {/* search bubbles (trust from other places) */}
      {!showSlots && searches.map(([x, y], i) => {
        const k = pop(t, w(21) + i * 0.18, 0.3);
        const ok = t >= w(29);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, width: 96, height: 96, borderRadius: 48, background: ok ? GREEN : "#fff", border: `3px solid ${ok ? GREEN : LINE}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px -12px rgba(0,0,0,0.4)" }}>
            {ok ? <span style={{ fontSize: 50, color: "#fff", fontFamily: fonts.display, fontWeight: 800 }}>✓</span> :
              <svg width={48} height={48} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" stroke={INK} strokeWidth="2.4" fill="none" /><path d="M15 15l5 5" stroke={INK} strokeWidth="2.6" strokeLinecap="round" /></svg>}
          </div>
        );
      })}
      {showSlots && SLOTS.map(([p, x, y, a]) => (
        <div key={p} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${t >= a ? 1 + glow(a) * 0.15 : 0.9})`, opacity: t >= a ? 1 : 0.55 }}>
          {t >= a ? <div style={{ boxShadow: `0 0 ${glow(a) * 60}px ${OR}`, borderRadius: 999 }}><PlatIcon p={p} s={150} /></div> :
            <div style={{ width: 150, height: 150, borderRadius: 75, border: "4px dashed #b9ad98", background: "rgba(255,255,255,0.5)" }} />}
        </div>
      ))}
      {showSlots && (
        <div style={{ position: "absolute", left: 80, top: 560, padding: "12px 26px", borderRadius: 16, background: INK, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 52, transform: `scale(${1 + Math.max(...SLOTS.map(([, , , a]) => glow(a))) * 0.15})`, transformOrigin: "0 50%" }}>
          <span style={{ color: n ? OR : "#fff" }}>{n}</span>/4
        </div>
      )}
      <Stamp text="BAĞLANDI" t={t} at={w(102)} x={540} y={1060} rot={-10} />
    </AbsoluteFill>
  );
};

/* ---------- C. Apple: phone with map + Siri, then a sea of iPhones ---------- */
const ScenePhone: React.FC = () => {
  const t = useT();
  const grid = pio(t, w(46) - 0.1, 0.5);
  const pin = pop(t, w(41), 0.4);
  const siri = pop(t, w(44), 0.4);
  return (
    <AbsoluteFill>
      {grid < 1 && (
        <div style={{ position: "absolute", left: 540, top: 1080, transform: `translate(-50%,-50%) scale(${1 - grid * 0.82})`, opacity: 1 - grid * 0.2 }}>
          <div style={{ width: 460, height: 900, borderRadius: 70, background: "#111", padding: 18, boxShadow: "0 40px 90px -30px rgba(0,0,0,0.6)" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 54, overflow: "hidden", position: "relative", background: "#e9efe4" }}>
              <svg width={424} height={864} style={{ position: "absolute", inset: 0 }}>
                <path d="M-20 300 C 120 260, 200 420, 450 360" stroke="#fff" strokeWidth="28" fill="none" />
                <path d="M200 -20 C 180 300, 260 520, 220 900" stroke="#fff" strokeWidth="22" fill="none" />
                <path d="M0 720 C 120 640, 300 700, 440 620" stroke="#a9d3ee" strokeWidth="60" fill="none" />
                <rect x="40" y="420" width="120" height="90" rx="10" fill="#d7e6cd" />
              </svg>
              <div style={{ position: "absolute", left: 212, top: 330, transform: `translate(-50%,-100%) scale(${pin})`, transformOrigin: "50% 100%" }}>
                <svg width={70} height={92} viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill="#e0262b" /><circle cx="12" cy="11.5" r="4.5" fill="#fff" /></svg>
              </div>
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 24, ...card, padding: 22, opacity: pin }}>
                <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 34, color: INK }}>İşletmen</div>
                <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>Açık · 1,2 km</div>
                <div style={{ marginTop: 12, padding: "12px 0", borderRadius: 14, background: "#0a84ff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: "#fff" }}>Yol Tarifi</div>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", right: -150, top: 120, transform: `scale(${siri})` }}>
            <div style={{ width: 130, height: 130, borderRadius: 65, background: "conic-gradient(from 0deg, #ff2d75, #7b5cff, #2ad1ff, #ff8a00, #ff2d75)", filter: "blur(1px)", boxShadow: "0 0 40px rgba(123,92,255,0.6)", transform: `rotate(${t * 120}deg)` }} />
            <div style={{ textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: INK, marginTop: 10 }}>Siri</div>
          </div>
        </div>
      )}
      {grid > 0 && (
        <div style={{ position: "absolute", left: 540, top: 1080, transform: `translate(-50%,-50%) scale(${0.5 + grid * 0.3})`, opacity: grid, display: "grid", gridTemplateColumns: "repeat(8, 90px)", gap: 22 }}>
          {Array.from({ length: 48 }).map((_, i) => {
            const d = Math.hypot((i % 8) - 3.5, Math.floor(i / 8) - 2.5);
            const lit = pr(t, w(46) + d * 0.12, 0.25);
            return <div key={i} style={{ width: 90, height: 170, borderRadius: 18, background: "#fff", border: `4px solid ${lit > 0.5 ? OR : "#cfc8bd"}`, boxShadow: lit > 0.5 ? `0 0 26px rgba(234,108,45,0.6)` : "none" }} />;
          })}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", opacity: pr(t, w(48), 0.3) }}><span style={{ padding: "14px 34px", borderRadius: 999, background: INK, fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: "#fff" }}>1 milyar+ <span style={{ color: OR }}>iPhone</span></span></div>
    </AbsoluteFill>
  );
};

/* ---------- D. ChatGPT searching through Bing ---------- */
const SceneChat: React.FC = () => {
  const t = useT();
  const q = pr(t, w(54), 0.3);
  const searching = pr(t, w(56), 0.3);
  const results = pr(t, w(58), 0.4);
  const skipBtn = pop(t, w(60), 0.3);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 600, ...card, padding: 34, minHeight: 900 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: "#444" }}><span style={{ width: 40, height: 40, borderRadius: 12, background: "#111", display: "inline-block" }} /> ChatGPT</div>
        <div style={{ marginTop: 30, display: "flex", justifyContent: "flex-end", opacity: q, transform: `translateY(${(1 - q) * 20}px)` }}>
          <div style={{ padding: "18px 28px", borderRadius: "28px 28px 6px 28px", background: "#f0efed", fontFamily: fonts.sans, fontSize: 34, color: INK }}>Yakınımda iyi bir kafe önerir misin?</div>
        </div>
        <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 14, opacity: searching, fontFamily: fonts.sans, fontSize: 30, color: "#666" }}>
          <PlatIcon p="bing" s={56} /> Web'de aranıyor… <span style={{ color: "#0b84d8", fontWeight: 600 }}>Bing</span>
        </div>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
          {["İşletmen · ★ 4,9", "Rakip Kafe · ★ 4,3", "Başka Bir Yer · ★ 4,1"].map((r, i) => {
            const k = pr(t, w(58) + i * 0.15, 0.3);
            return (
              <div key={r} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 18, border: `2px solid ${i === 0 ? OR : LINE}`, background: i === 0 ? "#fff4ec" : "#fff", opacity: k * results, transform: `translateX(${(1 - k) * 60}px)` }}>
                <div style={{ width: 70, height: 70, borderRadius: 14, background: i === 0 ? OR : "#e7e2da" }} />
                <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: INK }}>{r}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1640, transform: `translate(-50%,-50%) scale(${skipBtn})`, padding: "20px 40px", borderRadius: 999, background: "#ddd", fontFamily: fonts.sans, fontWeight: 600, fontSize: 36, color: "#999", textDecoration: "line-through" }}>Atla →</div>
      <Stamp text="SAKIN ATLAMA" t={t} at={w(61)} x={540} y={1640} rot={-8} color="#e0262b" size={70} />
    </AbsoluteFill>
  );
};

/* ---------- E. Yandex map route ---------- */
const SceneRoute: React.FC = () => {
  const t = useT();
  const draw = interpolate(t, [w(68), we(72)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const people = pr(t, w(66), 0.4);
  const len = 1200;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 600, height: 1000, ...card, overflow: "hidden", background: "#f2efe6" }}>
        <svg width={940} height={1000} style={{ position: "absolute", inset: 0 }}>
          {[120, 330, 560, 790].map((y) => <path key={y} d={`M-20 ${y} L960 ${y + 40}`} stroke="#fff" strokeWidth="26" />)}
          {[160, 470, 760].map((x) => <path key={x} d={`M${x} -20 L${x + 40} 1020`} stroke="#fff" strokeWidth="22" />)}
          <path d="M160 880 L190 560 L500 600 L520 330 L800 360 L820 160" stroke="#fc3f1d" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
          <circle cx="160" cy="880" r="22" fill="#2a7fff" stroke="#fff" strokeWidth="6" />
        </svg>
        <div style={{ position: "absolute", left: 790, top: 70, transform: `scale(${pop(t, we(72) - 0.2, 0.35)})`, transformOrigin: "50% 100%" }}>
          <svg width={64} height={86} viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill="#fc3f1d" /><circle cx="12" cy="11.5" r="4.5" fill="#fff" /></svg>
        </div>
        <div style={{ position: "absolute", left: 24, top: 24, display: "flex", alignItems: "center", gap: 14, ...card, padding: "14px 22px" }}><PlatIcon p="yandex" s={56} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: INK }}>Yol tarifi · İşletmen</span></div>
        <div style={{ position: "absolute", right: 24, bottom: 24, display: "flex", gap: 6, opacity: people }}>
          {Array.from({ length: 7 }).map((_, i) => <svg key={i} width={34} height={60} viewBox="0 0 46 80"><circle cx="23" cy="14" r="12" fill={INK} /><path d="M4 80 V44 q0-16 19-16 q19 0 19 16 V80z" fill={i === 3 ? OR : INK} /></svg>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- F. Şikayetvar: complaint → reply → solved ---------- */
const SceneComplaint: React.FC = () => {
  const t = useT();
  const c = pr(t, w(75), 0.4);
  const reply = pr(t, w(83), 0.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 620, ...card, padding: 34, opacity: c, transform: `translateY(${(1 - c) * 40}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><PlatIcon p="sv" s={64} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: INK }}>Şikayetvar</span></div>
        <div style={{ marginTop: 24, fontFamily: fonts.display, fontWeight: 700, fontSize: 40, color: INK }}>"Siparişim geç geldi"</div>
        <div style={{ marginTop: 10, fontFamily: fonts.sans, fontSize: 28, color: "#888", lineHeight: 1.4 }}>Müşteri · 2 gün önce · 1.204 görüntülenme</div>
      </div>
      <div style={{ position: "absolute", left: 170, right: 70, top: 1000, padding: 30, borderRadius: 26, background: "#eaf7ef", border: `2px solid ${GREEN}`, opacity: reply, transform: `translateY(${(1 - reply) * 40}px)` }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: GREEN }}>İşletmen yanıtladı</div>
        <div style={{ marginTop: 8, fontFamily: fonts.sans, fontSize: 32, color: INK, lineHeight: 1.35 }}>"Özür dileriz, siparişiniz yenisiyle değiştirildi."</div>
      </div>
      <Stamp text="ÇÖZÜLDÜ ✓" t={t} at={w(86)} x={560} y={1420} rot={-10} color={GREEN} />
    </AbsoluteFill>
  );
};

/* ---------- G. same name, address, phone everywhere ---------- */
const LISTS: [string, React.ReactNode][] = [["Google", <GIcon s={44} />], ["Apple", <PlatIcon p="apple" s={44} />], ["Bing", <PlatIcon p="bing" s={44} />], ["Yandex", <PlatIcon p="yandex" s={44} />]];
const SceneNap: React.FC = () => {
  const t = useT();
  const rows = [["isim", "İşletmen", w(91)], ["adres", "Atatürk Cd. No:12", w(93)], ["telefon", "0212 000 00 00", w(95)]] as const;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 600, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
        {LISTS.map(([name, icon], i) => {
          const k = pop(t, w(88) + i * 0.1, 0.3);
          return (
            <div key={name} style={{ ...card, padding: 24, transform: `scale(${k})` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: "#555" }}>{icon}{name}</div>
              {rows.map(([lab, val, a]) => {
                const on = t >= a;
                return (
                  <div key={lab} style={{ marginTop: 14, padding: "10px 14px", borderRadius: 12, background: on ? "#fff1e8" : "#f4f2ee", border: `2px solid ${on ? OR : "transparent"}`, fontFamily: fonts.sans, fontSize: 24, color: INK, display: "flex", justifyContent: "space-between" }}>
                    <span>{val}</span>{on && <span style={{ color: GREEN, fontWeight: 700 }}>✓</span>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      <Stamp text="EŞLEŞTİ" t={t} at={we(95) + 0.15} x={540} y={1100} rot={-10} color={GREEN} />
    </AbsoluteFill>
  );
};

/* ---------- H. follow ---------- */
const SceneFollow: React.FC = () => {
  const t = useT();
  const k = pop(t, w(103), 0.4);
  const done = t >= w(111) + 0.1;
  const press = interpolate(t, [w(111), w(111) + 0.08, w(111) + 0.2], [1, 0.92, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 60, paddingTop: 200 }}>
      <div style={{ transform: `scale(${0.85 + k * 0.15})`, opacity: Math.min(1, k) }}><Logo width={720} color={INK} /></div>
      <div style={{ transform: `scale(${press})`, padding: "28px 70px", borderRadius: 999, background: done ? "#fff" : OR, border: `4px solid ${OR}`, color: done ? OR : "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 48, opacity: pr(t, w(104), 0.3) }}>
        {done ? "Takip ediliyor ✓" : "Takip et"}
      </div>
      <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: 38, color: "#7a756e", opacity: pr(t, w(105), 0.3) }}>{HANDLE}</div>
    </AbsoluteFill>
  );
};

/* halftone transition: dots grow then shrink */
const Halftone: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const k = interpolate(t, [at - 0.25, at, at + 0.25], [0, 1, 0], clamp);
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
  const o = interpolate(t, [from, from + 0.15], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const Reel19Konum: React.FC = () => {
  const t = useT();
  const shake = t > w(16) && t < w(16) + 0.25 ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 16 : 0;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
        <Scene from={0} to={w(17) - 0.05}><SceneProfile /></Scene>
        <Scene from={w(17) - 0.05} to={w(36) - 0.1}><Hub showSlots={t >= w(30) - 0.1} /></Scene>
        <Scene from={w(36) - 0.1} to={w(40) - 0.1}><Hub showSlots /></Scene>
        <Scene from={w(40) - 0.1} to={w(51) - 0.1}><ScenePhone /></Scene>
        <Scene from={w(51) - 0.1} to={w(54) - 0.1}><Hub showSlots /></Scene>
        <Scene from={w(54) - 0.1} to={w(62) - 0.1}><SceneChat /></Scene>
        <Scene from={w(62) - 0.1} to={w(65) - 0.1}><Hub showSlots /></Scene>
        <Scene from={w(65) - 0.1} to={w(73) - 0.1}><SceneRoute /></Scene>
        <Scene from={w(73) - 0.1} to={w(75) - 0.1}><Hub showSlots /></Scene>
        <Scene from={w(75) - 0.1} to={w(88) - 0.1}><SceneComplaint /></Scene>
        <Scene from={w(88) - 0.1} to={w(96) - 0.1}><SceneNap /></Scene>
        <Scene from={w(96) - 0.1} to={w(103) - 0.1}><Hub showSlots /></Scene>
        <Scene from={w(103) - 0.1} to={END}><SceneFollow /></Scene>
      </AbsoluteFill>
      <Caption />
      <Halftone at={w(17) - 0.05} />
      <Halftone at={w(103) - 0.1} />
      <Audio src={staticFile("music19.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.16, 0.16, 0], clamp)} />
      <Audio src={staticFile("vo19.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
