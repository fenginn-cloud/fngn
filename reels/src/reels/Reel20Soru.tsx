// Reel 20 — "Bu basit SEO taktiği, sayfanı Google'ın ikinci sayfasından çıkarabilir." (Search Console question filter)
// Same structure as the reference, no presenter, Turkish Search Console UI labels, example business: a boiler
// service ("kombi servisi"). VO = vo20.mp3 (W20 word times, S20 sentence starts), music = music20.mp3.
import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { S20, VO20_END, W20 } from "./words20";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pio = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const useT = () => useCurrentFrame() / 30;
const END = VO20_END;
export const REEL20_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W20.find(([x, a]) => x.startsWith(word) && a >= S20[sent] - 0.01); return w ? w[1] : S20[sent]; };

const PAPER = "#F3F1EC", INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#d9d4cc", GREEN = "#2fae66", BLUE = "#1a73e8", RED = "#e0262b";
const card: React.CSSProperties = { background: "#fff", borderRadius: 26, boxShadow: "0 24px 60px -24px rgba(32,35,50,0.35)", border: `2px solid ${LINE}` };

/* ---------- captions (current sentence, keywords in orange serif) ---------- */
const SENTS: number[][] = (() => {
  const out: number[][] = [];
  let i = 0;
  S20.forEach((_, k) => {
    const next = k + 1 < S20.length ? S20[k + 1] : 1e9;
    const g: number[] = [];
    while (i < W20.length && W20[i][1] < next - 0.01) g.push(i++);
    out.push(g);
  });
  return out;
})();
const KEY = new Set(["SEO", "ikinci", "sitende", "Search", "Console'u", "Performans'a,", "Arama", "sonuçları'na", "on", "altı", "sırrı:", "Filtre", "Sorgu'yu", "normal", "ifadeye", "sekiz", "sorulardır.", "gösterimlere", "tıklanmayan", "cevap", "ara", "başlık", "iki", "sekizinci", "beşinci", "kıyısında.", "yetmez.", "cevaplayan", "DM"]);
const Caption: React.FC = () => {
  const t = useT();
  const si = SENTS.findIndex((g, n) => g.length && t >= W20[g[0]][1] - 0.1 && (n + 1 >= SENTS.length || !SENTS[n + 1].length || t < W20[SENTS[n + 1][0]][1] - 0.1));
  if (si < 0) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 190, display: "flex", flexWrap: "wrap", gap: "0 16px", fontFamily: fonts.sans, fontWeight: 500, fontSize: 64, lineHeight: 1.2, color: INK, letterSpacing: "-0.02em" }}>
      {SENTS[si].map((i) => {
        const on = pr(t, W20[i][1] - 0.05, 0.15);
        const word = W20[i][0];
        return <span key={i} style={{ opacity: on, filter: `blur(${(1 - on) * 6}px)`, ...(KEY.has(word) ? { fontFamily: fonts.serif, fontSize: 74, color: OR } : {}) }}>{word}</span>;
      })}
    </div>
  );
};

const Stamp: React.FC<{ text: string; t: number; a: number; x: number; y: number; rot?: number; color?: string; size?: number }> = ({ text, t, a, x, y, rot = -10, color = OR, size = 84 }) => {
  if (t < a) return null;
  const k = interpolate(t, [a, a + 0.18], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: pr(t, a, 0.08), padding: "8px 30px", border: `8px solid ${color}`, borderRadius: 16, fontFamily: fonts.display, fontWeight: 800, fontSize: size, color, background: "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>{text}</div>;
};
const Cursor: React.FC<{ x: number; y: number; click?: number }> = ({ x, y, click = 0 }) => (
  <svg width={56} height={56} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - click * 0.15})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    <path d="M4 2 L4 20 L9 15 L12 22 L15 21 L12 14 L19 14 Z" fill="#111" stroke="#fff" strokeWidth={1.3} />
  </svg>
);
const GDots: React.FC = () => <span style={{ display: "inline-flex", gap: 3 }}>{["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"].map((c, i) => <span key={i} style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 30, color: c }}>{"Google"[i]}</span>)}</span>;
const Lines: React.FC<{ n: number; w?: number[] }> = ({ n, w = [0.9, 0.7, 0.8, 0.6] }) => <>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ height: 12, borderRadius: 6, background: "#e4e0da", width: `${w[i % w.length] * 100}%`, marginTop: 12 }} />)}</>;

