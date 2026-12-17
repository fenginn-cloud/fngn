// Reel 28 — "Kimse aslında bir web sitesi istemez." Aimed at business owners: you want calls, bookings, customers,
// sales and trust; most agencies pitch pages and animations; a dentist lies awake thinking about empty appointment
// slots, not typography; FNGN starts from "what should a visitor do?", designs the site around that action
// (reviews → trust, tap-to-call → calls, easy booking → full calendar) and sells the result. CTA "DM'den yaz".
// Dark look with orange glow (reference), caption key words on orange pills, Reel 19 halftone. No presenter.
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S28, VO28_END, W28 } from "./words28";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const useT = () => useCurrentFrame() / 30;
const END = VO28_END + 2.6;
export const REEL28_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W28.find(([x, a]) => x.startsWith(word) && a >= S28[sent] - 0.01); return w ? w[1] : S28[sent]; };

const OR = LOGO_ORANGE, GREEN = "#2fbf71", RED = "#ff4d3d";
const glow = `0 0 0 2px rgba(234,108,45,0.55), 0 0 40px -6px rgba(234,108,45,0.65)`;
const panel: React.CSSProperties = { background: "linear-gradient(180deg,#191b24,#12131a)", borderRadius: 26, boxShadow: `${glow}, 0 40px 80px -30px rgba(0,0,0,0.8)` };

const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(110% 70% at 50% 35%, #1d1f2b 0%, #0e0f15 60%, #07080b 100%)" }}>
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)", backgroundSize: "36px 36px" }} />
    <AbsoluteFill style={{ background: "radial-gradient(60% 35% at 50% 40%, rgba(234,108,45,0.12), transparent 70%)" }} />
  </AbsoluteFill>
);

