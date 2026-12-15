// Reel 26 — Reel 23 re-cut (same service page checklist) without a presenter: faster VO (vo26.mp3), Reel 19 look
// (paper background, word-by-word blur-in captions with orange serif keywords, halftone transitions, shake on "don't"
// stamps) plus the reference's do/don't tint (paper turns green / red) and chips. Comment "LİSTE" CTA.
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S26, VO26_END, W26 } from "./words26";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const useT = () => useCurrentFrame() / 30;
const END = VO26_END + 2;
export const REEL26_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W26.find(([x, a]) => x.startsWith(word) && a >= S26[sent] - 0.01); return w ? w[1] : S26[sent]; };

const INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#e6e2dc", GREEN = "#22a35a", BLUE = "#1c5fd6", RED = "#e0262b";
const card: React.CSSProperties = { background: "#fff", borderRadius: 24, border: "2px solid #d9d4cc", boxShadow: "0 24px 60px -24px rgba(32,35,50,0.35)" };
const TOP = 560;

/* ---------- mood: neutral / do / don't ---------- */
type Mood = 0 | 1 | 2;
const moods = (): [number, Mood][] => [
  [0, 0], [S26[2], 1], [at("hepsini", 2), 2], [S26[3], 0], [S26[4], 1], [S26[5], 2], [S26[6], 1], [S26[10], 2], [S26[11], 1],
  [S26[12], 2], [S26[13], 1], [at("aynı", 16), 2], [S26[17], 1], [S26[18], 0], [S26[19], 1], [S26[20], 0],
];
const moodAt = (t: number): Mood => { let m: Mood = 0; for (const [a, k] of moods()) if (t >= a - 0.1) m = k; return m; };
const BGS = ["#F3F1EC", "#E4F2E6", "#F8E3E0"];
const GRID = "linear-gradient(rgba(32,35,50,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(32,35,50,0.05) 2px, transparent 2px)";
const Bg: React.FC = () => {
  const t = useT();
  const list = moods();
  let last = 0; for (let i = 0; i < list.length; i++) if (t >= list[i][0] - 0.1) last = i;
  const cur = list[last][1], prev = last > 0 ? list[last - 1][1] : 0;
  const k = pr(t, list[last][0] - 0.1, 0.45);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: BGS[prev] }} />
      <AbsoluteFill style={{ background: BGS[cur], opacity: k }} />
      <AbsoluteFill style={{ backgroundImage: GRID, backgroundSize: "72px 72px" }} />
    </AbsoluteFill>
  );
};
const MoodChip: React.FC = () => {
  const t = useT();
  const m = moodAt(t);
  if (m === 0) return null;
  const a = [...moods()].reverse().find(([x, k]) => k === m && t >= x - 0.1)?.[0] ?? 0;
  return (
    <div style={{ position: "absolute", left: 70, top: 1700, padding: "14px 30px", borderRadius: 999, background: m === 1 ? GREEN : RED, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 40, display: "flex", gap: 12, alignItems: "center", transform: `scale(${pop(t, a, 0.35)})`, boxShadow: "0 16px 30px -12px rgba(0,0,0,0.5)" }}>
      {m === 1 ? "✓ Yap" : "✕ Yapma"}
    </div>
  );
};

