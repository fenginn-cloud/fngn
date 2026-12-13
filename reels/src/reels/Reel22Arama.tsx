// Reel 22 — "Google'da yeni birinci sıra bu." How a local service business gets named in Google's AI answer, 5 steps
// + secret (AI site audit scored out of 100) + comment "ARAMA" CTA. Orange grid background, short caption chunks, and a
// talking sticker head made from 6 still expressions (public/avatar/*.png) driven by the VO character timeline (VIS22).
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S22, VIS22, VO22_END, W22 } from "./words22";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pio = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const useT = () => useCurrentFrame() / 30;
const END = VO22_END;
export const REEL22_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W22.find(([x, a]) => x.startsWith(word) && a >= S22[sent] - 0.01); return w ? w[1] : S22[sent]; };

const INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#e3ded6", GREEN = "#1f9d55", BLUE = "#1a73e8", RED = "#e0262b";
const card: React.CSSProperties = { background: "#fff", borderRadius: 26, boxShadow: "0 30px 70px -30px rgba(40,15,0,0.55)" };
const TOP = 230; // top of the card area

/* ---------- background ---------- */
const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 35%, #F0844A 0%, ${OR} 45%, #C9521C 100%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.18 }}>
      {Array.from({ length: 19 }).map((_, i) => <line key={`v${i}`} x1={i * 60} y1={0} x2={i * 60} y2={1920} stroke="#fff" strokeWidth={1.5} />)}
      {Array.from({ length: 33 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 60} x2={1080} y2={i * 60} stroke="#fff" strokeWidth={1.5} />)}
    </svg>
  </AbsoluteFill>
);