/* ---------- caption with orange pill on the key word ---------- */
const CHUNKS: number[][] = (() => {
  const out: number[][] = [];
  let cur: number[] = [];
  const starts = new Set(S28.map((st) => W28.findIndex(([, a]) => a >= st - 0.01)));
  W28.forEach(([w], i) => {
    if (starts.has(i) && cur.length) { out.push(cur); cur = []; }
    cur.push(i);
    const len = cur.map((j) => W28[j][0].length).reduce((x, y) => x + y + 1, 0);
    if (/[,.:!?"]$/.test(w) || cur.length >= 3 || len > 18) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
const KEY = new Set(["Kimse", "istemez.", "telefon,", "randevu,", "müşteri,", "satış", "güven.", "ajans", "animasyonları", "yazı", "tipi", "düşünmez.", "randevu", "buradan", "ne", "yapmasını", "Aramasını", "teklif", "soruna", "adımı", "güven", "telefonu", "takvimi", "sonucu", "satıyoruz.", "birlikte", "DM'den"]);
const Caption: React.FC = () => {
  const t = useT();
  let ci = -1;
  for (let k = 0; k < CHUNKS.length; k++) if (t >= W28[CHUNKS[k][0]][1] - 0.06) ci = k;
  if (ci < 0 || t > VO28_END + 0.3) return null;
  const g = CHUNKS[ci];
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 1470, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 16px", fontFamily: fonts.display, fontWeight: 800, fontSize: 70, lineHeight: 1.1, color: "#fff", letterSpacing: "-0.02em" }}>
      {g.map((i) => {
        const on = pr(t, W28[i][1] - 0.05, 0.14);
        const key = KEY.has(W28[i][0]);
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 6}px)`, transform: `scale(${0.9 + 0.1 * on})`, ...(key ? { background: OR, borderRadius: 12, padding: "0 14px" } : { textShadow: "0 4px 18px rgba(0,0,0,0.6)" }) }}>{W28[i][0]}</span>;
      })}
    </div>
  );
};

/* ---------- 0. nobody wants a website ---------- */
const SceneSite: React.FC = () => {
  const t = useT();
  const strike = pr(t, at("istemez.", 0) - 0.1, 0.35);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 160, top: 520, width: 760, height: 520, borderRadius: 24, background: "#f4f5f8", overflow: "hidden", transform: `rotate(-4deg) scale(${pop(t, 0.05, 0.5)})`, boxShadow: "0 40px 80px -30px rgba(0,0,0,0.8)" }}>
        <div style={{ height: 46, background: "#e3e5ea", display: "flex", alignItems: "center", gap: 9, padding: "0 18px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}</div>
        <div style={{ padding: 34, display: "flex", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <div style={{ height: 30, width: "80%", background: "#1d2030", borderRadius: 6 }} />
            <div style={{ height: 30, width: "55%", background: "#1d2030", borderRadius: 6, marginTop: 12 }} />
            {[0.9, 0.75, 0.85].map((w, i) => <div key={i} style={{ height: 12, width: `${w * 100}%`, background: "#d3d6de", borderRadius: 6, marginTop: 16 }} />)}
            <div style={{ marginTop: 24, width: 170, height: 46, borderRadius: 12, background: OR }} />
          </div>
          <div style={{ width: 260, height: 300, borderRadius: 16, background: "#d9dde6" }} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={170} y1={1060} x2={170 + 740 * strike} y2={1060 - 560 * strike} stroke={RED} strokeWidth={22} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- 1. what clients want ---------- */
const WANTS: [string, string, string][] = [["📞", "Daha çok telefon", "telefon,"], ["📅", "Daha çok randevu", "randevu,"], ["👥", "Daha çok müşteri", "müşteri,"], ["💳", "Daha çok satış", "satış"], ["⭐", "Daha çok güven", "güven."]];
const SceneWants: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 76, color: "#fff", lineHeight: 1, opacity: pr(t, S28[1], 0.3) }}>İşletmen<br /><span style={{ fontFamily: fonts.serif, fontWeight: 400, fontStyle: "italic", color: OR }}>ne istiyor?</span></div>
      {WANTS.map(([ic, l, w], i) => {
        const k = pop(t, at(w, 1) - 0.1, 0.35);
        return (
          <div key={l} style={{ position: "absolute", left: 190, right: 190, top: 610 + i * 150, height: 120, ...panel, display: "flex", alignItems: "center", gap: 26, padding: "0 34px", opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * -60}px)` }}>
            <span style={{ fontSize: 54 }}>{ic}</span>
            <span style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 44, color: "#fff" }}>{l}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- 2. agency pitch: pages, animations, features ---------- */
const ScenePitch: React.FC = () => {
  const t = useT();
  const items: [string, string][] = [["12 sayfa", "sayfaları,"], ["Animasyonlar", "animasyonları"], ["Parallax efekt", "özellikleri"], ["Özel yazı tipi", "özellikleri"], ["Kaydırma efektleri", "anlatır."]];
  const yawn = pr(t, at("anlatır.", 2) + 0.2, 0.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 200, right: 200, top: 420, ...panel, padding: "40px 46px", transform: `scale(${pop(t, S28[2], 0.4)})` }}>
        <div style={{ fontFamily: fonts.serif, fontStyle: "italic", fontSize: 44, color: "rgba(255,255,255,0.75)" }}>Ajansın sunumu</div>
        {items.map(([l, w], i) => {
          const k = pr(t, at(w, 2) - 0.1 + (i === 3 ? 0.3 : 0), 0.25);
          return (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 24, opacity: k * (1 - yawn * 0.55) }}>
              <span style={{ width: 22, height: 22, borderRadius: 5, background: OR }} />
              <span style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 42, color: "#fff" }}>{l}</span>
            </div>
          );
        })}
        {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ height: 10, borderRadius: 5, background: "rgba(255,255,255,0.12)", marginTop: 16, width: `${[90, 70, 85, 60, 80, 50][i]}%` }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, textAlign: "center", fontSize: 120, opacity: yawn, transform: `scale(${0.6 + 0.4 * yawn})` }}>🥱</div>
    </AbsoluteFill>
  );
};

