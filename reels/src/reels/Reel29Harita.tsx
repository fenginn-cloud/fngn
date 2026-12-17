// Reel 29 — "20 saniyede binlerce liralık Google Haritalar tavsiyesi." Quick local-SEO tip for service businesses:
// after a job, before driving off, search "<hizmet> yakınımda" on the spot, skip the ads, look at the map top 3.
// You won this house — can the neighbour find you? If you're not top 3 the neighbour's job goes to a competitor.
// Send this to your team; screenshot the top 3 after every job. CTA "DM'den yaz" (profile review).
// Reel 19 look: paper background, blur-in captions with orange serif keywords, halftone, shake. No presenter.
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S29, VO29_END, W29 } from "./words29";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const useT = () => useCurrentFrame() / 30;
const END = VO29_END + 2.8;
export const REEL29_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W29.find(([x, a]) => x.startsWith(word) && a >= S29[sent] - 0.01); return w ? w[1] : S29[sent]; };

const PAPER = "#F3F1EC", INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#d9d4cc", GREEN = "#2fae66", RED = "#e5483b", BLUE = "#1a73e8";
const card: React.CSSProperties = { background: "#fff", borderRadius: 26, boxShadow: "0 24px 60px -24px rgba(32,35,50,0.35)", border: `2px solid ${LINE}` };

