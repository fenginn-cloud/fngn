// Reel 18 — "İşte biz buyuz." (agency intro: services, who we are, partnerships, objective)
// Timed to the reference's cuts. Music = the reference song's instrumental (vocals removed, music18.mp3);
// Turkish VO (vo18.mp3) is already placed on the timeline. Reference claims we can't verify for FNGN
// (client continents, partner logos) are replaced with general statements.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, SITE, fonts, s } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.2) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pio = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const useT = () => useCurrentFrame() / 30;
const END = 25.5;
export const REEL18_FRAMES = s(END);
const OR = LOGO_ORANGE, NAVY = LOGO_NAVY, BG = "#FBFAF8";
const blurIn = (t: number, a: number, d = 0.18) => ({ opacity: pr(t, a, d), filter: `blur(${(1 - pr(t, a, d)) * 12}px)` });

/* ---------- 1. services cascade (0 – 2.95) ---------- */
const SERVICES = ["Pazarlama Stratejisi", "E-posta Pazarlaması", "Web Sitesi", "Influencer Pazarlaması", "Sosyal Medya Yönetimi", "Reklam Kampanyaları", "Marka & Tasarım"];
const S1: React.FC = () => {
  const t = useT();
  const tumble = interpolate(t, [2.45, 2.95], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + tumble * 1.6}) rotate(${tumble * -12}deg)`, filter: `blur(${tumble * 18}px)` }}>
        {SERVICES.map((x, i) => {
          const a = 0.3 + i * 0.3;
          const k = interpolate(t, [a, a + 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
          const n = SERVICES.filter((_, j) => t >= 0.3 + j * 0.3).length;
          const y = 900 - (n - 1 - i) * 115 + (1 - k) * 60;
          const depth = n - 1 - i;
          return (
            <div key={x} style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 84 - depth * 6, color: NAVY, letterSpacing: "-0.03em", opacity: k * Math.max(0.15, 1 - depth * 0.22), filter: `blur(${depth * 1.2}px)` }}>{x}</div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. İşte biz buyuz. (2.95 – 5.35) ---------- */
const S2: React.FC = () => {
  const t = useT();
  const words: [string, number][] = [["İşte", 3.05], ["biz", 3.55], ["buyuz.", 3.95]];
  const cur = words.filter(([, a]) => t >= a).length - 1;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 96, color: NAVY, letterSpacing: "-0.03em" }}>
        {cur >= 0 && <span key={cur} style={{ display: "inline-block", ...blurIn(t, words[cur][1], 0.15), transform: `scale(${0.9 + pop(t, words[cur][1], 0.25) * 0.1})` }}>{t >= 3.95 ? "İşte biz buyuz." : words[cur][0]}</span>}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 3. Farklı sektörlerden markalar + flying screens (5.35 – 8.0) ---------- */
const SHOTS = ["site/fngn-mobile-tr.jpg", "ref/ink15a.png", "ref/sil16_pair.png", "ref/still09.png"];
const S3: React.FC = () => {
  const t = useT();
  const dots = pr(t, 5.4, 0.3);
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      {SHOTS.map((src, i) => {
        const a = 6.6 + i * 0.25;
        const k = interpolate(t, [a, a + 0.6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const pos = [[620, 380, -18], [-80, 1180, 14], [650, 1250, -10], [-60, 300, 12]][i];
        return (
          <div key={i} style={{ position: "absolute", left: pos[0] + (1 - k) * (i % 2 ? -500 : 500), top: pos[1], width: 520, height: 360, borderRadius: 20, overflow: "hidden", transform: `rotate(${pos[2]}deg) perspective(900px) rotateY(${(i % 2 ? 1 : -1) * 20}deg)`, boxShadow: "0 30px 70px -20px rgba(0,0,0,0.45)", opacity: k, background: "#111" }}>
            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", gap: 18, opacity: dots }}>
        {[0, 1].map((i) => <span key={i} style={{ width: 34, height: 34, borderRadius: 17, background: OR, transform: `scale(${1 + Math.sin(t * 8 + i * 2) * 0.15})`, boxShadow: `0 0 30px ${OR}` }} />)}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 940, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 64, color: NAVY, letterSpacing: "-0.02em", ...blurIn(t, 5.8) }}>
        Farklı sektörlerden <span style={{ color: OR }}>markalar</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. inbox card (8.0 – 10.05) ---------- */
const S4: React.FC = () => {
  const t = useT();
  const k = interpolate(t, [8.0, 8.5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left: 90, right: 90, top: 640, transform: `perspective(1200px) rotateX(${(1 - k) * 30}deg) rotateZ(${(1 - k) * -10}deg) scale(${0.8 + k * 0.2})`, opacity: k, background: "#fff", borderRadius: 36, padding: "44px 44px 60px", boxShadow: "0 40px 100px -30px rgba(0,0,0,0.25)" }}>
        <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 64, color: NAVY }}>Gelen kutusu</div>
        <div style={{ marginTop: 20, height: 70, borderRadius: 18, background: "#f1efec", display: "flex", alignItems: "center", paddingLeft: 26, fontFamily: fonts.sans, fontSize: 30, color: "#9a968f" }}>🔍  Ara</div>
        <div style={{ marginTop: 34, display: "flex", gap: 24, alignItems: "flex-start", opacity: pr(t, 8.6, 0.3) }}>
          <span style={{ width: 16, height: 16, borderRadius: 8, background: OR, marginTop: 40 }} />
          <div style={{ width: 96, height: 96, borderRadius: 22, background: OR, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={52} height={52} viewBox="0 0 24 24"><path d="M3 6h18v12H3z M3 6l9 7 9-7" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 40, color: NAVY }}>Farklı sektörler</div>
            <div style={{ fontFamily: fonts.sans, fontSize: 30, color: "#8a867f", lineHeight: 1.45, marginTop: 6 }}>Moda, mobilya, gıda, e-ticaret, sağlık, eğitim, turizm, inşaat…</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 5. chat bubbles (10.05 – 14.45) ---------- */
const BUBBLES: [string, number, string][] = [["Şeffaflığa dayalı", 10.4, OR], ["sürekli iletişimle", 11.4, NAVY], ["uzun soluklu ortaklıklar", 12.9, OR]];
const S5: React.FC = () => {
  const t = useT();
  const morph = interpolate(t, [10.05, 10.4], [0, 1], clamp);
  const out = pio(t, 14.2, 0.25);
  return (
    <AbsoluteFill style={{ background: BG }}>
      {t < 10.4 && <div style={{ position: "absolute", left: 540, top: 900, width: 320, height: 90, borderRadius: 45, transform: "translate(-50%,-50%)", background: morph < 0.5 ? "#d7a04a" : OR, opacity: morph }} />}
      <div style={{ position: "absolute", left: 80, right: 80, top: 760, display: "flex", flexDirection: "column", gap: 30, opacity: 1 - out, transform: `translateY(${-out * 200}px)` }}>
        {BUBBLES.map(([txt, a, col], i) => {
          const k = pop(t, a, 0.35);
          return (
            <div key={i} style={{ alignSelf: i === 1 ? "flex-end" : "flex-start", transform: `scale(${k})`, transformOrigin: i === 1 ? "100% 100%" : "0 100%", padding: "28px 44px", borderRadius: i === 1 ? "44px 44px 8px 44px" : "44px 44px 44px 8px", background: col, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 52, boxShadow: "0 20px 50px -20px rgba(0,0,0,0.35)" }}>{txt}</div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. Amacımız: (14.45 – 16.6) ---------- */
const S6: React.FC = () => {
  const t = useT();
  const rot = interpolate(t, [14.45, 15.6], [-20, 60], clamp);
  const ruler = pr(t, 15.6, 0.4);
  const darken = pr(t, 15.5, 0.6);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${darken > 0.5 ? "#1a1716" : "#e9e6e2"}, ${darken > 0.5 ? "#2a2420" : "#d8d4cf"})` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: 76, color: darken > 0.5 ? "#fff" : NAVY, ...blurIn(t, 14.9) }}>Amacımız tek:</div>
      {t < 15.6 && <div style={{ position: "absolute", left: 340, top: 1010, width: 400, height: 14, borderRadius: 7, background: "#fff", boxShadow: "0 0 40px #fff", transform: `rotate(${rot}deg)` }} />}
      <div style={{ position: "absolute", left: 140, right: 140, top: 1020, display: "flex", justifyContent: "space-between", opacity: ruler }}>
        {Array.from({ length: 21 }).map((_, i) => <span key={i} style={{ width: 6, height: i % 5 ? 40 : 70, borderRadius: 3, background: "#fff", opacity: 0.85 }} />)}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 7. camera UI: Markanı öne çıkarmak. (16.6 – 20.35) ---------- */