/* ---------- captions (Reel 19 style): sentence revealed word by word, keywords in orange serif ---------- */
const SENTS: number[][] = S26.map((st, n) => W26.map((_, i) => i).filter((i) => W26[i][1] >= st - 0.01 && (n + 1 >= S26.length || W26[i][1] < S26[n + 1] - 0.01)));
const KEY = new Set(["müşteri", "ayrı", "sıkıştırma.", "net", "iş", "bölgeye", "slogan", "anlat:", "sorunu", "dahil?", "süreç", "klişe", "Gerçek", "yorumlar", "örnekler", "Stok", "cevapla.", "bulmalı.", "kısa", "başlığı", "açıklaması", "doğal", "tekrarlama.", "menüden", "form", "telefon.", "LİSTE"]);
const Caption: React.FC = () => {
  const t = useT();
  const si = SENTS.findIndex((g, n) => g.length > 0 && t >= W26[g[0]][1] - 0.1 && (n + 1 >= SENTS.length || t < S26[n + 1] - 0.1));
  if (si < 0 || t > VO26_END + 0.3) return null;
  const g = SENTS[si];
  const long = g.length > 8;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 170, display: "flex", flexWrap: "wrap", gap: "0 14px", fontFamily: fonts.sans, fontWeight: 500, fontSize: long ? 54 : 64, lineHeight: 1.2, color: INK, letterSpacing: "-0.02em" }}>
      {g.map((i) => {
        const on = pr(t, W26[i][1] - 0.05, 0.15);
        const word = W26[i][0];
        const key = KEY.has(word);
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 6}px)`, ...(key ? { fontFamily: fonts.serif, fontSize: long ? 62 : 74, color: OR } : {}) }}>{word}</span>;
      })}
    </div>
  );
};

/* halftone transition: dots grow then shrink */
const Halftone: React.FC<{ at: number }> = ({ at: a }) => {
  const t = useT();
  const k = interpolate(t, [a - 0.22, a, a + 0.22], [0, 1, 0], clamp);
  if (k <= 0) return null;
  const dots = [];
  for (let y = 0; y < 1920; y += 60) for (let x = 0; x < 1080; x += 60) {
    const d = Math.hypot(x - 540, y - 960) / 1100;
    dots.push(<circle key={`${x}-${y}`} cx={x + ((y / 60) % 2) * 30} cy={y} r={Math.max(0, 44 * k - d * 18)} fill={INK} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{dots}</svg>;
};

/* ---------- shared UI ---------- */
const Lines: React.FC<{ n: number; w?: number[]; c?: string }> = ({ n, w = [0.92, 0.74, 0.84, 0.6], c = "#ebe7e1" }) => <>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ height: 12, borderRadius: 6, background: c, width: `${w[i % w.length] * 100}%`, marginTop: 12 }} />)}</>;
const Browser: React.FC<{ url: string; urlColor?: string; children: React.ReactNode; top?: number; k?: number; h?: number }> = ({ url, urlColor = "#888", children, top = TOP, k = 1, h }) => (
  <div style={{ position: "absolute", left: 70, right: 70, top, height: h, ...card, overflow: "hidden", opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${0.95 + k * 0.05})` }}>
    <div style={{ height: 52, background: "#f2efea", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 14, fontFamily: "monospace", fontSize: 24, color: urlColor }}>{url}</span></div>
    {children}
  </div>
);
const Card: React.FC<{ children: React.ReactNode; top?: number; k?: number; style?: React.CSSProperties }> = ({ children, top = TOP, k = 1, style }) => (
  <div style={{ position: "absolute", left: 70, right: 70, top, ...card, padding: 32, opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${0.95 + k * 0.05})`, ...style }}>{children}</div>
);
const Roof: React.FC<{ w: number; h: number; tone?: string }> = ({ w, h, tone = "#c2552e" }) => (
  <svg width={w} height={h} viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <rect width="300" height="200" fill="#9cc3e6" />
    <rect y="120" width="300" height="80" fill="#e9e2d6" />
    <path d="M-10 130 L150 30 L310 130 Z" fill={tone} />
    {Array.from({ length: 8 }).map((_, r) => <path key={r} d={`M${-10 + r * 20} ${130 - r * 12.5} L${310 - r * 20} ${130 - r * 12.5}`} stroke="rgba(0,0,0,0.18)" strokeWidth="2" />)}
    <rect x="200" y="50" width="22" height="40" fill="#7d6a5a" />
    <rect x="60" y="140" width="40" height="60" fill="#7b5a3c" /><rect x="170" y="145" width="60" height="35" fill="#cfe3f2" />
  </svg>
);
const Hero: React.FC<{ title: string; bad?: boolean; k?: number; cta?: number }> = ({ title, bad, k = 1, cta = 0 }) => (
  <div style={{ margin: 22, borderRadius: 18, overflow: "hidden", position: "relative", height: 400, background: `linear-gradient(120deg, ${BLUE} 0%, #13408f 60%)` }}>
    <div style={{ position: "absolute", right: -30, top: 30, opacity: 0.9 }}><Roof w={420} h={300} /></div>
    <div style={{ position: "absolute", left: 30, top: 30, display: "flex", gap: 8, alignItems: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: "#fff" }}><span style={{ color: "#fbbc05" }}>★★★★★</span> 4,9 · 212 yorum</div>
    <div style={{ position: "absolute", left: 30, top: 80, width: 520, fontFamily: fonts.display, fontWeight: 800, fontSize: 62, lineHeight: 1.02, color: "#fff", opacity: k, outline: bad ? `4px dashed ${RED}` : "none", outlineOffset: 8 }}>{title}</div>
    <div style={{ position: "absolute", left: 30, bottom: 30, padding: "16px 30px", borderRadius: 999, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, boxShadow: `0 0 0 ${cta * 14}px rgba(234,108,45,${0.35 * cta})` }}>Ücretsiz keşif iste</div>
  </div>
);
const Stamp: React.FC<{ text: string; t: number; a: number; x: number; y: number; rot?: number; color?: string; size?: number }> = ({ text, t, a, x, y, rot = -10, color = RED, size = 72 }) => {
  if (t < a) return null;
  const k = interpolate(t, [a, a + 0.18], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, padding: "6px 26px", border: `7px solid ${color}`, borderRadius: 14, fontFamily: fonts.display, fontWeight: 800, fontSize: size, color, background: "rgba(255,255,255,0.94)", whiteSpace: "nowrap" }}>{text}</div>;
};
const Tick: React.FC<{ on: number; bad?: boolean }> = ({ on, bad }) => <span style={{ width: 40, height: 40, borderRadius: 20, background: on ? (bad ? RED : GREEN) : "#ddd", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 24, transform: `scale(${0.6 + on * 0.4})`, flexShrink: 0 }}>{bad ? "✕" : "✓"}</span>;

/* ---------- 0. intro: a service site ---------- */
const SceneIntro: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Browser url="sitenin-adi.com" k={pop(t, 0, 0.5)} h={560}><Hero title="Adapazarı'nda çatı tamiri" /></Browser>
      <div style={{ position: "absolute", left: 650, top: TOP + 360, width: 300, height: 560, borderRadius: 44, background: "#111", padding: 12, transform: `translateY(${(1 - pop(t, 0.5, 0.5)) * 200}px)`, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 34, overflow: "hidden", background: "#fff" }}>
          <div style={{ height: 250, background: `linear-gradient(120deg, ${BLUE}, #13408f)`, padding: "50px 18px 0", fontFamily: fonts.display, fontWeight: 800, fontSize: 30, color: "#fff", lineHeight: 1.05 }}>Adapazarı'nda çatı tamiri<div style={{ marginTop: 18, display: "inline-block", padding: "8px 16px", borderRadius: 999, background: OR, fontFamily: fonts.sans, fontSize: 16 }}>Hemen ara</div></div>
          <div style={{ padding: 16 }}><Lines n={6} /></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 1. checklist ---------- */
const ITEMS = ["Her hizmete ayrı sayfa", "Başlıkta hizmet + bölge", "Hizmetin net anlatımı", "Gerçek fotoğraf ve yorumlar", "Sık sorulan sorular", "Adres, başlık, açıklama", "Menüden bağlantı", "Net bir sonraki adım"];
const SceneChecklist: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Card k={pop(t, S26[1], 0.4)}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, color: INK, marginBottom: 6 }}>Hizmet sayfası kontrol listesi</div>
        {ITEMS.map((x, i) => {
          const k = pr(t, S26[1] + 0.15 + i * 0.22, 0.25);
          return <div key={x} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14, opacity: k, transform: `translateX(${(1 - k) * 30}px)` }}><Tick on={k} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: INK }}>{x}</span></div>;
        })}
      </Card>
    </AbsoluteFill>
  );
};

