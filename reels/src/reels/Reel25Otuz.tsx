// Reel 25 — "ChatGPT bir işletmeyi önermeden önce bu 30 yere bakıyor." A 30-item list (Turkey-adapted: Yandex,
// Şikayetvar, Armut, Ekşi Sözlük, ticaret odası…) fills in as it is read; then "your website is only one part of
// what AI reads", comment "GÖRÜNÜR" for the list with sign-up links, and hand it to your AI: "find everywhere we're
// missing". Dark look; FNGN sticker head in a circle, mouth from VO loudness (MOUTH25). VO = vo25.mp3, music25.mp3.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { MOUTH25, S25, VO25_END, W25 } from "./words25";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const useT = () => useCurrentFrame() / 30;
const END = VO25_END + 3.6;
export const REEL25_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W25.find(([x, a]) => x.startsWith(word) && a >= S25[sent] - 0.01); return w ? w[1] : S25[sent]; };

const OR = LOGO_ORANGE, GREEN = "#2fbf71", MUTED = "rgba(255,255,255,0.38)";
const mono = "'JetBrains Mono', 'SFMono-Regular', Menlo, monospace";

const ITEMS: [string, string, number][] = [
  ["Web siten", "Web", 1], ["Google İşletme Profili", "Google", 1], ["Google yorumları", "yorumların,", 1],
  ["Facebook sayfası", "Facebook", 2], ["Instagram", "Instagram,", 2], ["TikTok", "TikTok,", 2], ["LinkedIn şirket sayfası", "LinkedIn", 2], ["YouTube kanalı", "YouTube", 2],
  ["Yandex Haritalar", "Yandex", 3], ["Apple Haritalar", "Apple", 3], ["Bing Places", "Bing", 3], ["Şikayetvar", "Şikayetvar,", 3], ["Tripadvisor", "Tripadvisor,", 3], ["Armut", "Armut,", 3], ["Vikipedi", "Vikipedi,", 3],
  ["Ekşi Sözlük", "Ekşi", 4], ["Reddit başlıkları", "Reddit", 4], ["Sektör forumları", "sektör", 4], ["Pazaryeri mağazaları", "pazaryeri", 4], ["Foursquare", "Foursquare,", 4], ["Rezervasyon siteleri", "rezervasyon", 4],
  ["Firma rehberleri", "firma", 5], ["Ticaret odası kaydı", "ticaret", 5], ["Sektör rehberleri", "sektör", 5], ["Kariyer.net sayfası", "Kariyer.net", 5],
  ["Haber siteleri", "haber", 6], ["Yerel haberler", "yerel", 6], ["Sektör dergileri", "sektör", 6], ["“En iyi” listeleri", "başkasının", 6], ["Podcast konukluğu", "konuk", 6],
];
const itemAt = (i: number) => at(ITEMS[i][1], ITEMS[i][2]) - 0.05;

/* ---------- background ---------- */
const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(110% 70% at 50% 25%, #23263a 0%, #14161f 55%, #0a0b10 100%)" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.03) 2px, transparent 2px)", backgroundSize: "72px 72px" }} />
  </AbsoluteFill>
);