/* ---------- captions: current sentence word by word, keywords in orange serif ---------- */
const SENTS: number[][] = S29.map((st, n) => W29.map((_, i) => i).filter((i) => W29[i][1] >= st - 0.01 && (n + 1 >= S29.length || W29[i][1] < S29[n + 1] - 0.01)));
const KEY = new Set(["20", "binlerce", "Google", "Haritalar", "bitirdin,", "binmeden", "yakınımda\"", "Reklamları", "ilk", "üçe", "kazandın.", "komşu", "bulabiliyor", "yoksan,", "rakibine", "kaydet", "ekibine", "ekran", "görüntüsünü", "Haritada", "DM'den", "birlikte"]);
const Caption: React.FC = () => {
  const t = useT();
  const si = SENTS.findIndex((g, n) => t >= W29[g[0]][1] - 0.1 && (n + 1 >= SENTS.length || t < W29[SENTS[n + 1][0]][1] - 0.1));
  if (si < 0 || t > VO29_END + 0.35) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 190, display: "flex", flexWrap: "wrap", gap: "0 16px", fontFamily: fonts.sans, fontWeight: 500, fontSize: 64, lineHeight: 1.2, color: INK, letterSpacing: "-0.02em" }}>
      {SENTS[si].map((i) => {
        const on = pr(t, W29[i][1] - 0.05, 0.15);
        const word = W29[i][0];
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 6}px)`, ...(KEY.has(word) ? { fontFamily: fonts.serif, fontSize: 74, color: OR } : {}) }}>{word}</span>;
      })}
    </div>
  );
};

/* ---------- shared drawings ---------- */
const MapBg: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
    <rect width={900} height={900} fill="#eef0e6" />
    <path d="M0 610 C 200 560, 330 700, 520 640 S 800 520, 900 560 L900 640 C 800 610, 650 720, 520 720 S 180 650, 0 690Z" fill="#a8d1f0" />
    <rect x={80} y={90} width={220} height={150} rx={20} fill="#cfe8c4" />
    <rect x={600} y={260} width={190} height={170} rx={20} fill="#cfe8c4" />
    {[[0, 330, 900, 330], [0, 480, 900, 470], [210, 0, 250, 900], [470, 0, 430, 900], [700, 0, 720, 900], [0, 800, 900, 830]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#fff" strokeWidth={i === 1 ? 26 : 16} />)}
    <line x1={0} y1={480} x2={900} y2={470} stroke="#f7d78a" strokeWidth={8} />
  </svg>
);
const Pin: React.FC<{ c: string; size?: number; children?: React.ReactNode }> = ({ c, size = 70, children }) => (
  <div style={{ position: "relative", width: size, height: size * 1.25 }}>
    <svg width={size} height={size * 1.25} viewBox="0 0 40 50" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.3))" }}><path d="M20 49 C 20 49, 2 29, 2 19 A 18 18 0 0 1 38 19 C 38 29, 20 49, 20 49Z" fill={c} stroke="#fff" strokeWidth={2.5} /></svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.12, textAlign: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: size * 0.48, color: "#fff", lineHeight: 1.2 }}>{children}</div>
  </div>
);
const House: React.FC<{ w: number; roof: string; wall: string }> = ({ w, roof, wall }) => (
  <svg width={w} height={w * 0.85} viewBox="0 0 200 170">
    <rect x={10} y={150} width={180} height={14} rx={4} fill="#b9c79a" />
    <rect x={30} y={70} width={140} height={82} fill={wall} stroke={INK} strokeWidth={4} />
    <path d="M14 76 L100 14 L186 76Z" fill={roof} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={86} y={104} width={30} height={48} fill={OR} stroke={INK} strokeWidth={3} />
    <rect x={44} y={90} width={30} height={26} fill="#cfe6f7" stroke={INK} strokeWidth={3} />
    <rect x={128} y={90} width={30} height={26} fill="#cfe6f7" stroke={INK} strokeWidth={3} />
  </svg>
);
const Van: React.FC<{ w: number; c: string; label: string }> = ({ w, c, label }) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 200 110">
    <path d="M8 28 h120 v58 h-120Z" fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M128 42 h38 l26 26 v18 h-64Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M136 50 h26 l16 16 h-42Z" fill="#cfe6f7" stroke={INK} strokeWidth={3} />
    <rect x={8} y={60} width={120} height={14} fill={c} />
    <text x={68} y={52} textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize={label.length > 10 ? 13 : 17} fill={INK}>{label}</text>
    <circle cx={44} cy={90} r={14} fill={INK} /><circle cx={44} cy={90} r={5} fill="#ccc" />
    <circle cx={160} cy={90} r={14} fill={INK} /><circle cx={160} cy={90} r={5} fill="#ccc" />
  </svg>
);
const GLogo: React.FC<{ size: number }> = ({ size }) => (
  <span style={{ fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: size, letterSpacing: "-0.02em" }}>
    {[["G", "#4285f4"], ["o", "#ea4335"], ["o", "#fbbc05"], ["g", "#4285f4"], ["l", "#34a853"], ["e", "#ea4335"]].map(([l, c], i) => <span key={i} style={{ color: c }}>{l}</span>)}
  </span>
);
const RESULTS: [string, string, string][] = [["Kuzey Klima Servisi", "4,8", "212"], ["Doğa Teknik Klima", "4,9", "167"], ["Mavi Klima", "4,7", "98"]];
const Stars: React.FC<{ r: string; n: string }> = ({ r, n }) => <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#70757a", marginTop: 4 }}>{r} <span style={{ color: "#fbbc05" }}>★★★★★</span> ({n}) · Klima servisi</div>;

/* ---------- 0. hook: 20 seconds, map full of pins ---------- */
const SceneHook: React.FC = () => {
  const t = useT();
  const sec = Math.max(17, 20 - Math.floor(t));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 560, height: 920, ...card, overflow: "hidden", transform: `scale(${0.92 + 0.08 * pr(t, 0, 0.5)})` }}>
        <MapBg w={940} h={920} />
        {Array.from({ length: 26 }).map((_, i) => {
          const k = pop(t, 0.15 + i * 0.07, 0.3);
          return <div key={i} style={{ position: "absolute", left: 40 + random(`px${i}`) * 820, top: 40 + random(`py${i}`) * 760, transform: `scale(${k})`, transformOrigin: "50% 100%" }}><Pin c={i % 5 === 0 ? OR : GREEN} size={54}>★</Pin></div>;
        })}
        <div style={{ position: "absolute", left: 28, top: 28, display: "flex", gap: 12 }}>
          <span style={{ padding: "8px 18px", borderRadius: 12, background: INK, color: "#fff", fontFamily: "monospace", fontWeight: 700, fontSize: 30 }}>0:{sec}</span>
          <span style={{ padding: "8px 18px", borderRadius: 12, background: "#fff", color: INK, fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, border: `2px solid ${LINE}` }}>Kocaeli · Sakarya</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1530, textAlign: "center", transform: `scale(${pop(t, at("Google", 0) - 0.1, 0.4)})` }}>
        <span style={{ padding: "10px 26px", borderRadius: 16, background: OR, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 56 }}>HARİTALAR TAKTİĞİ</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 1. job done at the customer's house ---------- */
const SceneJob: React.FC = () => {
  const t = useT();
  const a = S29[1];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, top: 700, transform: `scale(${pop(t, a, 0.45)})`, transformOrigin: "50% 100%" }}><House w={800} roof="#3a5a8c" wall="#f6efe4" /></div>
      <div style={{ position: "absolute", left: interpolate(t, [a, a + 0.6], [-420, 120], { ...clamp, easing: Easing.out(Easing.cubic) }), top: 1200 }}><Van w={380} c={OR} label="SENİN FİRMAN" /></div>
      <div style={{ position: "absolute", left: 505, top: 470, transform: `translateY(${(1 - pr(t, at("evinde", 1) - 0.1, 0.35)) * -200}px)`, opacity: pr(t, at("evinde", 1) - 0.1, 0.2) }}><Pin c={BLUE} size={80}>•</Pin></div>
      <div style={{ position: "absolute", left: 610, top: 1240, padding: "14px 24px", borderRadius: 16, background: GREEN, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 40, transform: `scale(${pop(t, at("bitirdin,", 1), 0.35)})` }}>✓ İş tamam</div>
      <div style={{ position: "absolute", left: 640, top: 1350, padding: "14px 24px", borderRadius: 16, background: INK, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 40, transform: `scale(${pop(t, at("parayı", 1), 0.35)})` }}>₺ Ödendi</div>
    </AbsoluteFill>
  );
};

/* ---------- 2–3. search "klima servisi yakınımda", skip ads, look at top 3 ---------- */
const QUERY = "klima servisi yakınımda";
const ScenePhone: React.FC = () => {
  const t = useT();
  const a = S29[2];
  const typed = QUERY.slice(0, Math.round(QUERY.length * pr(t, at("Google'a", 2), at("yaz.", 2) - at("Google'a", 2))));
  const results = t >= at("yaz.", 2) + 0.15;
  const skip = pr(t, at("Reklamları", 3), 0.35);
  const top = pr(t, at("ilk", 3) - 0.1, 0.3);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 230, top: 520, width: 620, height: 1180, borderRadius: 70, background: INK, padding: 16, boxShadow: "0 40px 80px -30px rgba(32,35,50,0.6)", transform: `translateY(${(1 - pr(t, a, 0.45)) * 500}px)` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 56, background: "#fff", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 16, width: 140, height: 36, marginLeft: -70, borderRadius: 18, background: INK }} />
          <div style={{ padding: "76px 28px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <GLogo size={44} />
              <div style={{ flex: 1, padding: "14px 20px", borderRadius: 30, border: "2px solid #dfe1e5", fontFamily: fonts.sans, fontSize: 24, color: "#202124", whiteSpace: "nowrap", overflow: "hidden" }}>{typed}<span style={{ opacity: Math.floor(t * 3) % 2 && !results ? 1 : 0, color: BLUE }}>|</span></div>
            </div>
            {results && (
              <>
                <div style={{ height: 230, marginTop: 22, borderRadius: 18, overflow: "hidden", position: "relative", opacity: pr(t, at("yaz.", 2) + 0.15, 0.3) }}>
                  <MapBg w={564} h={230} />
                  {[[120, 60], [300, 110], [420, 40], [210, 150]].map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x, top: y }}><Pin c={i === 0 ? "#888" : RED} size={34}>{i ? i : ""}</Pin></div>)}
                </div>
                <div style={{ overflow: "hidden", height: 150 * (1 - skip), opacity: 1 - skip * 0.6, marginTop: 14, position: "relative" }}>
                  <div style={{ padding: "18px 6px", borderBottom: "1px solid #eee" }}>
                    <span style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 18, color: "#202124", border: "2px solid #202124", borderRadius: 6, padding: "1px 8px" }}>Sponsorlu</span>
                    <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: "#1a0dab", marginTop: 8 }}>Hızlı Klima Teknik</div>
                    <Stars r="4,6" n="41" />
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 70, height: 10, borderRadius: 5, background: RED, transform: `scaleX(${pr(t, at("Reklamları", 3) - 0.15, 0.2)})`, transformOrigin: "0 50%" }} />
                </div>
                {RESULTS.map(([n, r, c], i) => {
                  const k = pr(t, at("yaz.", 2) + 0.25 + i * 0.12, 0.3);
                  return (
                    <div key={n} style={{ display: "flex", gap: 16, alignItems: "center", padding: "20px 12px", borderBottom: "1px solid #eee", opacity: k, borderRadius: 16, background: top ? `rgba(234,108,45,${0.1 * top})` : "transparent", outline: top > 0.5 ? `3px solid ${OR}` : "none", marginTop: 6 }}>
                      <span style={{ width: 44, height: 44, borderRadius: 22, background: top > 0.5 ? OR : "#f1f3f4", color: top > 0.5 ? "#fff" : "#5f6368", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 24, flexShrink: 0, transform: `scale(${1 + 0.25 * Math.max(0, Math.sin((t - at("ilk", 3)) * 6)) * top * (t < at("bak.", 3) + 0.5 ? 1 : 0)})` }}>{i + 1}</span>
                      <div><div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: "#202124" }}>{n}</div><Stars r={r} n={c} /></div>
                    </div>
                  );
                })}
                <div style={{ textAlign: "center", fontFamily: fonts.sans, fontSize: 22, color: "#9aa0a6", marginTop: 10, opacity: top }}>· · ·</div>
                <div style={{ display: "flex", gap: 16, alignItems: "center", padding: "14px 12px", opacity: 0.45 * top }}>
                  <span style={{ width: 44, height: 44, borderRadius: 22, background: "#f1f3f4", color: "#5f6368", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 24 }}>5</span>
                  <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: "#202124" }}>Senin firman?</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {skip > 0 && t < at("ilk", 3) + 0.2 && <div style={{ position: "absolute", left: 60, top: 1020, padding: "12px 22px", borderRadius: 14, background: RED, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 38, transform: `rotate(-6deg) scale(${pop(t, at("Reklamları", 3), 0.3)})` }}>REKLAMI GEÇ</div>}
      {top > 0 && <div style={{ position: "absolute", left: 40, top: 1180, padding: "12px 22px", borderRadius: 14, background: OR, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 40, transform: `rotate(-6deg) scale(${pop(t, at("ilk", 3), 0.3)})` }}>İLK 3</div>}
    </AbsoluteFill>
  );
};

/* ---------- 4–6. you won this house; can the neighbour find you? ---------- */
const SceneStreet: React.FC = () => {
  const t = useT();
  const zoom = pr(t, S29[5] - 0.1, 0.6);
  const sc = 1.45 - 0.45 * zoom;
  const line = pr(t, at("komşu", 5) - 0.1, 0.6);
  const q = pop(t, at("seni", 5), 0.35);
  const lost = t >= S29[6] - 0.1;
  const rival = pr(t, at("komşunun", 6) - 0.1, 0.7);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 560, width: 1080, height: 1000, transform: `scale(${sc})`, transformOrigin: "25% 60%" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, height: 120, background: "#c9cdd4" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 54, height: 10, backgroundImage: "linear-gradient(90deg,#fff 50%,transparent 50%)", backgroundSize: "80px 10px" }} />
        </div>
        <div style={{ position: "absolute", left: 50, top: 300 }}><House w={460} roof="#3a5a8c" wall="#f6efe4" /></div>
        <div style={{ position: "absolute", left: 570, top: 300 }}><House w={460} roof="#b34a3a" wall="#f3e2b8" /></div>
        <div style={{ position: "absolute", left: 230, top: 120, transform: `scale(${pop(t, at("kazandın.", 4) - 0.1, 0.4)})`, transformOrigin: "50% 100%" }}><Pin c={GREEN} size={110}>✓</Pin></div>
        <svg width={1080} height={400} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 16 }).map((_, i) => { const u = i / 15; if (u > line) return null; const x = (1 - u) * (1 - u) * 340 + 2 * u * (1 - u) * 560 + u * u * 760, y = (1 - u) * (1 - u) * 150 + 2 * u * (1 - u) * 30 + u * u * 150; return <circle key={i} cx={x} cy={y} r={7} fill={INK} />; })}
        </svg>
        <div style={{ position: "absolute", left: 745, top: 120, transform: `scale(${q})`, transformOrigin: "50% 100%" }}><Pin c={lost ? RED : "#f2a900"} size={110}>?</Pin></div>
        {lost && <div style={{ position: "absolute", left: interpolate(rival, [0, 1], [1100, 640]), top: 740 }}><Van w={340} c="#7b3fe4" label="RAKİP KLİMA" /></div>}
      </div>
      {lost && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 1560, ...card, padding: "22px 30px", display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(t, at("yoksan,", 6) - 0.1, 0.35)})` }}>
          <span style={{ width: 54, height: 54, borderRadius: 27, background: "#f1f3f4", color: "#5f6368", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 28 }}>5</span>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 34, color: INK }}>Senin firman <span style={{ color: RED, fontWeight: 600 }}>· ilk 3&apos;te değil</span></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 7. save & send to your team ---------- */