/* ---------- 2. one page per service / don't cram ---------- */
const SERVICES = ["Çatı akıntısı tamiri", "Çatı aktarma", "Oluk montajı"];
const ScenePages: React.FC = () => {
  const t = useT();
  const cram = t >= at("hepsini", 2);
  return (
    <AbsoluteFill>
      {!cram ? (
        <>
          <div style={{ position: "absolute", left: 390, top: TOP, width: 300, padding: "18px 0", borderRadius: 16, background: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, color: INK, transform: `scale(${pop(t, S26[2], 0.35)})` }}>Hizmetler</div>
          <svg width={1080} height={300} style={{ position: "absolute", left: 0, top: TOP + 80 }}>{[190, 540, 890].map((x, i) => <path key={x} d={`M540 0 L540 50 L${x} 50 L${x} 110`} stroke={INK} strokeWidth={5} fill="none" opacity={pr(t, S26[2] + 0.3 + i * 0.2, 0.3)} />)}</svg>
          <div style={{ position: "absolute", left: 60, right: 60, top: TOP + 200, display: "flex", gap: 20 }}>
            {SERVICES.map((sv, i) => (
              <div key={sv} style={{ flex: 1, ...card, overflow: "hidden", transform: `scale(${pop(t, at("ayrı", 2) + i * 0.2, 0.35)})` }}>
                <Roof w={300} h={170} tone={["#c2552e", "#8a4b2f", "#6d7a86"][i]} />
                <div style={{ padding: 16 }}><div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.15 }}>{sv}</div><Lines n={3} /></div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <Browser url="sitenin-adi.com/hizmetlerimiz" k={pop(t, at("hepsini", 2), 0.4)}>
          <div style={{ padding: 26 }}>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK }}>Tüm hizmetlerimiz</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginTop: 14 }}>
              {Array.from({ length: 16 }).map((_, i) => <div key={i} style={{ height: 90, borderRadius: 10, background: "#f1eee9", padding: 8 }}><div style={{ height: 8, width: "80%", background: "#d8d3cc", borderRadius: 4 }} /><div style={{ height: 8, width: "60%", background: "#e3dfd9", borderRadius: 4, marginTop: 8 }} /></div>)}
            </div>
            <Lines n={4} />
          </div>
        </Browser>
      )}
      {cram && <Stamp text="HEPSİ TEK SAYFADA" t={t} a={at("sıkıştırma.", 2)} x={540} y={TOP + 520} size={58} />}
    </AbsoluteFill>
  );
};