/* ---------- caption ---------- */
const CHUNKS: number[][] = (() => {
  const out: number[][] = [];
  let cur: number[] = [];
  const starts = new Set(S25.map((st) => W25.findIndex(([, a]) => a >= st - 0.01)));
  W25.forEach(([w], i) => {
    if (starts.has(i) && cur.length) { out.push(cur); cur = []; }
    cur.push(i);
    const len = cur.map((j) => W25[j][0].length).reduce((x, y) => x + y + 1, 0);
    if (/[,.:!?"]$/.test(w) || cur.length >= 4 || len > 22) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
const KEY = new Set(["otuz", "olmayacaksın,", "parçası.", "listeden", "GÖRÜNÜR", "\"Eksik", "bul.\""]);
const Caption: React.FC<{ top: number; size?: number }> = ({ top, size = 64 }) => {
  const t = useT();
  let ci = -1;
  for (let k = 0; k < CHUNKS.length; k++) if (t >= W25[CHUNKS[k][0]][1] - 0.08) ci = k;
  if (ci < 0 || t > VO25_END + 0.4) return null;
  const g = CHUNKS[ci];
  const k = pr(t, W25[g[0]][1] - 0.08, 0.18);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: size, lineHeight: 1.15, letterSpacing: "-0.02em", color: "#fff", opacity: k, transform: `scale(${0.94 + 0.06 * k})`, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>
      {g.map((i) => {
        const on = t >= W25[i][1] - 0.04;
        return <span key={i} style={{ opacity: on ? 1 : 0.3, color: on && KEY.has(W25[i][0]) ? OR : "#fff" }}>{W25[i][0]} </span>;
      })}
    </div>
  );
};

/* ---------- presenter ---------- */
type Spot = [number, number, number];
const spots = (): [number, Spot][] => [
  [0, [540, 1500, 360]], [S25[7], [540, 900, 460]], [S25[10], [540, 1560, 300]], [S25[11], [540, 1600, 280]],
];
const spotAt = (t: number): Spot => {
  const l = spots();
  let i = 0; for (let k = 0; k < l.length; k++) if (t >= l[k][0] - 0.3) i = k;
  if (i === 0) return l[0][1];
  const k = pr(t, l[i][0] - 0.3, 0.55);
  const a = l[i - 1][1], b = l[i][1];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};
const Presenter: React.FC = () => {
  const t = useT();
  let face = MOUTH25[Math.floor(t * 30)] ?? 0;
  if (face === 0 && t % 3.6 > 3.47) face = 3;
  const files = ["closed", "half", "open", "blink"];
  const [cx, cy, d] = spotAt(t);
  const bob = Math.sin(t * 2.2) * 5;
  const out = 1 - pr(t, VO25_END + 0.3, 0.4);
  const im = d * 0.967;
  return (
    <div style={{ position: "absolute", left: cx - d / 2, top: cy - d / 2 + bob, width: d, height: d, borderRadius: d / 2, overflow: "hidden", background: "#f4e7dc", border: `8px solid ${OR}`, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.8), 0 0 0 14px rgba(234,108,45,0.15)", transform: `scale(${pop(t, 0, 0.5) * out})` }}>
      {files.map((f, i) => <Img key={f} src={staticFile(`avatar/${f}.png`)} style={{ position: "absolute", left: d * -0.017, top: d * 0.042, width: im, height: im, opacity: i === face ? 1 : 0 }} />)}
    </div>
  );
};

/* ---------- the 30-item list ---------- */
const Title: React.FC<{ y: number; k: number }> = ({ y, k }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: y, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * -20}px)` }}>
    <div style={{ display: "inline-block", padding: "18px 30px", borderRadius: 18, background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.08)", fontFamily: fonts.sans, fontWeight: 800, fontSize: 44, lineHeight: 1.2, color: "#fff" }}>
      <span style={{ color: OR }}>30 yer</span>: ChatGPT bir işletmeyi<br />önermeden önce buralara bakıyor
    </div>
  </div>
);
const List: React.FC<{ y: number; done?: number }> = ({ y, done = 0 }) => {
  const t = useT();
  let cur = -1;
  for (let i = 0; i < ITEMS.length; i++) if (t >= itemAt(i)) cur = i;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, display: "flex", gap: 24 }}>
      {[0, 1].map((col) => (
        <div key={col} style={{ flex: 1 }}>
          {ITEMS.slice(col * 15, col * 15 + 15).map(([label], j) => {
            const i = col * 15 + j;
            const shown = t >= itemAt(i);
            const k = pr(t, itemAt(i), 0.25);
            const active = i === cur && t < S25[7];
            const ok = done > 0 && ((i * 7) % 10) < 6 && t >= done + i * 0.04;
            const miss = done > 0 && !ok && t >= done + i * 0.04;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, height: 50, fontFamily: mono, fontSize: 28, color: shown ? (active ? OR : "#fff") : MUTED }}>
                <span style={{ width: 46, textAlign: "right", color: active ? OR : MUTED }}>{i + 1}.</span>
                <span style={{ fontFamily: fonts.sans, fontWeight: active ? 800 : 600, opacity: shown ? 0.4 + 0.6 * k : 0, transform: `translateX(${(1 - k) * 16}px)`, whiteSpace: "nowrap" }}>{label}</span>
                {ok && <span style={{ marginLeft: "auto", color: GREEN, fontWeight: 800 }}>✓</span>}
                {miss && <span style={{ marginLeft: "auto", color: OR, fontWeight: 800, fontSize: 22 }}>EKSİK</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/* ---------- 0–6. list fills ---------- */
const SceneList: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Title y={150} k={pr(t, 0.2, 0.4)} />
      <List y={400} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, textAlign: "center", fontFamily: mono, fontSize: 30, color: MUTED }}>
        {Math.min(30, ITEMS.filter((_, i) => t >= itemAt(i)).length)} / 30
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 7. nobody is on all 30 ---------- */
const SceneNobody: React.FC = () => {
  const t = useT();
  const a = S25[7];
  const filled = 9 + Math.round(9 * pr(t, a + 0.3, 1.2));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, right: 140, top: 1260, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12, opacity: pr(t, a, 0.3) }}>
        {Array.from({ length: 30 }).map((_, i) => <div key={i} style={{ aspectRatio: "1", borderRadius: 10, background: i < filled ? OR : "rgba(255,255,255,0.1)" }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1530, textAlign: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 36, color: "rgba(255,255,255,0.7)", opacity: pr(t, at("kimse", 7), 0.3) }}>Hiç kimse 30 / 30 değil</div>
    </AbsoluteFill>
  );
};

/* ---------- 8–9. your site is one part ---------- */
const ScenePart: React.FC = () => {
  const t = useT();
  const a = S25[8];
  const site = pr(t, at("web", 8), 0.5);
  const rest = pr(t, S25[9], 0.8);
  const R = 230, C = 2 * Math.PI * R;
  const others = ["Google yorumları", "Şikayetvar", "Ekşi Sözlük", "Haberler", "Yandex", "Forumlar", "Instagram", "Rehberler"];
  return (
    <AbsoluteFill>
      <svg width={600} height={600} viewBox="0 0 600 600" style={{ position: "absolute", left: 240, top: 1140, transform: `scale(${pop(t, a, 0.4)})` }}>
        <circle cx={300} cy={300} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={70} />
        <circle cx={300} cy={300} r={R} fill="none" stroke="#5aa0ff" strokeWidth={70} strokeDasharray={`${C * 0.22 * site} ${C}`} transform="rotate(-90 300 300)" />
        <circle cx={300} cy={300} r={R} fill="none" stroke={OR} strokeWidth={70} strokeDasharray={`${C * 0.78 * rest} ${C}`} strokeDashoffset={-C * 0.22} transform="rotate(-90 300 300)" />
        <text x={300} y={290} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={44} fill="#5aa0ff" opacity={site}>Web siten</text>
        <text x={300} y={345} textAnchor="middle" fontFamily={fonts.sans} fontWeight={700} fontSize={34} fill={OR} opacity={rest}>+ diğer 29 yer</text>
      </svg>
      {others.map((o, i) => {
        const ang = (i / others.length) * Math.PI * 2 - Math.PI / 2;
        const k = pop(t, S25[9] + 0.1 + i * 0.12, 0.3);
        return <div key={o} style={{ position: "absolute", left: 540 + Math.cos(ang) * 400, top: 1440 + Math.sin(ang) * 270, transform: `translate(-50%,-50%) scale(${k})`, padding: "10px 20px", borderRadius: 999, background: "rgba(234,108,45,0.16)", border: `2px solid ${OR}`, fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: "#fff", whiteSpace: "nowrap" }}>{o}</div>;
      })}
    </AbsoluteFill>
  );
};

/* ---------- 10. comment GÖRÜNÜR ---------- */
const DocCard: React.FC<{ y: number; k: number; done?: number; header?: React.ReactNode }> = ({ y, k, done, header }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: y, borderRadius: 26, background: "#fff", padding: "24px 18px 10px", opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${0.94 + 0.06 * k})`, boxShadow: "0 40px 70px -30px rgba(0,0,0,0.8)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "0 12px 14px", borderBottom: "2px solid #eee", fontFamily: fonts.sans, fontWeight: 800, fontSize: 30, color: "#16161a" }}>
      <span style={{ padding: "4px 12px", borderRadius: 8, background: OR, color: "#fff", fontSize: 20 }}>FNGN</span> Yapay zekânın baktığı 30 yer {header}
    </div>
    <div style={{ filter: "invert(1) hue-rotate(180deg)", transform: "scale(0.98)", transformOrigin: "50% 0" }}>
      <div style={{ position: "relative", height: 770 }}><List y={10} done={done} /></div>
    </div>
  </div>
);
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S25[10];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", transform: `scale(${pop(t, at("GÖRÜNÜR", 10) - 0.1, 0.4)})` }}>
        <span style={{ padding: "18px 40px", borderRadius: 999, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 48 }}>💬 Yorumlara GÖRÜNÜR yaz</span>
      </div>
      <DocCard y={310} k={pr(t, a + 0.1, 0.45)} header={<span style={{ marginLeft: "auto", fontSize: 22, color: "#888", fontFamily: mono, opacity: pr(t, at("kayıt", 10), 0.3) }}>+ kayıt linkleri</span>} />
    </AbsoluteFill>
  );
};

/* ---------- 11. give it to your AI ---------- */
const SceneAgent: React.FC = () => {
  const t = useT();
  const a = S25[11];
  const prompt = "Eksik olduğumuz her yeri bul.";
  const typedN = Math.floor(Math.max(0, t - at("\"Eksik", 11) + 0.1) * 18);
  const run = at("bul.\"", 11) + 0.2;
  const listed = Math.min(18, Math.floor(Math.max(0, t - run) * 30));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", gap: 18, opacity: pr(t, a, 0.3) }}>
        {["✳ Claude", "◎ ChatGPT"].map((x) => <span key={x} style={{ padding: "12px 28px", borderRadius: 999, background: "rgba(255,255,255,0.1)", fontFamily: fonts.sans, fontWeight: 700, fontSize: 32, color: "#fff" }}>{x}</span>)}
      </div>
      <DocCard y={280} k={1} done={run} header={<span style={{ marginLeft: "auto", fontSize: 22, fontFamily: mono, color: listed ? GREEN : "#888" }}>{t >= run ? `VAR ${listed}/30` : "30 yer"}</span>} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 1110, height: 110, borderRadius: 24, background: "#fff", display: "flex", alignItems: "center", padding: "0 30px", fontFamily: fonts.sans, fontSize: 36, color: "#16161a", opacity: pr(t, a + 0.2, 0.3), boxShadow: "0 30px 50px -30px rgba(0,0,0,0.8)" }}>
        <span>{typedN ? prompt.slice(0, typedN) : <span style={{ color: "#aaa" }}>Bir şey sor…</span>}</span>
        <span style={{ width: 3, height: 40, background: "#16161a", marginLeft: 3, opacity: Math.floor(t * 2) % 2 }} />
        <span style={{ marginLeft: "auto", width: 60, height: 60, borderRadius: 30, background: t >= run ? OR : "#ddd", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>↑</span>
      </div>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel25Otuz: React.FC = () => {
  const t = useT();
  const B = (i: number) => S25[i] - 0.1;
  const endA = VO25_END + 1.6;
  const capTop = t < B(7) ? 1730 : t < B(10) ? 300 : 1790;
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA, 0.4) }}>
        <Scene from={0} to={B(7)}><SceneList /></Scene>
        <Scene from={B(7)} to={B(8)}><SceneNobody /></Scene>
        <Scene from={B(8)} to={B(10)}><ScenePart /></Scene>
        <Scene from={B(10)} to={B(11)}><SceneCTA /></Scene>
        <Scene from={B(11)} to={END}><SceneAgent /></Scene>
      </AbsoluteFill>
      <Presenter />
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA, 0.4) }}>
        <Caption top={capTop} size={t < B(7) || t >= B(10) ? 54 : 70} />
      </AbsoluteFill>
      {t > endA + 0.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, opacity: pr(t, endA + 0.4, 0.5) }}><Logo width={460} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: "#fff" }}>{HANDLE}</span></div>}
      <Audio src={staticFile("music25.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.15, 0.15, 0], clamp)} />
      <Audio src={staticFile("vo25.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