const S7: React.FC = () => {
  const t = useT();
  const words: [string, number][] = [["Markanı", 17.75], ["öne", 18.35], ["çıkarmak.", 18.7]];
  const cur = words.filter(([, a]) => t >= a).length - 1;
  const rec = t >= 17.4;
  const secs = Math.max(0, Math.floor((t - 17.4) * 1));
  const shift = interpolate(t, [16.6, 20.3], [0, -120], clamp);
  return (
    <AbsoluteFill style={{ background: "#0c0a09", overflow: "hidden" }}>
      <Img src={staticFile("ref/ink15a.png")} style={{ position: "absolute", left: -200 + shift, top: 300, width: 1500, height: 1225, objectFit: "cover", filter: "blur(10px) brightness(0.45) sepia(0.6) hue-rotate(-15deg)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center" }}>
        <span style={{ padding: "8px 18px", borderRadius: 10, background: rec ? "#e0262b" : "rgba(255,255,255,0.15)", fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: "#fff" }}>00:00:{String(secs).padStart(2, "0")}</span>
      </div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 720, height: 360, border: "3px solid rgba(255,255,255,0.7)", opacity: pr(t, 17.2, 0.3) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 96, lineHeight: 1.12, color: "#fff", letterSpacing: "-0.02em", textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>
        {cur >= 0 && <span key={cur} style={{ display: "inline-block", ...blurIn(t, words[cur][1], 0.12) }}>{t >= 19.1 ? <>Markanı<br /><span style={{ color: OR }}>öne çıkarmak.</span></> : words[cur][0]}</span>}
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 1240, display: "flex", justifyContent: "space-between" }}>
        {Array.from({ length: 31 }).map((_, i) => <span key={i} style={{ width: 4, height: i % 5 ? 26 : 48, background: "#fff", opacity: 0.7 }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1330, display: "flex", justifyContent: "center", gap: 46, fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, letterSpacing: "0.12em", color: "rgba(255,255,255,0.65)" }}>
        {["SİNEMA", "VİDEO", "FOTO", "PORTRE"].map((x, i) => <span key={x} style={{ color: i === 1 ? "#ffd27a" : undefined }}>{x}</span>)}
      </div>
      <div style={{ position: "absolute", left: 540, top: 1560, transform: "translate(-50%,-50%)", width: 150, height: 150, borderRadius: 75, border: "8px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ width: rec ? 60 : 118, height: rec ? 60 : 118, borderRadius: rec ? 12 : 59, background: "#e0262b", transition: "none" }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 8. logo + end card (20.35 – END) ---------- */
const S8: React.FC = () => {
  const t = useT();
  const k = pop(t, 20.5, 0.45);
  const dark = t >= 23.4;
  return (
    <AbsoluteFill style={{ background: dark ? "#3c3c3c" : BG, alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
      {!dark ? (
        <>
          <div style={{ fontFamily: fonts.sans, fontSize: 34, color: "#8a867f", letterSpacing: "0.04em", ...blurIn(t, 20.4) }}>Markan için tek adres</div>
          <div style={{ transform: `scale(${0.85 + k * 0.15})`, opacity: Math.min(1, k) }}><Logo width={700} color={NAVY} /></div>
          <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: 34, color: NAVY, ...blurIn(t, 21.6) }}>{SITE}</div>
        </>
      ) : (
        <>
          <svg width={150} height={150} viewBox="0 0 24 24" style={{ transform: `scale(${pop(t, 23.45, 0.35)})` }}>
            <defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset="0.5" stopColor={OR} /><stop offset="1" stopColor="#962fbf" /></linearGradient></defs>
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke={Math.floor(t * 2) % 2 ? "url(#ig)" : "#fff"} strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4.2" fill="none" stroke={Math.floor(t * 2) % 2 ? "url(#ig)" : "#fff"} strokeWidth="1.8" />
            <circle cx="17.2" cy="6.8" r="1.1" fill="#fff" />
          </svg>
          <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 40, letterSpacing: "0.08em", color: "#fff", opacity: pr(t, 23.6, 0.3) }}>{HANDLE.toUpperCase()}</div>
          <div style={{ marginTop: 30, opacity: pr(t, 23.9, 0.4) }}><Logo width={300} /></div>
        </>
      )}
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill>{children}</AbsoluteFill>;
};

export const Reel18Biz: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <Scene from={0} to={2.95}><S1 /></Scene>
    <Scene from={2.95} to={5.35}><S2 /></Scene>
    <Scene from={5.35} to={8.0}><S3 /></Scene>
    <Scene from={8.0} to={10.05}><S4 /></Scene>
    <Scene from={10.05} to={14.45}><S5 /></Scene>
    <Scene from={14.45} to={16.6}><S6 /></Scene>
    <Scene from={16.6} to={20.35}><S7 /></Scene>
    <Scene from={20.35} to={END}><S8 /></Scene>
    <Audio src={staticFile("music18.mp3")} volume={(f) => 0.7 * interpolate(f / 30, [0, END - 0.8, END], [1, 1, 0], clamp)} />
    <Audio src={staticFile("vo18.mp3")} volume={1.3} />
  </AbsoluteFill>
);