/* ---------- 3–5. H1: service + area / vague slogan ---------- */
const SceneH1: React.FC = () => {
  const t = useT();
  const bad = t >= S26[5];
  const chipS = pop(t, at("iş", 4), 0.3), chipA = pop(t, at("bölgeye", 4), 0.3);
  const title = bad ? "Güvenebileceğiniz kalite" : "Adapazarı'nda çatı akıntısı tamiri";
  return (
    <AbsoluteFill>
      <Browser url="sitenin-adi.com/adapazari-cati-akintisi-tamiri" k={pop(t, S26[3], 0.4)}>
        <div style={{ display: "flex", gap: 22, padding: "16px 28px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 22, color: "#666", borderBottom: `2px solid ${LINE}` }}><b style={{ color: INK }}>USTA ÇATI</b><span>Hizmetler</span><span>Yorumlar</span><span>İletişim</span></div>
        <Hero title={title} bad={bad} k={bad ? pr(t, S26[5], 0.3) : 1} />
      </Browser>
      {t >= S26[4] && (
        <div style={{ position: "absolute", left: 70, right: 70, top: TOP - 90, display: "flex", gap: 16, justifyContent: "center" }}>
          <span style={{ padding: "12px 24px", borderRadius: 999, background: bad ? RED : "#fff", color: bad ? "#fff" : INK, fontFamily: fonts.sans, fontWeight: 800, fontSize: 28, transform: `scale(${chipS})` }}>{bad ? "Hizmet?" : "🛠 Hizmet: çatı akıntısı tamiri"}</span>
          <span style={{ padding: "12px 24px", borderRadius: 999, background: bad ? RED : "#fff", color: bad ? "#fff" : INK, fontFamily: fonts.sans, fontWeight: 800, fontSize: 28, transform: `scale(${chipA})` }}>{bad ? "Bölge?" : "📍 Adapazarı"}</span>
        </div>
      )}
      {!bad && t >= S26[4] && <Stamp text="NET ✓" t={t} a={at("anlamalı.", 4)} x={800} y={TOP + 620} color={GREEN} />}
      {bad && <Stamp text="BELİRSİZ" t={t} a={at("anlatmaz.", 5)} x={760} y={TOP + 620} />}
    </AbsoluteFill>
  );
};

/* ---------- 6–9. explain the service ---------- */
const SceneExplain: React.FC = () => {
  const t = useT();
  const col = (title: string, items: string[], a: number) => (
    <div style={{ flex: 1, padding: 20, borderRadius: 16, background: "#f6f4f0", opacity: pr(t, a - 0.1, 0.3) }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 26, color: INK }}>{title}</div>
      {items.map((x, i) => { const k = pr(t, a + 0.2 + i * 0.25, 0.3); return <div key={x} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 14, opacity: k }}><Tick on={k} /><span style={{ fontFamily: fonts.sans, fontSize: 26, color: "#333" }}>{x}</span></div>; })}
    </div>
  );
  return (
    <AbsoluteFill>
      <Card k={pop(t, S26[6], 0.4)}>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, lineHeight: 1.1 }}>Çatı akıntısını nasıl onarıyoruz?</div>
        {t < S26[7] && <Lines n={5} />}
        <div style={{ display: "flex", gap: 18, marginTop: 22 }}>
          {t >= S26[7] && col("Çözdüğümüz sorunlar", ["Kırık kiremit", "Su sızıntısı", "Baca çevresi akıntısı"], S26[7])}
          {t >= S26[8] && col("Fiyata dahil", ["Ücretsiz keşif", "Malzeme ve işçilik", "2 yıl garanti"], S26[8])}
        </div>
        {t >= S26[9] && (
          <div style={{ marginTop: 22, padding: 22, borderRadius: 16, background: BLUE, color: "#fff", transform: `scale(${pop(t, S26[9], 0.35)})` }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 26 }}>Bizi aradıktan sonra</div>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {["Aynı gün keşif", "Yazılı fiyat", "Onarım ve garanti"].map((x, i) => (
                <div key={x} style={{ flex: 1, padding: 14, borderRadius: 12, background: "rgba(255,255,255,0.14)", opacity: pr(t, S26[9] + 0.4 + i * 0.35, 0.3) }}>
                  <div style={{ width: 40, height: 40, borderRadius: 20, background: "#fff", color: BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 22 }}>{i + 1}</div>
                  <div style={{ marginTop: 8, fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>{x}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </AbsoluteFill>
  );
};

/* ---------- 10. generic copy ---------- */
const SceneGeneric: React.FC = () => {
  const t = useT();
  const sites = [["Çatı ustası", "#c2552e"], ["Klima servisi", "#3a7bd5"], ["Mobilyacı", "#8a6a4a"]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: TOP, display: "flex", flexDirection: "column", gap: 20 }}>
        {sites.map(([n, c], i) => (
          <div key={n} style={{ ...card, display: "flex", alignItems: "center", gap: 20, padding: 18, transform: `translateX(${(1 - pop(t, S26[10] + i * 0.3, 0.4)) * 400}px)` }}>
            <div style={{ width: 200, height: 130, borderRadius: 14, background: c, flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: fonts.sans, fontSize: 20, color: "#999" }}>{n}</div>
              <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.3, background: t >= at("klişe", 10) ? "#ffe0e0" : "transparent", borderRadius: 6 }}>Mükemmellik ve müşteri memnuniyeti için çalışıyoruz.</div>
            </div>
          </div>
        ))}
      </div>
      <Stamp text="KLİŞE" t={t} a={at("kaçın.", 10)} x={540} y={TOP + 560} size={90} />
    </AbsoluteFill>
  );
};