/* ---------- caption chunks (2–3 words, spoken words white, upcoming dim) ---------- */
const CHUNKS: number[][] = (() => {
  const out: number[][] = [];
  let cur: number[] = [];
  const sentStart = new Set(S22.map((st) => W22.findIndex(([, a]) => a >= st - 0.01)));
  W22.forEach(([w], i) => {
    if (sentStart.has(i) && cur.length) { out.push(cur); cur = []; }
    cur.push(i);
    const len = cur.map((j) => W22[j][0].length).reduce((x, y) => x + y + 1, 0);
    if (/[,.:!?]$/.test(w) || cur.length >= 3 || len > 18) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
const Caption: React.FC<{ y: number }> = ({ y }) => {
  const t = useT();
  let ci = -1;
  for (let k = 0; k < CHUNKS.length; k++) if (t >= W22[CHUNKS[k][0]][1] - 0.08) ci = k;
  if (ci < 0) return null;
  const g = CHUNKS[ci];
  const last = W22[g[g.length - 1]][2];
  const next = ci + 1 < CHUNKS.length ? W22[CHUNKS[ci + 1][0]][1] : 1e9;
  if (t > last + 0.8 && t < next - 0.08) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "12px 26px", borderRadius: 14, background: "#1d1d22", fontFamily: fonts.sans, fontWeight: 600, fontSize: 54, letterSpacing: "-0.01em", display: "flex", gap: 14, transform: `scale(${0.96 + pr(t, W22[g[0]][1] - 0.08, 0.12) * 0.04})` }}>
        {g.map((i) => <span key={i} style={{ color: t >= W22[i][1] - 0.04 ? "#fff" : "rgba(255,255,255,0.38)" }}>{W22[i][0]}</span>)}
      </div>
    </div>
  );
};

/* ---------- talking sticker head ---------- */
const FACES = ["closed", "half", "open", "o", "blink", "wow"];
const WOWS = () => [S22[5], at("şaşırırsın.", 8), S22[21], at("100", 22)];
const mouthAt = (t: number) => {
  let lo = 0, hi = VIS22.length - 1, idx = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (VIS22[m][0] <= t) { idx = m; lo = m + 1; } else hi = m - 1; }
  if (idx < 0) return 0;
  const [tm, sh] = VIS22[idx];
  return t - tm > 0.14 ? 0 : sh;
};
const Head: React.FC<{ big: number }> = ({ big }) => {
  const t = useT();
  const wow = WOWS().some((a) => t >= a - 0.05 && t < a + 0.55);
  let face = mouthAt(t);
  const talking = face !== 0;
  const bt = t % 3.4;
  if (!talking && !wow && bt > 3.25) face = 4;
  if (wow) face = 5;
  const size = interpolate(big, [0, 1], [460, 640]);
  const cy = interpolate(big, [0, 1], [1470, 1080]);
  const rot = Math.sin(t * 1.7) * 2.5 + (talking ? Math.sin(t * 7) * 1.2 : 0);
  const bob = Math.sin(t * 2.3) * 6 + (talking ? Math.abs(Math.sin(t * 9)) * -5 : 0);
  return (
    <div style={{ position: "absolute", left: 540 - size / 2, top: cy - size / 2 + bob, width: size, height: size, transform: `rotate(${rot}deg) scale(${wow ? 1.05 : 1})`, filter: "drop-shadow(0 24px 30px rgba(60,20,0,0.35))" }}>
      {FACES.map((f, i) => <Img key={f} src={staticFile(`avatar/${f}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: i === face ? 1 : 0 }} />)}
    </div>
  );
};

/* ---------- step progress (5 steps + lock) ---------- */
const Stepper: React.FC = () => {
  const t = useT();
  if (t < S22[5]) return null;
  const starts = [S22[6], S22[9], S22[12], S22[15], S22[18]];
  const done = starts.filter((a) => t >= a).length;
  const unlocked = t >= S22[21];
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: 120, display: "flex", alignItems: "center", opacity: pr(t, S22[5], 0.4) }}>
      {starts.map((_, i) => (
        <React.Fragment key={i}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: i < done ? "#fff" : "rgba(255,255,255,0.3)", border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 20, color: OR, transform: `scale(${i === done - 1 ? 1 + (1 - pr(t, starts[i], 0.3)) * 0.4 : 1})` }}>{i < done ? i + 1 : ""}</div>
          <div style={{ flex: 1, height: 4, background: i < done - 1 || (i === done - 1 && unlocked) ? "#fff" : "rgba(255,255,255,0.35)" }} />
        </React.Fragment>
      ))}
      <div style={{ width: 62, height: 62, borderRadius: 31, background: unlocked ? "#fff" : INK, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, transform: `scale(${1 + (t < S22[21] ? Math.sin(t * 5) * 0.05 : (1 - pr(t, S22[21], 0.4)) * 0.4)})` }}>{unlocked ? "🔓" : "🔒"}</div>
    </div>
  );
};

/* ---------- shared bits ---------- */
const Stamp: React.FC<{ text: string; t: number; a: number; x: number; y: number; rot?: number; color?: string; size?: number }> = ({ text, t, a, x, y, rot = -10, color = RED, size = 70 }) => {
  if (t < a) return null;
  const k = interpolate(t, [a, a + 0.18], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: pr(t, a, 0.08), padding: "6px 26px", border: `7px solid ${color}`, borderRadius: 14, fontFamily: fonts.display, fontWeight: 800, fontSize: size, color, background: "rgba(255,255,255,0.92)", whiteSpace: "nowrap" }}>{text}</div>;
};
const GWord: React.FC<{ size?: number }> = ({ size = 34 }) => <span style={{ display: "inline-flex" }}>{["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"].map((c, i) => <span key={i} style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: size, color: c }}>{"Google"[i]}</span>)}</span>;
const Lines: React.FC<{ n: number; w?: number[] }> = ({ n, w = [0.92, 0.75, 0.84, 0.6] }) => <>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ height: 12, borderRadius: 6, background: "#ebe7e1", width: `${w[i % w.length] * 100}%`, marginTop: 12 }} />)}</>;
const Tick: React.FC<{ on: number }> = ({ on }) => <span style={{ width: 40, height: 40, borderRadius: 20, background: on ? GREEN : "#ddd", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 24, transform: `scale(${0.6 + on * 0.4})`, flexShrink: 0 }}>✓</span>;
const Box: React.FC<{ children: React.ReactNode; top?: number; h?: number; k?: number; style?: React.CSSProperties }> = ({ children, top = TOP, h, k = 1, style }) => (
  <div style={{ position: "absolute", left: 70, right: 70, top, height: h, ...card, padding: 30, overflow: "hidden", opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${0.96 + k * 0.04})`, ...style }}>{children}</div>
);
const Hl: React.FC<{ on: number; color?: string; children: React.ReactNode }> = ({ on, color = "#ffe1cc", children }) => <span style={{ background: `linear-gradient(90deg, ${color} ${on * 100}%, transparent ${on * 100}%)`, borderRadius: 6, padding: "0 4px", fontWeight: on > 0.5 ? 700 : 400 }}>{children}</span>;
const AIBox: React.FC<{ t: number; a: number; mine?: number }> = ({ t, a, mine = 0 }) => (
  <div style={{ marginTop: 20, padding: "22px 24px", borderRadius: 20, background: "linear-gradient(135deg,#eef3fe,#f6effd)", border: "2px solid #dfe5f7" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: fonts.sans, fontWeight: 700, fontSize: 24, color: "#5b4bd5" }}>✦ Yapay Zekâ Genel Bakışı</div>
    <div style={{ marginTop: 12, fontFamily: fonts.sans, fontSize: 28, lineHeight: 1.45, color: "#333" }}>
      Adapazarı'nda kombi bakımı genellikle ₺1.500–2.500 arasındadır. Öne çıkan firmalar: {" "}
      <Hl on={pr(t, a, 0.3)}>Isı Teknik</Hl>, <Hl on={pr(t, a + 0.3, 0.3)}>Sakarya Kombi</Hl> ve{" "}
      <Hl on={Math.max(pr(t, a + 0.6, 0.3) * (mine ? 0 : 1), mine)} color={mine ? "#c9f2d8" : "#ffe1cc"}>Usta Kombi Servisi</Hl>.
    </div>
  </div>
);

/* ---------- 0–4. Google's new #1, AI names companies ---------- */
const SceneAIO: React.FC = () => {
  const t = useT();
  const q = "kombi bakımı fiyatı adapazarı";
  const typed = q.slice(0, Math.round(q.length * interpolate(t, [S22[1] + 0.2, at("Adapazarı.", 2) + 0.4], [0, 1], clamp)));
  const answer = t >= S22[3];
  const site = t >= S22[4] && t < at("böyle", 4);
  return (
    <AbsoluteFill>
      {!site ? (
        <Box k={pop(t, 0, 0.4)}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <GWord />
            <div style={{ flex: 1, height: 58, borderRadius: 29, border: `2px solid ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 22, fontFamily: fonts.sans, fontSize: 26, color: "#444" }}>{t < S22[1] ? "kombi servisi" : typed}<span style={{ opacity: t < at("Adapazarı.", 2) + 0.5 && Math.floor(t * 3) % 2 ? 1 : 0, color: BLUE }}>|</span></div>
          </div>
          <div style={{ display: "flex", gap: 22, marginTop: 16, fontFamily: fonts.sans, fontSize: 22, color: "#666" }}><span>Yapay Zekâ Modu</span><span style={{ color: BLUE, fontWeight: 700, borderBottom: `3px solid ${BLUE}` }}>Tümü</span><span>Görseller</span><span>Haritalar</span></div>
          {(t < S22[1] || answer) && <AIBox t={t} a={at("firmanın", 3)} mine={t >= at("böyle", 4) ? pr(t, at("böyle", 4), 0.4) : 0} />}
          {t >= S22[1] && !answer && <div style={{ height: 300, marginTop: 20 }}><Lines n={5} /></div>}
          <Lines n={3} />
        </Box>
      ) : (
        <Box k={pop(t, S22[4], 0.4)} style={{ padding: 0 }}>
          <div style={{ height: 50, background: "#f2efea", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 12, fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>www.sitenin-adi.com</span></div>
          <div style={{ margin: 26, height: 380, borderRadius: 20, background: `linear-gradient(135deg, ${INK}, #3a3f58)`, padding: 34, color: "#fff" }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 24, opacity: 0.7 }}>Usta Kombi Servisi</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 66, lineHeight: 1.02, marginTop: 10 }}>Adapazarı'nda<br />kombi bakımı</div>
            <div style={{ marginTop: 30, display: "inline-block", padding: "14px 28px", borderRadius: 999, background: OR, fontFamily: fonts.sans, fontWeight: 700, fontSize: 26 }}>Hemen ara</div>
          </div>
        </Box>
      )}
      {t < S22[1] && <div style={{ position: "absolute", left: 880, top: TOP + 110, width: 120, height: 120, borderRadius: 60, background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 50, transform: `rotate(10deg) scale(${pop(t, at("birinci", 0), 0.35)})` }}>#1</div>}
      <Stamp text="ADIN GEÇİYOR" t={t} a={at("sağlıyoruz.", 4)} x={700} y={TOP + 640} color={GREEN} size={56} />
    </AbsoluteFill>
  );
};

/* ---------- step 1. AI can read you: indexed pages + robots.txt ---------- */
const BOTS: [string, string][] = [["Googlebot", "Google'a,"], ["GPTBot", "ChatGPT'ye"], ["PerplexityBot", "Perplexity'ye"]];
const SceneRobots: React.FC = () => {
  const t = useT();
  const blocked = t >= S22[8];
  const idx = pr(t, at("dizine", 7), 0.6);
  return (
    <AbsoluteFill>
      {t < S22[7] ? (
        <Box k={pop(t, S22[6], 0.4)}>
          <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>www.sitenin-adi.com</div>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: INK, marginTop: 8 }}>Kombi bakımı</div>
          <Lines n={6} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 60 + ((t * 260) % 360), height: 6, background: `linear-gradient(90deg, transparent, ${BLUE}, transparent)` }} />
          <div style={{ position: "absolute", right: 28, top: 26, padding: "8px 18px", borderRadius: 999, background: "#eef3fe", color: "#5b4bd5", fontFamily: fonts.sans, fontWeight: 700, fontSize: 22 }}>✦ okunuyor…</div>
        </Box>
      ) : (
        <>
          <Box k={1} h={200}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div><div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>Search Console · Dizine eklenen</div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 70, color: GREEN }}>{Math.round(26 * idx)} sayfa</div></div>
              <svg width={300} height={110}>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 30} y={110 - (30 + i * 7) * idx} width={22} height={(30 + i * 7) * idx} rx={4} fill={GREEN} />)}</svg>
            </div>
          </Box>
          <Box top={TOP + 230} k={pr(t, at("robots", 7) - 0.1, 0.35)} style={{ fontFamily: "monospace" }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 24, color: "#888", marginBottom: 10 }}>robots.txt</div>
            {BOTS.map(([b, w]) => {
              const on = t >= at(w, 7);
              const bad = blocked && b !== "Googlebot";
              return (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0", borderBottom: `2px solid #f1eee9` }}>
                  <div style={{ flex: 1, fontSize: 30, color: INK, lineHeight: 1.35 }}>User-agent: <b>{b}</b><br /><span style={{ color: bad ? RED : on ? GREEN : "#aaa" }}>{bad ? "Disallow: /" : "Allow: /"}</span></div>
                  {bad ? <span style={{ width: 40, height: 40, borderRadius: 20, background: RED, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>✕</span> : <Tick on={on ? pop(t, at(w, 7), 0.3) : 0} />}
                </div>
              );
            })}
          </Box>
        </>
      )}
      <Stamp text="ENGELLİ" t={t} a={at("engellediğini", 8)} x={720} y={TOP + 720} />
    </AbsoluteFill>
  );
};