/* ---------- 3–4. the dentist at night ---------- */
const SceneNight: React.FC = () => {
  const t = useT();
  const worry = t >= S28[4] - 0.1;
  const cross = pr(t, at("düşünmez.", 3), 0.3);
  const booked = [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0];
  return (
    <AbsoluteFill>
      <svg width={1080} height={700} viewBox="0 0 1080 700" style={{ position: "absolute", left: 0, top: 720, opacity: pr(t, S28[3], 0.4) }}>
        <circle cx={880} cy={110} r={60} fill="#f3e6c8" opacity={0.85} />
        <circle cx={905} cy={95} r={55} fill="#0e0f15" />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={random(`sy${i}`) * 260} r={2 + random(`sr${i}`) * 2} fill="#fff" opacity={0.25 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
        <rect x={160} y={470} width={760} height={110} rx={24} fill="#272a38" />
        <rect x={180} y={420} width={720} height={90} rx={30} fill="#3a3f55" />
        <rect x={190} y={400} width={190} height={70} rx={30} fill="#e9e3d6" />
        <circle cx={300} cy={385} r={52} fill="#d6b08c" />
        <path d="M250 370 Q300 310 352 372 Q330 345 300 345 Q270 345 250 370Z" fill="#2c2018" />
        <circle cx={283} cy={385} r={5} fill="#2c2018" /><circle cx={318} cy={385} r={5} fill="#2c2018" />
        <path d="M380 420 Q600 380 900 430 L900 500 L380 500 Z" fill="#4a5070" />
        <rect x={180} y={580} width={24} height={70} fill="#272a38" /><rect x={876} y={580} width={24} height={70} fill="#272a38" />
      </svg>
      {/* thought bubble */}
      <div style={{ position: "absolute", left: 150, right: 150, top: 330, ...panel, padding: "32px 38px", minHeight: 240, transform: `scale(${pop(t, at("\"Sitemin", 3) - 0.15, 0.4)})` }}>
        {!worry ? (
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <div style={{ fontFamily: fonts.serif, fontSize: 150, color: "#fff", lineHeight: 1, position: "relative" }}>Aa<div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 14, background: RED, borderRadius: 7, transform: `rotate(-14deg) scaleX(${cross})`, transformOrigin: "0 50%" }} /></div>
            <div style={{ fontFamily: fonts.sans, fontSize: 38, color: "rgba(255,255,255,0.8)", lineHeight: 1.3 }}>“Sitemin yazı tipi daha güzel olmalı…”</div>
          </div>
        ) : (
          <>
            <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 42, color: "#fff", lineHeight: 1.25 }}>“Neden yeterince <span style={{ color: OR }}>randevu</span> gelmiyor?”</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, fontFamily: "monospace", fontSize: 20, color: "rgba(255,255,255,0.5)" }}><span>BU HAFTA</span><span style={{ color: RED }}>5 / 25 dolu</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginTop: 10 }}>
              {booked.map((b, i) => <div key={i} style={{ height: 30, borderRadius: 6, background: b ? OR : "rgba(255,255,255,0.07)" }} />)}
            </div>
          </>
        )}
      </div>
      <div style={{ position: "absolute", left: 260, top: 590, width: 34, height: 34, borderRadius: 17, ...panel }} />
      <div style={{ position: "absolute", left: 238, top: 640, width: 20, height: 20, borderRadius: 10, ...panel }} />
    </AbsoluteFill>
  );
};