/* ---------- 11–12. real photos & reviews / no stock ---------- */
const ScenePhotos: React.FC = () => {
  const t = useT();
  const stock = t >= S26[12];
  return (
    <AbsoluteFill>
      <Card k={pop(t, S26[11], 0.4)}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, color: INK }}>Son çatı işlerimiz</div>
        <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
          <div style={{ flex: 1.2, borderRadius: 16, overflow: "hidden", position: "relative", height: 360 }}>
            {!stock ? <Roof w={480} h={360} /> : (
              <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#e8eef5,#cdd8e6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={240} height={260} viewBox="0 0 120 130"><circle cx="60" cy="38" r="22" fill="#f2c9a8" /><path d="M48 30 Q60 10 72 30" fill="#f5d000" /><rect x="40" y="18" width="40" height="10" rx="5" fill="#f5d000" /><path d="M20 130 Q20 70 60 70 Q100 70 100 130 Z" fill="#1c5fd6" /><path d="M50 44 Q60 52 70 44" stroke="#8a4b2f" strokeWidth="3" fill="none" /></svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-25deg)", fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: "rgba(255,255,255,0.7)", letterSpacing: 8 }}>STOK FOTO</div>
              </div>
            )}
            {!stock && <div style={{ position: "absolute", left: 14, bottom: 14, padding: "6px 14px", borderRadius: 8, background: "rgba(0,0,0,0.6)", color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 20 }}>Serdivan · Kasım 2026</div>}
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ padding: 16, borderRadius: 14, background: "#f6f4f0", opacity: pr(t, at("yorumlar", 11), 0.3) }}>
              <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: INK }}>Mehmet Y. <span style={{ color: "#fbbc05" }}>★★★★★</span></div>
              <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#444", marginTop: 6, lineHeight: 1.35 }}>"Çatıdaki akıntıyı aynı gün buldular, ertesi gün bitti."</div>
            </div>
            <div style={{ display: "flex", gap: 10, opacity: pr(t, at("örnekler", 11), 0.3) }}>
              {["Önce", "Sonra"].map((x, i) => <div key={x} style={{ flex: 1, borderRadius: 12, overflow: "hidden", position: "relative" }}><Roof w={200} h={140} tone={i ? "#c2552e" : "#7b6a60"} /><span style={{ position: "absolute", left: 8, top: 8, padding: "2px 10px", borderRadius: 6, background: i ? GREEN : "#555", color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 18 }}>{x}</span></div>)}
            </div>
          </div>
        </div>
      </Card>
      {stock && <Stamp text="STOK FOTOĞRAF ✕" t={t} a={at("Stok", 12) + 0.2} x={540} y={TOP + 620} size={60} />}
    </AbsoluteFill>
  );
};