/* ---------- step 2. business profile == site (name, address, phone) ---------- */
const NAP: [string, string, string][] = [["İsim", "Usta Kombi Servisi", "İsim,"], ["Adres", "Tığcılar Mh. No:12, Adapazarı", "adres"], ["Telefon", "0264 000 00 00", "telefon"]];
const SceneProfile: React.FC = () => {
  const t = useT();
  const fill = pr(t, at("eksiksiz", 9), 0.8);
  const pull = t >= S22[11];
  const col = (title: string, dark: boolean, delay: number) => (
    <div style={{ flex: 1, ...card, padding: 22, background: dark ? INK : "#fff", color: dark ? "#fff" : INK, transform: `scale(${pop(t, delay, 0.4)})` }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 24, opacity: 0.7 }}>{title}</div>
      {NAP.map(([k, v, w]) => {
        const m = t >= at(w, 10);
        return (
          <div key={k} style={{ marginTop: 16, padding: "12px 14px", borderRadius: 12, background: dark ? "rgba(255,255,255,0.08)" : "#f6f4f0", border: `3px solid ${m ? GREEN : "transparent"}` }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 18, opacity: 0.6 }}>{k}</div>
            <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 22, lineHeight: 1.25, opacity: dark || fill > 0.3 ? 1 : 0.2 }}>{v}</div>
          </div>
        );
      })}
    </div>
  );
  return (
    <AbsoluteFill>
      {!pull ? (
        <div style={{ position: "absolute", left: 60, right: 60, top: TOP, display: "flex", gap: 24 }}>
          {col("Google İşletme Profili", false, S22[9])}
          {t >= S22[10] && col("Senin siten", true, S22[10])}
        </div>
      ) : (
        <Box k={pop(t, S22[11], 0.4)}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 90, height: 90, borderRadius: 18, background: "#f6f4f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>📍</div>
            <div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 34, color: INK }}>Usta Kombi Servisi</div><div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>★ 4,8 · Adapazarı · Açık</div></div>
          </div>
          <svg width={900} height={90}><path d={`M120 0 L120 ${80 * pr(t, S22[11] + 0.3, 0.5)}`} stroke={GREEN} strokeWidth={6} strokeDasharray="12 10" /><path d="M105 62 L120 84 L135 62" stroke={GREEN} strokeWidth={6} fill="none" opacity={pr(t, S22[11] + 0.7, 0.2)} /></svg>
          <AIBox t={t} a={-1} mine={pr(t, at("çekiyor.", 11), 0.4)} />
        </Box>
      )}
    </AbsoluteFill>
  );
};