/* ---------- 1. SERP page 2 → page 1 ---------- */
const SceneSerp: React.FC = () => {
  const t = useT();
  const lift = pio(t, at("çıkarabilir.", 0) - 0.3, 0.8);
  const rows = ["Kombi bakımı fiyatları 2026", "Kombi servisi | Hızlı randevu", "Kombi neden su akıtır?", "Senin siten · Kombi servisi"];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 90, right: 90, top: 520, ...card, padding: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><GDots /><div style={{ flex: 1, height: 52, borderRadius: 26, border: `2px solid ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 22, fontFamily: fonts.sans, fontSize: 26, color: "#666" }}>kombi bakımı ne kadar sürer</div></div>
        <div style={{ marginTop: 18, fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: "#999" }}>{lift > 0.5 ? "Sayfa 1" : "Sayfa 2"}</div>
        {rows.map((r, i) => {
          const mine = i === 3;
          const y = mine ? interpolate(lift, [0, 1], [i * 150, 0]) : i * 150 + lift * 150 * (i < 3 ? 1 : 0);
          return (
            <div key={r} style={{ position: "absolute", left: 34, right: 34, top: 140 + y, padding: "18px 22px", borderRadius: 16, border: `3px solid ${mine ? RED : "transparent"}`, background: mine ? "#fff5f2" : "transparent" }}>
              <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#777" }}>www.{["kombifiyat", "servisim", "kombirehberi", "sitenin-adi"][i]}.com</div>
              <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: BLUE, marginTop: 4 }}>{r}</div>
            </div>
          );
        })}
        <div style={{ height: 640 }} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: pr(t, at("sayfanı", 0), 0.3) * (1 - lift) }}>
        <path d="M940 1250 C 1000 1000, 1000 820, 900 700" stroke={RED} strokeWidth={8} fill="none" strokeDasharray="16 12" />
        <path d="M880 730 L900 690 L935 720" stroke={RED} strokeWidth={8} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- 2. your business site ---------- */
const SceneSite: React.FC = () => {
  const t = useT();
  const k = pop(t, S20[1], 0.45);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, right: 120, top: 560, ...card, padding: 0, overflow: "hidden", transform: `scale(${k})` }}>
        <div style={{ height: 54, background: "#f2efea", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 14, fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>www.sitenin-adi.com</span></div>
        <div style={{ padding: 40, display: "flex", gap: 30 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 8, background: RED, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 20 }}>7/24 Servis</div>
            <div style={{ marginTop: 18, fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: INK, lineHeight: 1.05 }}>Kombi Servisi</div>
            <Lines n={3} />
            <div style={{ marginTop: 24, display: "inline-block", padding: "14px 28px", borderRadius: 999, background: INK, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 24 }}>Randevu al</div>
          </div>
          <svg width={220} height={300} viewBox="0 0 110 150"><rect x="10" y="5" width="90" height="140" rx="12" fill="#f1efea" stroke="#cfc9c0" strokeWidth="3" /><rect x="25" y="25" width="60" height="30" rx="5" fill="#e3ded6" /><circle cx="55" cy="95" r="18" fill="none" stroke={OR} strokeWidth="5" /><rect x="40" y="128" width="30" height="8" rx="4" fill="#cfc9c0" /></svg>
        </div>
      </div>
      <Stamp text="SENİN SİTEN" t={t} a={at("sitende", 1)} x={760} y={1260} rot={-10} color={RED} />
    </AbsoluteFill>
  );
};

/* ---------- Search Console shell ---------- */
const SC: React.FC<{ children?: React.ReactNode; active?: number }> = ({ children, active = -1 }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: 520, height: 1120, ...card, overflow: "hidden", display: "flex" }}>
    <div style={{ width: 250, background: "#f7f5f1", borderRight: `2px solid ${LINE}`, padding: "24px 18px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: fonts.sans, fontWeight: 600, fontSize: 22, color: INK }}><span style={{ width: 34, height: 34, borderRadius: 8, background: BLUE, display: "inline-block" }} />Search Console</div>
      {["Genel bakış", "Performans", "URL denetimi", "Sayfalar", "Site haritaları"].map((x, i) => (
        <div key={x} style={{ marginTop: 16, padding: "12px 14px", borderRadius: 999, background: i === active ? "#e3edfd" : "transparent", fontFamily: fonts.sans, fontWeight: i === active ? 700 : 500, fontSize: 22, color: i === active ? BLUE : "#555" }}>{x}</div>
      ))}
    </div>
    <div style={{ flex: 1, padding: 28, position: "relative" }}>{children}</div>
  </div>
);
const Chips: React.FC<{ t: number; dateLabel: string; filter?: boolean }> = ({ dateLabel, filter }) => (
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    <span style={{ padding: "10px 18px", borderRadius: 999, background: BLUE, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 20 }}>Arama türü: Web</span>
    <span style={{ padding: "10px 18px", borderRadius: 999, background: dateLabel.includes("16") ? OR : BLUE, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 20 }}>Tarih: {dateLabel}</span>
    {filter && <span style={{ padding: "10px 18px", borderRadius: 999, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 20 }}>Sorgu: özel normal ifade</span>}
    <span style={{ padding: "10px 18px", borderRadius: 999, border: `2px solid ${LINE}`, color: "#555", fontFamily: fonts.sans, fontWeight: 600, fontSize: 20 }}>+ Filtre ekle</span>
  </div>
);
const Metrics: React.FC = () => (
  <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
    {[["Toplam tıklama", "1,2 B", "#4285F4"], ["Toplam gösterim", "86,4 B", "#5e35b1"], ["Ort. TO", "%1,4", "#00897b"], ["Ort. konum", "14,2", "#e8710a"]].map(([l, v, c]) => (
      <div key={l} style={{ flex: 1, padding: "12px 14px", borderRadius: 12, background: c, color: "#fff" }}>
        <div style={{ fontFamily: fonts.sans, fontSize: 16 }}>{l}</div><div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 30 }}>{v}</div>
      </div>
    ))}
  </div>
);
const Chart: React.FC<{ t: number; months: number }> = ({ months }) => (
  <svg width={680} height={230} style={{ marginTop: 18 }}>
    {Array.from({ length: months }).map((_, i) => {
      const x = (i / Math.max(1, months - 1)) * 660 + 10;
      const h = 60 + Math.sin(i * 1.3) * 30 + i * 4;
      return <rect key={i} x={x - 8} y={210 - h} width={16} height={h} rx={4} fill={months > 6 ? "#7e57c2" : "#4285F4"} opacity={0.85} />;
    })}
  </svg>
);

/* ---------- 3–4. open Search Console, Performance, 16 months ---------- */
const SceneConsole: React.FC = () => {
  const t = useT();
  const perf = t >= at("Performans'a,", 2);
  const results = t >= at("Arama", 2);
  const dateOpen = t >= S20[3] + 0.2 && t < at("on", 3) + 0.8;
  const sixteen = t >= at("on", 3) + 0.4;
  const months = sixteen ? Math.round(interpolate(t, [at("on", 3) + 0.4, at("yıldan", 3)], [3, 16], clamp)) : 3;
  const iconK = pop(t, S20[2], 0.4) * (1 - pio(t, at("önce", 2), 0.3));
  return (
    <AbsoluteFill>
      {iconK > 0.01 && <div style={{ position: "absolute", left: 540, top: 1000, transform: `translate(-50%,-50%) scale(${iconK})`, width: 260, height: 260, borderRadius: 60, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 80px -20px rgba(26,115,232,0.7)" }}>
        <svg width={140} height={140} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2" fill="none" stroke="#fff" strokeWidth="2" /><path d="M7 14l3-3 3 2 4-5" stroke="#fff" strokeWidth="2" fill="none" /><path d="M9 21h6" stroke="#fff" strokeWidth="2" /></svg>
      </div>}
      {t >= at("önce", 2) && (
        <SC active={perf ? 1 : 0}>
          {results ? (
            <>
              <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: INK, marginBottom: 16 }}>Performans · Arama sonuçları</div>
              <Chips t={t} dateLabel={sixteen ? "Son 16 ay" : "Son 3 ay"} />
              <Metrics />
              <Chart t={t} months={months} />
              {dateOpen && (
                <div style={{ position: "absolute", left: 220, top: 120, width: 300, ...card, padding: 14 }}>
                  {["Son 7 gün", "Son 28 gün", "Son 3 ay", "Son 6 ay", "Son 12 ay", "Son 16 ay"].map((x) => (
                    <div key={x} style={{ padding: "12px 14px", borderRadius: 10, fontFamily: fonts.sans, fontSize: 22, color: INK, background: x === "Son 16 ay" && t > at("on", 3) ? "#fff1e8" : "transparent", fontWeight: x === "Son 16 ay" ? 700 : 500 }}>{x}</div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: INK }}>Performans<div style={{ marginTop: 20, padding: "18px 22px", borderRadius: 14, border: `2px solid ${BLUE}`, fontWeight: 500, fontSize: 26, color: BLUE, opacity: perf ? 1 : 0.3 }}>Arama sonuçları →</div></div>
          )}
          <Cursor x={results ? (dateOpen ? 420 : 260) : perf ? 230 : 120} y={results ? (dateOpen ? 520 : 80) : 120} />
        </SC>
      )}
      <Stamp text="1 YIL+" t={t} a={at("yıldan", 3)} x={760} y={1480} rot={-8} />
    </AbsoluteFill>
  );
};

/* ---------- 5. filter dialog + regex ---------- */
const REGEX = "^(\\S+\\s+){7,}\\S+$";
const SceneFilter: React.FC = () => {
  const t = useT();
  const step = t >= at("normal", 5) ? 3 : t >= at("Sorgu'yu", 5) ? 2 : t >= at("Filtre", 5) ? 1 : 0;
  const pasted = t >= at("yapıştır.", 5) - 0.2;
  const ctrl = pr(t, at("satırı", 5), 0.2) * (1 - pr(t, at("yapıştır.", 5) + 0.3, 0.2));
  return (
    <AbsoluteFill>
      <SC active={1}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: INK, marginBottom: 16 }}>Performans · Arama sonuçları</div>
        <Chips t={t} dateLabel="Son 16 ay" filter={pasted} />
        <Metrics />
        {step >= 1 && (
          <div style={{ position: "absolute", left: 40, right: 40, top: 300, ...card, padding: 28, transform: `scale(${pop(t, at("Filtre", 5), 0.35)})` }}>
            <div style={{ display: "flex", gap: 22, fontFamily: fonts.sans, fontWeight: 600, fontSize: 22 }}>
              {["Sorgu", "Sayfa", "Ülke", "Cihaz"].map((x, i) => <span key={x} style={{ paddingBottom: 8, borderBottom: i === 0 && step >= 2 ? `4px solid ${BLUE}` : "4px solid transparent", color: i === 0 && step >= 2 ? BLUE : "#666" }}>{x}</span>)}
            </div>
            {step >= 2 && (
              <div style={{ marginTop: 22, padding: "14px 18px", borderRadius: 12, border: `2px solid ${step >= 3 ? OR : LINE}`, fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: INK }}>
                {step >= 3 ? "Özel (normal ifade)" : "Şunu içeren sorgular ▾"}
              </div>
            )}
            {step >= 3 && (
              <div style={{ marginTop: 18, padding: "18px 20px", borderRadius: 12, background: pasted ? "#fff7d6" : "#f6f4f0", border: `3px solid ${pasted ? OR : LINE}`, fontFamily: "monospace", fontWeight: 700, fontSize: 34, color: INK, minHeight: 44 }}>
                {pasted ? REGEX : <span style={{ color: "#bbb" }}>normal ifade…</span>}
              </div>
            )}
            <div style={{ marginTop: 22, display: "flex", justifyContent: "flex-end" }}><span style={{ padding: "12px 26px", borderRadius: 999, background: BLUE, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 22 }}>Uygula</span></div>
          </div>
        )}
      </SC>
      {ctrl > 0 && <div style={{ position: "absolute", left: 140, top: 1520, display: "flex", gap: 12, transform: `scale(${ctrl})` }}>{["Ctrl", "V"].map((k) => <span key={k} style={{ padding: "14px 22px", borderRadius: 14, background: "#fff", border: `3px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`, fontFamily: fonts.sans, fontWeight: 700, fontSize: 34, color: INK }}>{k}</span>)}</div>}
    </AbsoluteFill>
  );
};

/* ---------- 6–7. only 8+ word searches → questions ---------- */
const QUERIES = ["kombi bakımı yılda kaç kez yapılmalı ve ne kadar sürer", "kombi basıncı düşüyor ne yapmalıyım evde kendim çözebilir miyim", "kombi su akıtıyor servis çağırmadan önce neye bakmalıyım", "yoğuşmalı kombi faturayı ne kadar düşürür gerçekten fark eder mi"];
const SceneQueries: React.FC = () => {
  const t = useT();
  const q = t >= S20[7];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 560, padding: "18px 24px", borderRadius: 16, background: "#fff7d6", border: `3px solid ${OR}`, fontFamily: "monospace", fontWeight: 700, fontSize: 40, color: INK, textAlign: "center" }}>{REGEX}</div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 700, display: "flex", flexDirection: "column", gap: 20 }}>
        {QUERIES.map((x, i) => {
          const k = pr(t, S20[6] + 0.5 + i * 0.35, 0.35);
          return (
            <div key={i} style={{ ...card, padding: "22px 26px", display: "flex", alignItems: "center", gap: 18, opacity: k, transform: `translateX(${(1 - k) * 60}px)` }}>
              <span style={{ width: 52, height: 52, borderRadius: 26, background: q ? OR : "#eee", color: q ? "#fff" : "#999", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 32, flexShrink: 0 }}>{q ? "?" : x.split(" ").length}</span>
              <span style={{ fontFamily: fonts.sans, fontSize: 30, color: INK, lineHeight: 1.3 }}>{x}{q ? "?" : ""}</span>
            </div>
          );
        })}
      </div>
      <Stamp text="8+ KELİME" t={t} a={at("kelimelik", 6)} x={740} y={1540} rot={-8} />
      <Stamp text="SORULAR" t={t} a={at("sorulardır.", 7)} x={330} y={1740} rot={8} color={GREEN} />
    </AbsoluteFill>
  );
};

/* ---------- 8–9. sort by impressions, find the low-click one ---------- */
const ROWS: [string, number, number][] = [["kombi bakımı yılda kaç kez yapılmalı ve ne kadar sürer", 2480, 3], ["kombi basıncı düşüyor ne yapmalıyım evde kendim çözebilir miyim", 1310, 41], ["kombi su akıtıyor servis çağırmadan önce neye bakmalıyım", 920, 35], ["yoğuşmalı kombi faturayı ne kadar düşürür gerçekten fark eder mi", 610, 22]];
const SceneTable: React.FC = () => {
  const t = useT();
  const sorted = t >= at("gösterimlere", 8) + 0.3;
  const hl = pr(t, at("tıklanmayan", 9), 0.3);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 50, right: 50, top: 560, ...card, padding: 26 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 150px 130px", padding: "10px 12px", fontFamily: fonts.sans, fontWeight: 700, fontSize: 22, color: "#666", borderBottom: `2px solid ${LINE}` }}>
          <span>Sorgu</span><span style={{ textAlign: "right", color: sorted ? BLUE : "#666" }}>Gösterim {sorted ? "↓" : ""}</span><span style={{ textAlign: "right" }}>Tıklama</span>
        </div>
        {(sorted ? ROWS : [ROWS[2], ROWS[0], ROWS[3], ROWS[1]]).map(([q, imp, clk], i) => {
          const target = q === ROWS[0][0];
          return (
            <div key={q} style={{ display: "grid", gridTemplateColumns: "1fr 150px 130px", alignItems: "center", padding: "20px 12px", borderBottom: `1px solid ${LINE}`, background: target ? `rgba(224,38,43,${0.08 * hl})` : "transparent", borderRadius: 10 }}>
              <span style={{ fontFamily: fonts.sans, fontSize: 24, color: INK, lineHeight: 1.3, paddingRight: 10 }}>{q}</span>
              <span style={{ textAlign: "right", fontFamily: fonts.display, fontWeight: 700, fontSize: 30, color: target ? RED : INK }}>{imp.toLocaleString("tr-TR")}</span>
              <span style={{ textAlign: "right", fontFamily: fonts.display, fontWeight: 700, fontSize: 30, color: target ? RED : INK, position: "relative" }}>
                {clk}
                {target && hl > 0 && <svg width={110} height={70} style={{ position: "absolute", right: -18, top: -16 }}><ellipse cx={55} cy={35} rx={50} ry={28} fill="none" stroke={RED} strokeWidth={5} strokeDasharray={260} strokeDashoffset={260 * (1 - hl)} /></svg>}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1440, display: "flex", justifyContent: "center", gap: 24, opacity: hl }}>
        <span style={{ ...card, padding: "18px 28px", fontFamily: fonts.sans, fontWeight: 700, fontSize: 38, color: INK }}>2.480 kez görüldü</span>
        <span style={{ ...card, padding: "18px 28px", fontFamily: fonts.sans, fontWeight: 700, fontSize: 38, color: RED }}>sadece 3 tıklama</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 10–11. page doesn't answer → add H2 + answer ---------- */
const ScenePage: React.FC = () => {
  const t = useT();
  const h2 = pop(t, at("ara", 11), 0.4);
  const ans = interpolate(t, [at("ilk", 11), at("cevapla.", 11) + 0.5], [0, 1], clamp);
  const QTXT = "Kombi bakımı yılda kaç kez yapılmalı ve ne kadar sürer?";
  const typed = QTXT.slice(0, Math.round(QTXT.length * interpolate(t, [at("O", 11), at("ara", 11)], [0, 1], clamp)));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 90, right: 90, top: 540, ...card, padding: 36 }}>
        <div style={{ fontFamily: fonts.sans, fontSize: 22, color: "#888" }}>www.sitenin-adi.com/kombi-bakimi</div>
        <div style={{ marginTop: 12, fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: INK }}>Kombi Bakımı</div>
        <Lines n={3} />
        {t >= S20[11] && (
          <div style={{ marginTop: 26, padding: "18px 20px", borderRadius: 14, border: `3px solid ${OR}`, background: "#fff7f0", transform: `scale(${0.96 + h2 * 0.04})` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ padding: "4px 10px", borderRadius: 6, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 20 }}>H2</span>
              <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 36, color: INK, lineHeight: 1.2 }}>{typed}</span>
            </div>
            <div style={{ marginTop: 16, fontFamily: fonts.sans, fontSize: 28, color: "#444", lineHeight: 1.45, opacity: ans > 0 ? 1 : 0 }}>
              {"Kombi bakımı yılda bir kez, kış başlamadan önce yapılmalı. Standart bir bakım yaklaşık 45-60 dakika sürer.".slice(0, Math.round(108 * ans))}
            </div>
          </div>
        )}
        <Lines n={4} />
      </div>
      {t < S20[11] && (
        <svg width={260} height={260} viewBox="0 0 24 24" style={{ position: "absolute", left: 640, top: 860, transform: `rotate(${Math.sin(t * 3) * 10}deg)` }}><circle cx="10" cy="10" r="6" stroke={INK} strokeWidth="2" fill="rgba(255,255,255,0.6)" /><path d="M15 15l5 5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" /></svg>
      )}
      <Stamp text="CEVAP YOK" t={t < S20[11] ? t : -1} a={at("belli", 10)} x={540} y={1300} rot={-10} color={RED} />
      {ans >= 1 && <Stamp text="CEVAPLANDI ✓" t={t} a={at("cevapla.", 11) + 0.5} x={680} y={1600} rot={-8} color={GREEN} size={70} />}
    </AbsoluteFill>
  );
};

/* ---------- 12–13. positions 8–15, edge of page one ---------- */
const SceneRanks: React.FC = () => {
  const t = useT();
  const band = pr(t, at("sekizinci", 12), 0.4);
  const edge = pr(t, S20[13], 0.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 160, right: 160, top: 520, ...card, padding: "20px 26px" }}>
        {Array.from({ length: 18 }).map((_, i) => {
          const n = i + 1;
          const inBand = n >= 8 && n <= 15;
          return (
            <div key={n} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16, height: 56, borderRadius: 10, background: inBand ? `rgba(234,108,45,${0.16 * band})` : "transparent" }}>
              <span style={{ width: 52, textAlign: "right", fontFamily: fonts.display, fontWeight: 700, fontSize: 26, color: inBand && band > 0.5 ? OR : "#aaa" }}>{n}</span>
              <div style={{ flex: 1, height: 14, borderRadius: 7, background: inBand && band > 0.5 ? OR : "#e7e2db", width: `${90 - i * 2}%` }} />
              {n === 10 && <div style={{ position: "absolute", left: -20, right: -20, top: 54, height: 5, background: RED, opacity: edge }} />}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 60, top: 1150, padding: "12px 22px", borderRadius: 12, background: RED, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, opacity: edge }}>1. sayfanın sonu</div>
      <div style={{ position: "absolute", left: 30, top: 1060, padding: "12px 22px", borderRadius: 12, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, transform: `scale(${pop(t, at("başla.", 12), 0.35)})` }}>8–15. sıra</div>
    </AbsoluteFill>
  );
};

/* ---------- 14–15. showing up isn't enough; the click goes to the answer ---------- */
const SceneClick: React.FC = () => {
  const t = useT();
  const move = pio(t, at("cevaplayan", 15) - 0.3, 0.6);
  const click = interpolate(t, [at("alır.", 15), at("alır.", 15) + 0.1, at("alır.", 15) + 0.25], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, ...card, padding: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><GDots /><div style={{ flex: 1, height: 52, borderRadius: 26, border: `2px solid ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 22, fontFamily: fonts.sans, fontSize: 24, color: "#666" }}>kombi bakımı yılda kaç kez yapılmalı…</div></div>
        {[["Kombi Servisi | Bize Ulaşın", "Uzman ekibimizle hizmetinizdeyiz.", false], ["Kombi bakımı yılda kaç kez yapılmalı?", "Yılda bir kez, kış başlamadan önce. Bakım 45-60 dk sürer.", true]].map(([title, desc, good], i) => (
          <div key={i} style={{ marginTop: 26, padding: "20px 22px", borderRadius: 16, border: `3px solid ${good && move > 0.5 ? GREEN : "transparent"}`, background: good && move > 0.5 ? "#effaf3" : "transparent" }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: BLUE }}>{title as string}</div>
            <div style={{ fontFamily: fonts.sans, fontSize: 26, color: "#555", marginTop: 6 }}>{desc as string}</div>
          </div>
        ))}
        <div style={{ height: 40 }} />
      </div>
      <Cursor x={interpolate(move, [0, 1], [700, 520])} y={interpolate(move, [0, 1], [880, 1150])} click={click} />
      <Stamp text="YETMEZ" t={t < at("cevaplayan", 15) ? t : -1} a={at("yetmez.", 14)} x={760} y={830} rot={-10} color={RED} />
      {click > 0 || t > at("alır.", 15) ? <Stamp text="TIKLANDI ✓" t={t} a={at("alır.", 15) + 0.1} x={560} y={1480} rot={-8} color={GREEN} size={72} /> : null}
    </AbsoluteFill>
  );
};