/* ---------- 13–14. FAQ, enough info to call ---------- */
const QA: [string, string, string][] = [["Çatı tamiri ne kadar tutar?", "Küçük onarımlar ₺4.000'den başlar, keşifte yazılı fiyat verilir.", "Fiyat,"], ["Ne kadar sürer?", "Çoğu akıntı tamiri 1 günde biter.", "süre"], ["Keşif nasıl yapılıyor?", "Aynı gün ücretsiz gelip çatıyı fotoğraflıyoruz.", "keşfin"]];
const SceneFAQ: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Card k={pop(t, S26[13], 0.4)}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, color: INK }}>Aramadan önce merak edilenler</div>
        {QA.map(([q, a, w]) => {
          const open = pr(t, at(w, 13), 0.35);
          return (
            <div key={q} style={{ marginTop: 16, padding: "16px 20px", borderRadius: 14, border: `2px solid ${open > 0.5 ? BLUE : LINE}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: INK }}>{q}<span style={{ color: BLUE }}>{open > 0.5 ? "−" : "+"}</span></div>
              <div style={{ maxHeight: open * 90, overflow: "hidden", fontFamily: fonts.sans, fontSize: 25, color: "#555", marginTop: open * 8, lineHeight: 1.35 }}>{a}</div>
            </div>
          );
        })}
        {t >= S26[14] && (
          <div style={{ marginTop: 20, padding: 22, borderRadius: 16, background: BLUE, color: "#fff", display: "flex", alignItems: "center", gap: 18, transform: `scale(${pop(t, S26[14], 0.35)})` }}>
            <div style={{ flex: 1, fontFamily: fonts.sans, fontWeight: 800, fontSize: 30 }}>Çatın mı akıtıyor?</div>
            <span style={{ padding: "14px 24px", borderRadius: 999, background: OR, fontFamily: fonts.sans, fontWeight: 800, fontSize: 26, boxShadow: `0 0 0 ${pr(t, at("bulmalı.", 14), 0.4) * 12}px rgba(234,108,45,0.35)` }}>📞 Hemen ara</span>
          </div>
        )}
      </Card>
    </AbsoluteFill>
  );
};

/* ---------- 15–16. URL, title, meta / natural keywords ---------- */
const SceneSEO: React.FC = () => {
  const t = useT();
  const good = t >= at("kısa", 15);
  const stuffed = t >= at("aynı", 16);
  const title = pr(t, at("başlığı", 15), 0.4), meta = pr(t, at("açıklaması", 15), 0.4);
  const desc = stuffed
    ? <>Adapazarı <b style={{ background: "#ffd6d6" }}>çatı tamiri</b> için <b style={{ background: "#ffd6d6" }}>çatı tamiri</b> uzmanı. En iyi <b style={{ background: "#ffd6d6" }}>çatı tamiri</b>, ucuz <b style={{ background: "#ffd6d6" }}>çatı tamiri</b>…</>
    : <>Adapazarı'nda <b>çatı akıntısı</b> mı var? Aynı gün ücretsiz keşif, yazılı fiyat ve 2 yıl garanti.</>;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: TOP, ...card, padding: "22px 26px", fontFamily: "monospace", fontSize: 30, transform: `scale(${pop(t, S26[15], 0.35)})` }}>
        <span style={{ color: "#888" }}>sitenin-adi.com/</span><span style={{ color: good ? GREEN : RED, fontWeight: 700 }}>{good ? "adapazari-cati-tamiri" : "index.php?page_id=482"}</span>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: TOP + 140, ...card, padding: 30, opacity: t >= S26[16] ? 1 : Math.max(title, 0.25) }}>
        <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#666" }}>sitenin-adi.com › adapazari-cati-tamiri</div>
        <div style={{ fontFamily: fonts.sans, fontSize: 36, color: "#1a0dab", marginTop: 6, fontWeight: 600, background: `linear-gradient(90deg, rgba(34,163,90,0.18) ${title * 100}%, transparent ${title * 100}%)`, borderRadius: 6 }}>Adapazarı Çatı Akıntısı Tamiri | Aynı Gün Keşif</div>
        <div style={{ fontFamily: fonts.sans, fontSize: 28, color: "#444", marginTop: 10, lineHeight: 1.45, opacity: Math.max(meta, t >= S26[16] ? 1 : 0.2) }}>{desc}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
          {[["Başlık", title], ["Açıklama", meta]].map(([l, k]) => <span key={l as string} style={{ padding: "8px 18px", borderRadius: 999, background: GREEN, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, transform: `scale(${k as number})` }}>✓ {l}</span>)}
        </div>
      </div>
      {stuffed && <Stamp text="TEKRAR ✕" t={t} a={at("tekrarlama.", 16)} x={540} y={TOP + 640} size={70} />}
    </AbsoluteFill>
  );
};

/* ---------- 17. linked from home page and menu ---------- */
const SceneMenu: React.FC = () => {
  const t = useT();
  const open = pr(t, at("menüden", 17) - 0.2, 0.3);
  const click = t >= at("müşteri", 17) + 0.4;
  return (
    <AbsoluteFill>
      <Browser url={click ? "sitenin-adi.com/adapazari-cati-tamiri" : "sitenin-adi.com"} k={pop(t, S26[17], 0.4)} h={760}>
        <div style={{ display: "flex", gap: 26, padding: "16px 28px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: "#666", borderBottom: `2px solid ${LINE}`, position: "relative" }}>
          <b style={{ color: INK }}>USTA ÇATI</b><span style={{ color: open > 0.5 ? BLUE : "#666" }}>Hizmetler ▾</span><span>Yorumlar</span><span>İletişim</span>
        </div>
        {!click ? (
          <>
            <Hero title="Adapazarı'nda çatı tamiri" />
            <div style={{ padding: "0 26px", display: "flex", gap: 14 }}>{SERVICES.map((x) => <div key={x} style={{ flex: 1, padding: 14, borderRadius: 12, background: "#f6f4f0", fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: BLUE }}>{x} →</div>)}</div>
            {open > 0 && (
              <div style={{ position: "absolute", left: 160, top: 112, width: 380, ...card, padding: 12, opacity: open }}>
                {SERVICES.map((x, i) => <div key={x} style={{ padding: "14px 16px", borderRadius: 10, fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: INK, background: i === 0 && t > at("müşteri", 17) ? "#e8f0fe" : "transparent" }}>{x}</div>)}
              </div>
            )}
          </>
        ) : (
          <div style={{ padding: 26 }}>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: INK }}>Adapazarı'nda çatı akıntısı tamiri</div>
            <Lines n={6} />
          </div>
        )}
      </Browser>
      {!click && <svg width={56} height={56} viewBox="0 0 24 24" style={{ position: "absolute", left: interpolate(pr(t, at("menüden", 17), 0.8), [0, 1], [700, 300]), top: interpolate(pr(t, at("menüden", 17), 0.8), [0, 1], [TOP + 600, TOP + 150]), filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}><path d="M4 2 L4 20 L9 15 L12 22 L15 21 L12 14 L19 14 Z" fill="#111" stroke={INK} strokeWidth={1.3} /></svg>}
      {click && <Stamp text="2 TIKLA ✓" t={t} a={at("müşteri", 17) + 0.5} x={760} y={TOP + 700} color={GREEN} size={60} />}
    </AbsoluteFill>
  );
};

/* ---------- 18–19. clear next step: button → form, tap-to-call ---------- */
const SceneNext: React.FC = () => {
  const t = useT();
  const form = t >= at("form", 19);
  const phone = t >= at("telefon", 19) - 0.3;
  return (
    <AbsoluteFill>
      {!form ? (
        <Browser url="sitenin-adi.com/adapazari-cati-tamiri" k={pop(t, S26[18], 0.4)}><Hero title="Adapazarı'nda çatı akıntısı tamiri" cta={0.5 + Math.sin(t * 6) * 0.5} /></Browser>
      ) : (
        <>
          <Card k={pop(t, at("form", 19), 0.4)} style={{ right: phone ? 380 : 70 }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 30, color: INK }}>Ücretsiz keşif iste</div>
            {["Adınız", "Telefonunuz", "Sorun nedir?"].map((x) => <div key={x} style={{ marginTop: 14, padding: "16px 18px", borderRadius: 12, border: `2px solid ${LINE}`, fontFamily: fonts.sans, fontSize: 24, color: "#999" }}>{x}</div>)}
            <div style={{ marginTop: 18, padding: "16px 0", borderRadius: 999, background: OR, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 26 }}>Gönder</div>
          </Card>
          {phone && (
            <div style={{ position: "absolute", left: 730, top: TOP + 40, width: 290, height: 560, borderRadius: 44, background: "#111", padding: 12, transform: `translateX(${(1 - pop(t, at("telefon", 19) - 0.3, 0.4)) * 300}px)` }}>
              <div style={{ width: "100%", height: "100%", borderRadius: 34, background: "#fff", padding: "60px 18px 0", textAlign: "center" }}>
                <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: "#888" }}>Usta Çatı</div>
                <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 26, color: INK, marginTop: 8 }}>0264 000 00 00</div>
                <div style={{ margin: "40px auto 0", width: 110, height: 110, borderRadius: 55, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, boxShadow: `0 0 0 ${(Math.sin(t * 6) * 0.5 + 0.5) * 16}px rgba(34,163,90,0.3)` }}>📞</div>
                <div style={{ marginTop: 18, fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: GREEN }}>Tek dokunuşla ara</div>
              </div>
            </div>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 20. comment LİSTE ---------- */
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S26[20];
  const names = ["cati_ustasi_ali", "klimaservisi54", "dis.klinigi", "kuafor.elif"];
  return (
    <AbsoluteFill>
      <Card k={pop(t, a, 0.4)} style={{ background: "#16161a" }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: "#fff", textAlign: "center", paddingBottom: 12, borderBottom: "1px solid #333" }}>Yorumlar</div>
        {names.map((n, i) => {
          const k = pr(t, at("LİSTE", 20) + i * 0.3, 0.3);
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16, opacity: k }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, background: ["#ffd8c4", "#c9e6ff", "#d3f2dd", "#fde7a8"][i] }} />
              <div><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 20, color: "#bbb" }}>{n}</div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 30, color: "#fff" }}>LİSTE</div></div>
              <span style={{ marginLeft: "auto", fontSize: 26, color: RED }}>♥</span>
            </div>
          );
        })}
        <div style={{ marginTop: 22, padding: "16px 20px", borderRadius: 18, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, lineHeight: 1.35, transform: `scale(${pop(t, at("DM'den", 20), 0.35)})`, transformOrigin: "0 0" }}>
          📩 Hizmet sayfası için 8 maddelik kontrol listen burada 👇
        </div>
      </Card>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel26Liste: React.FC = () => {
  const t = useT();
  const B = (i: number) => S26[i] - 0.1;
  const endA = W26[W26.length - 1][2] + 0.3;
  const hits = [at("sıkıştırma.", 2), at("anlatmaz.", 5), at("kaçın.", 10), at("Stok", 12) + 0.2, at("tekrarlama.", 16)];
  const hit = hits.find((h) => t > h && t < h + 0.22);
  const shake = hit !== undefined ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 18 : 0;
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA + 0.4, 0.4), transform: `translateX(${shake}px)` }}>
        <Scene from={0} to={B(1)}><SceneIntro /></Scene>
        <Scene from={B(1)} to={B(2)}><SceneChecklist /></Scene>
        <Scene from={B(2)} to={B(3)}><ScenePages /></Scene>
        <Scene from={B(3)} to={B(6)}><SceneH1 /></Scene>
        <Scene from={B(6)} to={B(10)}><SceneExplain /></Scene>
        <Scene from={B(10)} to={B(11)}><SceneGeneric /></Scene>
        <Scene from={B(11)} to={B(13)}><ScenePhotos /></Scene>
        <Scene from={B(13)} to={B(15)}><SceneFAQ /></Scene>
        <Scene from={B(15)} to={B(17)}><SceneSEO /></Scene>
        <Scene from={B(17)} to={B(18)}><SceneMenu /></Scene>
        <Scene from={B(18)} to={B(20)}><SceneNext /></Scene>
        <Scene from={B(20)} to={END}><SceneCTA /></Scene>
        <Caption />
        <MoodChip />
      </AbsoluteFill>
      {[2, 3, 6, 11, 13, 15, 17, 18, 20].map((i) => <Halftone key={i} at={B(i)} />)}
      {t > endA + 0.4 && <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, opacity: pr(t, endA + 0.5, 0.5) }}><Logo width={460} color={LOGO_NAVY} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: INK }}>{HANDLE}</span></div>}
      <Audio src={staticFile("music26.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.14, 0.14, 0], clamp)} />
      <Audio src={staticFile("vo26.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