const SceneTeam: React.FC = () => {
  const t = useT();
  const a = S29[7];
  const sent = pop(t, at("gönder.", 7) - 0.1, 0.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 150, right: 150, top: 560, ...card, padding: 30, transform: `scale(${pop(t, a, 0.4)})` }}>
        <div style={{ height: 380, borderRadius: 18, background: INK, position: "relative", overflow: "hidden" }}>
          <MapBg w={720} h={380} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(32,35,50,0.35)" }} />
          <div style={{ position: "absolute", left: "50%", top: "50%", width: 110, height: 110, marginLeft: -55, marginTop: -55, borderRadius: 55, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: INK }}>▶</div>
          <div style={{ position: "absolute", left: 20, bottom: 18, fontFamily: fonts.display, fontWeight: 800, fontSize: 34, color: "#fff" }}>Haritalar taktiği</div>
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 24 }}>
          <div style={{ flex: 1, padding: "18px 0", textAlign: "center", borderRadius: 16, fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, background: t >= at("kaydet", 7) - 0.05 ? OR : "#f1efe9", color: t >= at("kaydet", 7) - 0.05 ? "#fff" : INK }}>🔖 Kaydet</div>
          <div style={{ flex: 1, padding: "18px 0", textAlign: "center", borderRadius: 16, fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, background: t >= at("ekibine", 7) - 0.05 ? OR : "#f1efe9", color: t >= at("ekibine", 7) - 0.05 ? "#fff" : INK }}>➤ Gönder</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 1240, ...card, padding: "22px 28px", display: "flex", alignItems: "center", gap: 20, transform: `scale(${sent})` }}>
        <div style={{ display: "flex" }}>{["A", "M", "E"].map((l, i) => <span key={l} style={{ width: 70, height: 70, borderRadius: 35, marginLeft: i ? -18 : 0, border: "4px solid #fff", background: [GREEN, BLUE, OR][i], color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 32 }}>{l}</span>)}</div>
        <div><div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 36, color: INK }}>Saha Ekibi</div><div style={{ fontFamily: fonts.sans, fontSize: 26, color: GREEN }}>Gönderildi ✓✓</div></div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 8. screenshot the top 3 after every job ---------- */