/* ---------- 16. DM ---------- */
const SceneDM: React.FC = () => {
  const t = useT();
  const a = S20[16];
  const msg = "Merhaba, sitem için yardım lazım 👋";
  const typed = msg.slice(0, Math.round(msg.length * interpolate(t, [a + 0.4, a + 2.0], [0, 1], clamp)));
  const sent = t > a + 2.3;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, right: 120, top: 560, ...card, padding: 34, transform: `scale(${pop(t, a - 0.1, 0.4)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 110, height: 110, borderRadius: 55, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo width={84} /></div>
          <div><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 34, color: INK }}>{HANDLE.replace("@", "")}</div><div style={{ fontFamily: fonts.sans, fontSize: 24, color: "#888" }}>Dijital Tasarım Stüdyosu</div></div>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
          <span style={{ flex: 1, padding: "14px 0", borderRadius: 12, background: BLUE, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26 }}>Takip et</span>
          <span style={{ flex: 1, padding: "14px 0", borderRadius: 12, background: INK, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, boxShadow: `0 0 0 ${pr(t, a + 0.2, 0.3) * 6}px rgba(234,108,45,0.5)` }}>Mesaj gönder</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 1000, ...card, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, opacity: pr(t, a + 0.3, 0.3) }}>
        <span style={{ flex: 1, fontFamily: fonts.sans, fontSize: 30, color: INK, minHeight: 40 }}>{sent ? "" : typed}<span style={{ opacity: Math.floor(t * 3) % 2 ? 1 : 0, color: OR }}>|</span></span>
        <span style={{ padding: "10px 22px", borderRadius: 999, background: typed.length === msg.length ? OR : "#ddd", color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 24 }}>Gönder</span>
      </div>
      {sent && <div style={{ position: "absolute", right: 140, top: 1160, padding: "18px 26px", borderRadius: "26px 26px 6px 26px", background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, transform: `scale(${pop(t, a + 2.3, 0.35)})`, transformOrigin: "100% 100%" }}>{msg}</div>}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1460, display: "flex", justifyContent: "center", opacity: pr(t, a + 2.6, 0.5) }}><Logo width={380} color={INK} /></div>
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

export const Reel20Soru: React.FC = () => {
  const t = useT();
  const B = (i: number) => S20[i] - 0.1;
  const shake = [at("yetmez.", 14), at("belli", 10)].some((a) => t > a && t < a + 0.22) ? (random(`sh${Math.floor(t * 30)}`) - 0.5) * 14 : 0;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
        <Scene from={0} to={B(1)}><SceneSerp /></Scene>
        <Scene from={B(1)} to={B(2)}><SceneSite /></Scene>
        <Scene from={B(2)} to={B(4)}><SceneConsole /></Scene>
        <Scene from={B(4) + 0.2} to={B(6)}><SceneFilter /></Scene>
        <Scene from={B(6)} to={B(8)}><SceneQueries /></Scene>
        <Scene from={B(8)} to={B(10)}><SceneTable /></Scene>
        <Scene from={B(10)} to={B(12)}><ScenePage /></Scene>
        <Scene from={B(12)} to={B(14)}><SceneRanks /></Scene>
        <Scene from={B(14)} to={B(16)}><SceneClick /></Scene>
        <Scene from={B(16)} to={END}><SceneDM /></Scene>
      </AbsoluteFill>
      <Caption />
      <Halftone a={B(4) + 0.2} />
      <Halftone a={B(16)} />
      <Audio src={staticFile("music20.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.16, 0.16, 0], clamp)} />
      <Audio src={staticFile("vo20.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