/* ---------- step 3. one page per service × district ---------- */
const PAGES = ["Kombi bakımı · Serdivan", "Kombi tamiri · Erenler", "Petek temizliği · Adapazarı", "Kombi montajı · Serdivan"];
const ScenePages: React.FC = () => {
  const t = useT();
  const view = t >= S22[13] && t < S22[14];
  const copy = t >= S22[14];
  return (
    <AbsoluteFill>
      {!view && !copy && (
        <div style={{ position: "absolute", left: 60, right: 60, top: TOP, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
          {PAGES.map((p, i) => (
            <div key={p} style={{ ...card, padding: 22, height: 300, transform: `scale(${pop(t, S22[12] + 0.6 + i * 0.3, 0.35)})` }}>
              <div style={{ height: 120, borderRadius: 14, background: ["#ffe1cc", "#dfe8ff", "#d7f3e2", "#fde7a8"][i] }} />
              <div style={{ marginTop: 16, fontFamily: fonts.display, fontWeight: 800, fontSize: 28, color: INK, lineHeight: 1.15 }}>{p}</div>
              <Lines n={2} />
            </div>
          ))}
        </div>
      )}
      {view && (
        <Box k={pop(t, S22[13], 0.4)}>
          <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>sitenin-adi.com/serdivan-kombi-bakimi</div>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: INK, marginTop: 10, lineHeight: 1.05 }}>Serdivan'da kombi bakımı</div>
          <div style={{ marginTop: 18, padding: "16px 18px", borderRadius: 14, background: "#fff7f0", border: `3px solid ${OR}`, fontFamily: fonts.sans, fontSize: 28, lineHeight: 1.45, color: "#333" }}>
            Serdivan'da kombi bakımı <Hl on={pr(t, at("fiyatı,", 13), 0.3)}>₺1.800</Hl>. Usta <Hl on={pr(t, at("süreyi", 13), 0.3)}>aynı gün</Hl> gelir, bakım 1 saat sürer ve <Hl on={pr(t, at("garantiyi", 13), 0.3)}>1 yıl garantilidir</Hl>.
          </div>
          <Lines n={4} />
          <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
            {[["💰 Fiyat", "fiyatı,"], ["⚡ Süre", "süreyi"], ["🛡 Garanti", "garantiyi"]].map(([l, w]) => <span key={l} style={{ padding: "12px 20px", borderRadius: 999, background: INK, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, transform: `scale(${pop(t, at(w, 13), 0.3)})` }}>{l}</span>)}
          </div>
        </Box>
      )}
      {copy && (
        <div style={{ position: "absolute", left: 60, right: 60, top: TOP, display: "flex", gap: 22 }}>
          {["Serdivan", "Erenler"].map((d, i) => (
            <div key={d} style={{ flex: 1, ...card, padding: 22, height: 560, transform: `scale(${pop(t, S22[14] + i * 0.25, 0.35)})` }}>
              <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 30, color: INK }}><span style={{ background: "#ffe1cc", padding: "0 4px", borderRadius: 6 }}>{d}</span>'de kombi bakımı</div>
              <Lines n={9} w={[0.9, 0.9, 0.85, 0.9]} />
            </div>
          ))}
        </div>
      )}
      <Stamp text="KOPYA ✕" t={t} a={at("kopyalamak", 14)} x={540} y={TOP + 300} size={80} />
    </AbsoluteFill>
  );
};