/* ---------- 5–6. what should the visitor do? ---------- */
const SceneAction: React.FC = () => {
  const t = useT();
  const steps = 5;
  const k = pr(t, at("Siteye", 5) - 0.2, 1.4);
  const opts: [string, string, string][] = [["📞", "Arasın", "Aramasını"], ["📅", "Randevu alsın", "randevu"], ["📝", "Teklif istesin", "teklif"]];
  const showOpts = t >= S28[6] - 0.1;
  return (
    <AbsoluteFill>
      {!showOpts ? (
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 420 }}>
          <path d={`M140 820 Q500 760 920 120`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={4} strokeDasharray="10 12" />
          {Array.from({ length: steps }).map((_, i) => {
            const p = i / (steps - 1);
            const x = 140 + (920 - 140) * p, y = 820 - (820 - 120) * Math.pow(p, 1.4);
            const on = pr(t, at("Siteye", 5) - 0.2 + i * 0.28, 0.3);
            const last = i === steps - 1;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${0.4 + 0.6 * on})`} opacity={on}>
                <rect x={-42} y={-42} width={84} height={84} rx={18} fill={last ? OR : "#1b1d27"} stroke={OR} strokeWidth={4} />
                <text y={last ? 22 : 16} textAnchor="middle" fontSize={last ? 60 : 44} fontWeight={800} fill="#fff" fontFamily={fonts.display}>{last ? "?" : "👤"}</text>
              </g>
            );
          })}
          <text x={140} y={880} fontFamily={fonts.sans} fontSize={30} fill="rgba(255,255,255,0.6)" opacity={k}>Ziyaretçi siteye girdi…</text>
        </svg>
      ) : (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: fonts.serif, fontStyle: "italic", fontSize: 60, color: "#fff" }}>Ziyaretçi ne yapsın?</div>
          {opts.map(([ic, l, w], i) => {
            const kk = pop(t, at(w, 6) - 0.1, 0.35);
            return (
              <div key={l} style={{ position: "absolute", left: 210, right: 210, top: 540 + i * 210, height: 170, ...panel, display: "flex", alignItems: "center", gap: 30, padding: "0 44px", transform: `scale(${kk})` }}>
                <span style={{ fontSize: 76 }}>{ic}</span>
                <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: "#fff" }}>{l}</span>
              </div>
            );
          })}
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 7–8. site built around the action ---------- */
const ScenePhone: React.FC = () => {
  const t = useT();
  const links: [string, string, string, number][] = [["⭐", "Güven", "Yorumlar", 0], ["📞", "Telefon", "tek", 1], ["📅", "Randevu", "kolay", 2]];
  const yOf = [420, 600, 760];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 90, top: 400, width: 420, height: 860, borderRadius: 60, background: "#000", padding: 14, boxShadow: `${glow}, 0 40px 80px -30px rgba(0,0,0,0.8)`, transform: `translateY(${(1 - pr(t, S28[7], 0.5)) * 100}px)`, opacity: pr(t, S28[7], 0.4) }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 48, background: "#fff", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 14, width: 120, height: 32, marginLeft: -60, borderRadius: 16, background: "#000" }} />
          <div style={{ padding: "66px 26px 0" }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 22, color: "#1d2030" }}>GÜLÜŞ DİŞ KLİNİĞİ</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 38, lineHeight: 1.05, color: "#1d2030", marginTop: 18 }}>Adapazarı&apos;nda <span style={{ color: "#1c5fd6" }}>implant ve diş beyazlatma</span></div>
            <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 14, background: "#fff7e8", fontFamily: fonts.sans, fontSize: 20, color: "#1d2030", outline: t >= at("Yorumlar", 8) - 0.1 ? `3px solid ${OR}` : "none" }}><span style={{ color: "#fbbc05" }}>★★★★★</span> 4,9 · 318 Google yorumu</div>
            <div style={{ marginTop: 18, padding: "18px 0", borderRadius: 16, background: GREEN, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 24, boxShadow: t >= at("tek", 8) - 0.1 ? `0 0 0 ${6 + Math.sin(t * 8) * 4}px rgba(47,191,113,0.35)` : "none" }}>📞 Hemen ara</div>
            <div style={{ marginTop: 14, padding: "18px 0", borderRadius: 16, background: OR, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 24, boxShadow: t >= at("kolay", 8) - 0.1 ? `0 0 0 ${6 + Math.sin(t * 8) * 4}px rgba(234,108,45,0.35)` : "none" }}>📅 Online randevu al</div>
            <div style={{ display: "flex", gap: 8, marginTop: 18 }}>{["Pzt", "Sal", "Çar", "Per"].map((d) => <div key={d} style={{ flex: 1, padding: "10px 0", borderRadius: 10, background: "#f1f3f7", textAlign: "center", fontFamily: fonts.sans, fontSize: 17, color: "#555" }}>{d}</div>)}</div>
            {[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 10, width: `${w * 100}%`, background: "#eceef2", borderRadius: 5, marginTop: 14 }} />)}
          </div>
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {links.map(([, , w, i]) => {
          const k = pr(t, at(w, 8) - 0.1, 0.4);
          const y0 = [690, 790, 880][i], y1 = yOf[i] + 300;
          return <path key={i} d={`M470 ${y0} C 560 ${y0}, 560 ${y1}, ${470 + 160 * k} ${y0 + (y1 - y0) * k}`} fill="none" stroke={OR} strokeWidth={4} opacity={k} />;
        })}
      </svg>
      {links.map(([ic, l, w, i]) => {
        const k = pop(t, at(w, 8) + 0.1, 0.35);
        return (
          <div key={l} style={{ position: "absolute", left: 640, top: yOf[i] + 260, width: 360, height: 90, ...panel, borderRadius: 18, display: "flex", alignItems: "center", gap: 18, padding: "0 26px", transform: `scale(${k})` }}>
            <span style={{ fontSize: 40 }}>{ic}</span><span style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 38, color: "#fff" }}>{l}</span>
          </div>
        );
      })}
      {t < S28[8] - 0.1 && <div style={{ position: "absolute", left: 600, top: 680, width: 420, fontFamily: fonts.serif, fontStyle: "italic", fontSize: 50, color: "#fff", lineHeight: 1.15, opacity: pr(t, at("siteyi", 7), 0.4) }}>Her parça tek bir adım için:<br /><span style={{ color: OR }}>randevu.</span></div>}
    </AbsoluteFill>
  );
};

/* ---------- 9. the result: calendar fills ---------- */
const SceneResult: React.FC = () => {
  const t = useT();
  const a = S28[9];
  const order = Array.from({ length: 25 }, (_, i) => i).sort((x, y) => random(`o${x}`) - random(`o${y}`));
  const base = new Set([0, 3, 7, 12, 18]);
  const n = Math.round(5 + 18 * pr(t, a + 0.2, 2.2));
  const filled = new Set<number>(base);
  for (const i of order) { if (filled.size >= n) break; filled.add(i); }
  const done = n >= 23;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 130, right: 130, top: 440, ...panel, padding: "34px 36px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 26, color: "rgba(255,255,255,0.55)" }}><span>BU HAFTA</span><span style={{ color: done ? GREEN : OR, fontWeight: 700 }}>{n} / 25 dolu</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginTop: 20 }}>
          {["Pzt", "Sal", "Çar", "Per", "Cum"].map((d) => <div key={d} style={{ textAlign: "center", fontFamily: fonts.sans, fontSize: 22, color: "rgba(255,255,255,0.5)" }}>{d}</div>)}
          {Array.from({ length: 25 }).map((_, i) => <div key={i} style={{ height: 70, borderRadius: 10, background: filled.has(i) ? OR : "rgba(255,255,255,0.07)", boxShadow: filled.has(i) ? "0 0 18px -4px rgba(234,108,45,0.9)" : "none" }} />)}
        </div>
        <div style={{ height: 10, borderRadius: 5, background: "rgba(255,255,255,0.08)", marginTop: 26 }}><div style={{ width: `${(n / 25) * 100}%`, height: 10, borderRadius: 5, background: done ? GREEN : OR }} /></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, textAlign: "center", opacity: pr(t, at("sonucu", 9), 0.3) }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: "#fff" }}>Site değil, <span style={{ color: OR }}>sonuç.</span></span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1260, textAlign: "center", fontFamily: "monospace", fontSize: 20, color: "rgba(255,255,255,0.35)" }}>TEMSİLİ ÖRNEK</div>
    </AbsoluteFill>
  );
};

/* ---------- 10. CTA ---------- */
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S28[10];
  const dm = at("DM'den", 10);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, right: 120, top: 430, ...panel, padding: "36px 40px", transform: `scale(${pop(t, a, 0.4)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ padding: "6px 14px", borderRadius: 10, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 24 }}>FNGN</span>
          <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 38, color: "#fff" }}>Sonuç odaklı web sitesi</span>
        </div>
        {[["1", "Siten sana ne getirmeli? Birlikte belirleyelim"], ["2", "Siteyi o tek adım için tasarlayalım"], ["3", "Telefon çalsın, takvim dolsun"]].map(([n, l], i) => {
          const k = pr(t, a + 0.3 + i * 0.35, 0.3);
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 24, opacity: k, transform: `translateX(${(1 - k) * -30}px)` }}>
              <span style={{ width: 48, height: 48, borderRadius: 24, background: "rgba(234,108,45,0.15)", border: `2px solid ${OR}`, color: OR, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 26, flexShrink: 0 }}>{n}</span>
              <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: "#fff", lineHeight: 1.2 }}>{l}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 120, top: 1030, padding: "22px 34px", borderRadius: "30px 30px 6px 30px", background: `linear-gradient(135deg, #7b3fe4, ${OR})`, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 38, transform: `scale(${pop(t, dm - 0.1, 0.35)})`, transformOrigin: "100% 100%" }}>Merhaba, sitem için görüşelim 👋</div>
      <div style={{ position: "absolute", left: 120, top: 1170, padding: "20px 30px", borderRadius: "30px 30px 30px 6px", background: "#262833", color: "#fff", fontFamily: fonts.sans, fontSize: 34, opacity: pr(t, dm + 0.6, 0.3), transform: `translateY(${(1 - pr(t, dm + 0.6, 0.3)) * 20}px)` }}>Hemen bakalım 🙌</div>
    </AbsoluteFill>
  );
};