const SceneShots: React.FC = () => {
  const t = useT();
  const a = S29[8];
  const flash = interpolate(t, [at("ekran", 8), at("ekran", 8) + 0.08, at("ekran", 8) + 0.35], [0, 0.9, 0], clamp);
  const jobs: [string, string][] = [["Serdivan", "12 Ara"], ["İzmit", "14 Ara"], ["Gebze", "16 Ara"]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: fonts.serif, fontStyle: "italic", fontSize: 58, color: INK, opacity: pr(t, a, 0.3) }}>Her işten sonra 📸</div>
      {jobs.map(([d, dt], i) => {
        const k = pop(t, a + 0.25 + i * 0.35, 0.4);
        return (
          <div key={d} style={{ position: "absolute", left: 70 + i * 320, top: 700 + (i % 2) * 40, width: 300, ...card, padding: 14, transform: `rotate(${(i - 1) * 4}deg) scale(${k})` }}>
            <div style={{ fontFamily: "Arial", fontWeight: 700, fontSize: 22, color: "#5f6368", paddingBottom: 8 }}><GLogo size={22} /> · {d}</div>
            {RESULTS.map(([n], j) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 4px", borderTop: "1px solid #eee" }}>
                <span style={{ width: 28, height: 28, borderRadius: 14, background: j === 2 - i && i < 2 ? GREEN : "#f1f3f4", color: j === 2 - i && i < 2 ? "#fff" : "#5f6368", fontFamily: fonts.display, fontWeight: 800, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>{j + 1}</span>
                <span style={{ fontFamily: fonts.sans, fontSize: 19, color: "#202124", fontWeight: j === 2 - i && i < 2 ? 800 : 500 }}>{j === 2 - i && i < 2 ? "Senin firman" : n}</span>
              </div>
            ))}
            <div style={{ fontFamily: "monospace", fontSize: 18, color: "#9aa0a6", marginTop: 6 }}>{dt}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 120, right: 120, top: 1200, ...card, padding: "24px 30px", opacity: pr(t, at("alsınlar.", 8) - 0.2, 0.3) }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 34, color: INK }}>Nerede ilk 3&apos;tesin, nerede değilsin?</div>
        <div style={{ fontFamily: fonts.sans, fontSize: 28, color: "#7a756e", marginTop: 8 }}>Mahalle mahalle haritanı çıkar.</div>
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ---------- 9. CTA ---------- */
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S29[9];
  const dm = at("DM'den", 9);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 110, right: 110, top: 560, ...card, padding: "34px 38px", transform: `scale(${pop(t, a, 0.4)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ padding: "6px 14px", borderRadius: 10, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 24 }}>FNGN</span>
          <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 38, color: INK }}>Haritalarda ilk 3&apos;e</span>
        </div>
        {["İşletme profilindeki eksikler", "Kategori, hizmetler, fotoğraflar", "Yorum akışı ve web sitesi bağlantısı"].map((l, i) => {
          const k = pr(t, a + 0.3 + i * 0.35, 0.3);
          return (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 22, opacity: k, transform: `translateX(${(1 - k) * -30}px)` }}>
              <span style={{ width: 46, height: 46, borderRadius: 23, background: GREEN, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 26, flexShrink: 0 }}>✓</span>
              <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: INK, lineHeight: 1.2 }}>{l}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 110, top: 1130, padding: "22px 34px", borderRadius: "30px 30px 6px 30px", background: `linear-gradient(135deg, #7b3fe4, ${OR})`, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 36, transform: `scale(${pop(t, dm - 0.1, 0.35)})`, transformOrigin: "100% 100%" }}>Merhaba, Haritalar profilime bakar mısınız? 👋</div>
      <div style={{ position: "absolute", left: 110, top: 1290, padding: "20px 30px", borderRadius: "30px 30px 30px 6px", background: "#fff", border: `2px solid ${LINE}`, color: INK, fontFamily: fonts.sans, fontSize: 34, opacity: pr(t, dm + 0.7, 0.3), transform: `translateY(${(1 - pr(t, dm + 0.7, 0.3)) * 20}px)` }}>Birlikte bakalım 🙌</div>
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
    dots.push(<circle key={`${x}-${y}`} cx={x + ((y / 60) % 2) * 30} cy={y} r={Math.max(0, 44 * k - d * 18)} fill={INK} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{dots}</svg>;
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel29Harita: React.FC = () => {
  const t = useT();
  const B = (i: number) => S29[i] - 0.1;
  const endA = VO29_END + 0.4;
  const hit = [at("kazandın.", 4), at("gidiyor.", 6)].find((h) => t > h && t < h + 0.22);
  const shake = hit !== undefined ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 16 : 0;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA, 0.4), transform: `translateX(${shake}px)` }}>
        <div style={{ position: "absolute", left: 70, right: 70, top: 90, display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 22, color: "#9a948b", letterSpacing: "0.08em" }}><span>FNGN DİJİTAL</span><span>{HANDLE}</span></div>
        <Scene from={0} to={B(1)}><SceneHook /></Scene>
        <Scene from={B(1)} to={B(2)}><SceneJob /></Scene>
        <Scene from={B(2)} to={B(4)}><ScenePhone /></Scene>
        <Scene from={B(4)} to={B(7)}><SceneStreet /></Scene>
        <Scene from={B(7)} to={B(8)}><SceneTeam /></Scene>
        <Scene from={B(8)} to={B(9)}><SceneShots /></Scene>
        <Scene from={B(9)} to={END}><SceneCTA /></Scene>
        <Caption />
      </AbsoluteFill>
      {[2, 4, 7, 9].map((i) => <Halftone key={i} at={B(i)} />)}
      {t > endA + 0.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: pr(t, endA + 0.4, 0.5) }}><Logo width={480} color={INK} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: INK }}>{HANDLE}</span><span style={{ fontFamily: "monospace", fontSize: 24, color: "#7a756e" }}>DM&apos;den yazın</span></div>}
      <Audio src={staticFile("music29.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1.2, END], [0, 0.15, 0.15, 0], clamp)} />
      <Audio src={staticFile("vo29.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