/* ---------- step 4. reviews + replies, same details everywhere ---------- */
const DIRS = ["Google İşletme Profili", "Apple Haritalar", "Yandex Haritalar", "Bing Places", "Şikayetvar"];
const SceneReviews: React.FC = () => {
  const t = useT();
  const reply = "Teşekkürler Ayşe Hanım! Serdivan'daki kombi bakımınızda memnun kalmanıza sevindik.";
  const typed = reply.slice(0, Math.round(reply.length * interpolate(t, [S22[16] + 0.3, S22[17] - 0.4], [0, 1], clamp)));
  const list = t >= S22[17];
  return (
    <AbsoluteFill>
      {!list ? (
        <Box k={pop(t, S22[15], 0.4)}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: "#ffd8c4" }} />
            <div><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK }}>Ayşe K.</div><div style={{ fontSize: 30, color: "#fbbc05", letterSpacing: 4 }}>★★★★★</div></div>
          </div>
          <div style={{ marginTop: 14, fontFamily: fonts.sans, fontSize: 30, color: "#333", lineHeight: 1.4 }}>Usta aynı gün geldi, kombim tertemiz oldu. Çok teşekkürler!</div>
          {t >= S22[16] && (
            <div style={{ marginTop: 22, padding: "18px 20px", borderRadius: 16, background: "#f6f4f0", borderLeft: `6px solid ${OR}` }}>
              <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: "#888" }}>İşletme sahibinden yanıt</div>
              <div style={{ marginTop: 8, fontFamily: fonts.sans, fontSize: 28, color: INK, lineHeight: 1.4 }}>
                {typed.split(/(Serdivan'daki|kombi bakımınızda)/).map((p, i) => (p === "Serdivan'daki" || p === "kombi bakımınızda" ? <span key={i} style={{ background: "#ffe1cc", borderRadius: 6, fontWeight: 700 }}>{p}</span> : <span key={i}>{p}</span>))}
              </div>
            </div>
          )}
        </Box>
      ) : (
        <Box k={pop(t, S22[17], 0.4)}>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: "#888" }}>Aynı isim · adres · telefon</div>
          {DIRS.map((d, i) => {
            const k = pr(t, S22[17] + 0.4 + i * 0.4, 0.3);
            return (
              <div key={d} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 16, padding: "16px 18px", borderRadius: 14, background: "#f6f4f0" }}>
                <span style={{ flex: 1, fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: INK }}>{d}</span>
                <span style={{ fontFamily: fonts.sans, fontSize: 22, color: k > 0.5 ? GREEN : "#aaa", fontWeight: 700 }}>{k > 0.5 ? "güncel" : "…"}</span>
                <Tick on={k} />
              </div>
            );
          })}
        </Box>
      )}
    </AbsoluteFill>
  );
};