/* halftone transition */
const Halftone: React.FC<{ at: number }> = ({ at: a }) => {
  const t = useT();
  const k = interpolate(t, [a - 0.2, a, a + 0.2], [0, 1, 0], clamp);
  if (k <= 0) return null;
  const dots = [];
  for (let y = 0; y < 1920; y += 60) for (let x = 0; x < 1080; x += 60) {
    const d = Math.hypot(x - 540, y - 960) / 1100;
    dots.push(<circle key={`${x}-${y}`} cx={x + ((y / 60) % 2) * 30} cy={y} r={Math.max(0, 44 * k - d * 18)} fill={OR} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{dots}</svg>;
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel28Sonuc: React.FC = () => {
  const t = useT();
  const B = (i: number) => S28[i] - 0.1;
  const endA = VO28_END + 0.4;
  const hit = [at("istemez.", 0), at("düşünmez.", 3)].find((h) => t > h && t < h + 0.22);
  const shake = hit !== undefined ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 16 : 0;
  return (
    <AbsoluteFill style={{ background: "#0e0f15" }}>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA, 0.4), transform: `translateX(${shake}px)` }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 80, display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em" }}><span>FNGN DİJİTAL</span><span>{HANDLE}</span></div>
        <Scene from={0} to={B(1)}><SceneSite /></Scene>
        <Scene from={B(1)} to={B(2)}><SceneWants /></Scene>
        <Scene from={B(2)} to={B(3)}><ScenePitch /></Scene>
        <Scene from={B(3)} to={B(5)}><SceneNight /></Scene>
        <Scene from={B(5)} to={B(7)}><SceneAction /></Scene>
        <Scene from={B(7)} to={B(9)}><ScenePhone /></Scene>
        <Scene from={B(9)} to={B(10)}><SceneResult /></Scene>
        <Scene from={B(10)} to={END}><SceneCTA /></Scene>
        <Caption />
      </AbsoluteFill>
      {[3, 5, 7, 9].map((i) => <Halftone key={i} at={B(i)} />)}
      {t > endA + 0.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: pr(t, endA + 0.4, 0.5) }}><Logo width={480} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: "#fff" }}>{HANDLE}</span><span style={{ fontFamily: "monospace", fontSize: 24, color: "rgba(255,255,255,0.6)" }}>DM&apos;den yazın</span></div>}
      <Audio src={staticFile("music28.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1.2, END], [0, 0.14, 0.14, 0], clamp)} />
      <Audio src={staticFile("vo28.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