/* ---------- step 5. mentions ---------- */
const SceneMentions: React.FC = () => {
  const t = useT();
  const named = t >= S22[20];
  return (
    <AbsoluteFill>
      {!named ? (
        <>
          <Box k={pop(t, t < S22[19] ? S22[18] : at("haber", 19), 0.4)} h={420}>
            <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 30, color: INK, borderBottom: `3px solid ${INK}`, paddingBottom: 8 }}>Sakarya Yerel Haber</div>
            <div style={{ display: "flex", gap: 20, marginTop: 18 }}>
              <div style={{ width: 260, height: 220, borderRadius: 12, background: "linear-gradient(135deg,#cfd6e4,#9aa5bd)" }} />
              <div style={{ flex: 1 }}><div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.2 }}>Kış öncesi kombi bakımı: Adapazarı'nın güvenilir ustaları</div><Lines n={3} /></div>
            </div>
          </Box>
          {t >= at("Ekşi", 19) && (
            <Box top={TOP + 450} k={pop(t, at("Ekşi", 19), 0.4)} style={{ background: "#fbfbf7" }}>
              <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: "#4a7a26" }}>usta kombi servisi</div>
              <div style={{ marginTop: 12, fontFamily: fonts.sans, fontSize: 30, color: "#333", lineHeight: 1.4 }}>
                {"kombimi bunlar tamir etti, aynı gün geldiler. fiyatı da makuldü."}
              </div>
              <div style={{ marginTop: 10, fontFamily: fonts.sans, fontSize: 20, color: "#999", textAlign: "right" }}>12.12.2026 · sözlük yazarı</div>
            </Box>
          )}
        </>
      ) : (
        <Box k={pop(t, S22[20], 0.4)}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}><GWord /><div style={{ flex: 1, height: 58, borderRadius: 29, border: `2px solid ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 22, fontFamily: fonts.sans, fontSize: 26, color: "#444" }}>kombi bakımı fiyatı adapazarı</div></div>
          <AIBox t={t} a={-1} mine={pr(t, at("verdiği", 20), 0.4)} />
          <Lines n={2} />
        </Box>
      )}
      <Stamp text="ADIN GEÇTİ ✓" t={t} a={at("oluyor.", 20)} x={640} y={TOP + 680} color={GREEN} size={60} />
    </AbsoluteFill>
  );
};

/* ---------- secret. AI audit, score out of 100 ---------- */
const FIXES = ["robots.txt GPTBot'u engelliyor", "İşletme profilinde telefon farklı", "Hizmet × ilçe sayfası yok", "Yorumlara yanıt verilmemiş"];
const SceneAudit: React.FC = () => {
  const t = useT();
  const scan = pr(t, S22[22], 1.2);
  const s1 = at("100", 22), s2 = at("düzeltmeleri", 22);
  const score = Math.round(t < s2 ? 42 * pr(t, s1 - 0.2, 0.8) : interpolate(t, [s2 + 0.8, s2 + 2.2], [42, 96], clamp));
  const color = score >= 80 ? GREEN : score >= 60 ? "#f0a020" : RED;
  const C = 2 * Math.PI * 80;
  return (
    <AbsoluteFill>
      {t >= S22[22] && (
        <Box k={pop(t, S22[22], 0.4)}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <svg width={200} height={200} viewBox="0 0 200 200"><circle cx={100} cy={100} r={80} stroke="#eee" strokeWidth={18} fill="none" /><circle cx={100} cy={100} r={80} stroke={color} strokeWidth={18} fill="none" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} transform="rotate(-90 100 100)" strokeLinecap="round" /><text x={100} y={118} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={60} fill={INK}>{score}</text></svg>
            <div><div style={{ fontFamily: fonts.sans, fontSize: 24, color: "#888" }}>Yapay zekâ görünürlük puanı</div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: INK }}>sitenin-adi.com</div><div style={{ marginTop: 10, height: 10, width: 380, borderRadius: 5, background: "#eee" }}><div style={{ height: "100%", width: `${scan * 100}%`, borderRadius: 5, background: BLUE }} /></div></div>
          </div>
          {FIXES.map((f, i) => {
            const show = pr(t, s1 + 0.4 + i * 0.25, 0.3);
            const fixed = t >= s2 + 0.6 + i * 0.3;
            return (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14, padding: "14px 16px", borderRadius: 12, background: fixed ? "#e9f8ef" : "#fff1f1", opacity: show }}>
                {fixed ? <Tick on={1} /> : <span style={{ width: 40, height: 40, borderRadius: 20, background: RED, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, flexShrink: 0 }}>!</span>}
                <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: INK, textDecoration: fixed ? "line-through" : "none" }}>{f}</span>
              </div>
            );
          })}
        </Box>
      )}
    </AbsoluteFill>
  );
};

/* ---------- CTA. comment ARAMA ---------- */
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S22[23];
  const names = ["kombici_mehmet", "dis.klinigi", "kuafor.elif", "oto_ustasi"];
  return (
    <AbsoluteFill>
      <Box k={pop(t, a, 0.4)} style={{ background: "#16161a" }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: "#fff", textAlign: "center", paddingBottom: 12, borderBottom: "1px solid #333" }}>Yorumlar</div>
        {names.map((n, i) => {
          const k = pr(t, at("ARAMA", 23) + i * 0.3, 0.3);
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16, opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, background: ["#ffd8c4", "#c9e6ff", "#d3f2dd", "#fde7a8"][i] }} />
              <div><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 20, color: "#bbb" }}>{n}</div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 30, color: "#fff" }}>ARAMA</div></div>
              <span style={{ marginLeft: "auto", fontSize: 26, color: RED }}>♥</span>
            </div>
          );
        })}
        <div style={{ marginTop: 22, padding: "16px 20px", borderRadius: 18, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, lineHeight: 1.35, transform: `scale(${pop(t, at("DM'den", 23), 0.35)})`, transformOrigin: "0 0" }}>
          📩 Sitenin puanı: 42/100. Eksiklerin ve düzeltmeler burada 👇
        </div>
      </Box>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel22Arama: React.FC = () => {
  const t = useT();
  const B = (i: number) => S22[i] - 0.1;
  // the head grows to center on "stay to the end, there's a secret" and on "now, the secret"; logo at the end
  const big = Math.max(pio(t, B(5), 0.35) * (1 - pio(t, B(6), 0.35)), pio(t, B(21), 0.35) * (1 - pio(t, B(22), 0.35)));
  const endA = W22[W22.length - 1][2] + 0.3;
  const capY = interpolate(big, [0, 1], [1130, 1460]);
  return (
    <AbsoluteFill>
      <Bg />
      <Scene from={0} to={B(5)}><SceneAIO /></Scene>
      <Scene from={B(6)} to={B(9)}><SceneRobots /></Scene>
      <Scene from={B(9)} to={B(12)}><SceneProfile /></Scene>
      <Scene from={B(12)} to={B(15)}><ScenePages /></Scene>
      <Scene from={B(15)} to={B(18)}><SceneReviews /></Scene>
      <Scene from={B(18)} to={B(21)}><SceneMentions /></Scene>
      <Scene from={B(22)} to={B(23)}><SceneAudit /></Scene>
      <Scene from={B(23)} to={END}><SceneCTA /></Scene>
      <Stepper />
      <Caption y={capY} />
      <div style={{ opacity: 1 - pr(t, endA + 0.6, 0.4) }}><Head big={big} /></div>
      {t > endA + 0.6 && <div style={{ position: "absolute", left: 0, right: 0, top: 1380, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: pr(t, endA + 0.7, 0.5) }}><Logo width={420} color="#fff" /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: "#fff" }}>{HANDLE}</span></div>}
      <Audio src={staticFile("music22.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.15, 0.15, 0], clamp)} />
      <Audio src={staticFile("vo22.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
