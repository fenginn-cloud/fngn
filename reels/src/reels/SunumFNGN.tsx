// FNGN Dijital — 16:9 presentation film (~86 s) to play in client meetings: problem → one roof → 7 services →
// numbers → clients → process → contact. VO public/sunum/vo.mp3 (WS/SENT), music public/sunum/music.mp3,
// footage public/sunum/{villa,drone}.mp4 (FNGN's own productions), client logos public/sunum/logos/1..13.png.
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { SENT, SUNUM_END, WS } from "./wordsSunum";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.45) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
const pio = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const useT = () => useCurrentFrame() / 30;
const END = SUNUM_END;
export const SUNUM_FRAMES = s(END);
const OR = LOGO_ORANGE, BG = "#070707", FG = "#F5F2EE", MUTED = "#9a958e", LINE = "rgba(255,255,255,0.10)";
const wordAt = (word: string, after = 0) => { const w = WS.find(([x, a]) => x.startsWith(word) && a >= after); return w ? w[1] : after; };

/* ---------- backdrop: deep dark with slow orange glows and a faint grid ---------- */
const Backdrop: React.FC = () => {
  const t = useT();
  const x1 = 20 + Math.sin(t * 0.13) * 12, y1 = 25 + Math.cos(t * 0.11) * 10;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${x1}% ${y1}%, rgba(234,108,45,0.20), transparent 45%), radial-gradient(ellipse at ${100 - x1}% ${100 - y1}%, rgba(234,108,45,0.12), transparent 50%), ${BG}` }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
        {Array.from({ length: 21 }).map((_, i) => <line key={`v${i}`} x1={i * 96} x2={i * 96} y1={0} y2={1080} stroke="rgba(255,255,255,0.04)" />)}
        {Array.from({ length: 12 }).map((_, i) => <line key={`h${i}`} x1={0} x2={1920} y1={i * 96} y2={i * 96} stroke="rgba(255,255,255,0.04)" />)}
      </svg>
    </AbsoluteFill>
  );
};
const card: React.CSSProperties = { background: "rgba(22,22,22,0.92)", border: `1.5px solid ${LINE}`, borderRadius: 28, boxShadow: "0 40px 90px -30px rgba(0,0,0,0.8)" };
const fadeWords = (text: string, t: number, a: number, step = 0.06) => text.split(" ").map((x, i) => {
  const k = pr(t, a + i * step, 0.35);
  return <span key={i} style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 18}px)`, filter: `blur(${(1 - k) * 6}px)`, marginRight: "0.28em" }}>{x}</span>;
});

/* ---------- 0. intro: logo builds out of the dark ---------- */
const Intro: React.FC = () => {
  const t = useT();
  const sweep = interpolate(t, [0.4, 2.2], [-30, 130], clamp);
  const out = pio(t, 5.6, 0.6);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 46, opacity: 1 - out, transform: `scale(${1 + out * 0.08})` }}>
      <div style={{ filter: `drop-shadow(0 0 ${40 * pr(t, 1.5, 1)}px rgba(234,108,45,0.45))` }}>
        <Logo width={980} parts={{ stem: pio(t, 0.6, 0.5), f1: pio(t, 0.9, 0.5), f2: pio(t, 1.2, 0.5), ngn: pr(t, 1.6, 0.7), sub: pr(t, 2.4, 0.6) }} />
      </div>
      <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: 40, letterSpacing: "0.32em", color: MUTED, opacity: pr(t, 3.0, 0.6), WebkitMaskImage: `linear-gradient(90deg, #000 ${sweep - 30}%, rgba(0,0,0,0.4) ${sweep}%, #000 ${sweep + 30}%)` }}>DİJİTAL TASARIM STÜDYOSU</div>
    </AbsoluteFill>
  );
};

/* ---------- 1. "Bugün her işletme dijitalde." + 2. problem cards ---------- */
const PROBLEMS: [string, number, number, number][] = [
  ["Site 3 yıldır güncellenmedi", 220, 250, -6], ["“Bu ay ne paylaşacağız?”", 1180, 200, 5], ["Reklama bütçe gidiyor, dönüş yok", 300, 720, 4],
  ["Takipçi var, müşteri yok", 1240, 700, -5], ["Logo her yerde farklı", 760, 140, 3], ["Mesajlara geç dönülüyor", 700, 860, -3],
];
const Problem: React.FC = () => {
  const t = useT();
  const a0 = SENT[0], a1 = SENT[1], merge = pio(t, SENT[2] + 0.3, 1.1);
  const head = pr(t, a0, 0.5) * (1 - pr(t, a1 - 0.2, 0.4));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", fontFamily: fonts.display, fontWeight: 700, fontSize: 104, color: FG, letterSpacing: "-0.03em", opacity: head }}>
        {fadeWords("Bugün her işletme", t, a0)}<span style={{ fontFamily: fonts.serif, fontWeight: 400, color: OR }}>{fadeWords("dijitalde.", t, a0 + 0.5)}</span>
      </div>
      {PROBLEMS.map(([txt, x, y, r], i) => {
        const k = pop(t, a1 + 0.4 + i * 0.45, 0.5);
        const jitter = Math.sin(t * 6 + i * 2) * 4 * (1 - merge);
        const mx = x + (960 - 240 - x) * merge, my = y + (540 - 60 - y) * merge;
        return (
          <div key={i} style={{ position: "absolute", left: mx, top: my + jitter, transform: `rotate(${r * (1 - merge)}deg) scale(${k * (1 - merge * 0.7)})`, opacity: k * (1 - merge), ...card, padding: "26px 34px", display: "flex", alignItems: "center", gap: 18, fontFamily: fonts.sans, fontWeight: 500, fontSize: 36, color: FG, whiteSpace: "nowrap" }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: "#e0262b", boxShadow: "0 0 18px #e0262b" }} />{txt}
          </div>
        );
      })}
      {/* one roof */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 30, opacity: pr(t, SENT[2] + 0.9, 0.6) }}>
        <div style={{ width: 200 * merge, height: 200 * merge, borderRadius: 999, background: `radial-gradient(circle, ${OR}, rgba(234,108,45,0.0) 70%)`, filter: "blur(4px)" }} />
        <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 96, color: FG, letterSpacing: "-0.03em" }}>
          Hepsi <span style={{ fontFamily: fonts.serif, fontWeight: 400, color: OR }}>tek çatı</span> altında.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- service section frame ---------- */
const Service: React.FC<{ i: number; title: string; lead: string; bullets: string[]; at: number; children: React.ReactNode }> = ({ i, title, lead, bullets, at, children }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, top: 250, width: 720 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, letterSpacing: "0.2em", color: OR, opacity: pr(t, at, 0.4) }}>
          <span style={{ width: 60, height: 3, background: OR, transform: `scaleX(${pr(t, at, 0.5)})`, transformOrigin: "0 50%" }} />{String(i).padStart(2, "0")} / 07
        </div>
        <div style={{ marginTop: 22, fontFamily: fonts.display, fontWeight: 700, fontSize: 92, lineHeight: 1.0, color: FG, letterSpacing: "-0.03em" }}>{fadeWords(title, t, at + 0.1, 0.1)}</div>
        <div style={{ marginTop: 26, fontFamily: fonts.sans, fontSize: 36, lineHeight: 1.4, color: MUTED, opacity: pr(t, at + 0.5, 0.5) }}>{lead}</div>
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 18 }}>
          {bullets.map((b, k) => {
            const o = pr(t, at + 1.0 + k * 0.35, 0.4);
            return <div key={b} style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: fonts.sans, fontWeight: 500, fontSize: 34, color: FG, opacity: o, transform: `translateX(${(1 - o) * -30}px)` }}><span style={{ width: 12, height: 12, borderRadius: 3, background: OR }} />{b}</div>;
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 960, top: 120, width: 840, height: 840 }}>{children}</div>
    </AbsoluteFill>
  );
};

/* 01 brand */
const VisBrand: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const sw = ["#202332", OR, "#F3EEE7", "#FFFFFF"];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: 150, width: 720, height: 320, ...card, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={720} height={320} style={{ position: "absolute", inset: 0, opacity: 0.5 * pr(t, at, 0.6) }}>
          {[160, 360, 560].map((x) => <line key={x} x1={x} x2={x} y1={20} y2={300} stroke={OR} strokeDasharray="6 8" />)}
          <line x1={20} x2={700} y1={160} y2={160} stroke={OR} strokeDasharray="6 8" />
          <circle cx={360} cy={160} r={120 * pr(t, at + 0.3, 0.8)} fill="none" stroke="rgba(255,255,255,0.15)" />
        </svg>
        <Logo width={520} parts={{ stem: pio(t, at + 0.5, 0.4), f1: pio(t, at + 0.8, 0.4), f2: pio(t, at + 1.0, 0.4), ngn: pr(t, at + 1.3, 0.5), sub: pr(t, at + 1.7, 0.5) }} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 510, display: "flex", gap: 22 }}>
        {sw.map((c, i) => {
          const k = pop(t, at + 1.6 + i * 0.15, 0.4);
          return <div key={c} style={{ width: 160, height: 200, borderRadius: 22, background: c, transform: `scale(${k})`, border: `1.5px solid ${LINE}`, position: "relative" }}>
            <span style={{ position: "absolute", left: 14, bottom: 12, fontFamily: fonts.sans, fontSize: 20, color: i >= 2 ? "#202332" : "#fff" }}>{c.toUpperCase()}</span>
          </div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 740, ...card, padding: "18px 28px", display: "flex", alignItems: "baseline", gap: 24, opacity: pr(t, at + 2.3, 0.5) }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 64, color: FG }}>Aa</span>
        <span style={{ fontFamily: fonts.serif, fontSize: 64, color: OR }}>Aa</span>
        <span style={{ fontFamily: fonts.sans, fontSize: 26, color: MUTED }}>Tipografi sistemi</span>
      </div>
    </AbsoluteFill>
  );
};

/* 02 web & software */
const CODE = ["const site = createSite({", "  hizli: true, mobil: true,", "  seo: 'güçlü',", "});", "panel.yayinla(site); // ✓"];
const VisWeb: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const scroll = interpolate(t, [at + 0.6, at + 6], [0, -520], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, top: 110, width: 600, height: 560, ...card, overflow: "hidden", transform: `translateY(${(1 - pr(t, at, 0.6)) * 60}px)`, opacity: pr(t, at, 0.5) }}>
        <div style={{ height: 50, background: "#1b1b1b", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
          <span style={{ marginLeft: 16, fontFamily: fonts.sans, fontSize: 20, color: MUTED }}>fngn.com.tr</span>
        </div>
        <Img src={staticFile("site/fngn-mobile-tr.jpg")} style={{ width: 600, transform: `translateY(${scroll}px)` }} />
      </div>
      <div style={{ position: "absolute", left: 420, top: 470, width: 400, ...card, padding: "26px 28px", fontFamily: "monospace", fontSize: 22, lineHeight: 1.6, color: "#d6d0c8", opacity: pr(t, at + 1.4, 0.5), transform: `translateY(${(1 - pr(t, at + 1.4, 0.5)) * 40}px)` }}>
        {CODE.map((l, i) => {
          const n = Math.round(interpolate(t, [at + 1.6 + i * 0.5, at + 2.0 + i * 0.5], [0, l.length], clamp));
          return <div key={i} style={{ color: l.includes("✓") ? OR : undefined, whiteSpace: "pre" }}>{l.slice(0, n)}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 720, display: "flex", gap: 18, opacity: pr(t, at + 3.2, 0.5) }}>
        {[["Hız", "98"], ["Mobil", "100"], ["SEO", "96"]].map(([k, v]) => (
          <div key={k} style={{ ...card, padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ width: 54, height: 54, borderRadius: 27, border: `5px solid ${OR}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.display, fontWeight: 700, fontSize: 20, color: FG }}>{v}</span>
            <span style={{ fontFamily: fonts.sans, fontSize: 24, color: MUTED }}>{k}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* 03 social */
const FEED = ["ref/ink15a.png", "ref/sil16_pair.png", "ref/still09.png", "ref/ink15b.png", "ref/sil16_hand.png", "ref/last10b.jpg", "ref/sil16_door.png", "ref/last10a.jpg", "ref/sil16_wave.png"];
const VisSocial: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const likes = Math.round(interpolate(t, [at + 1, at + 5], [120, 4870], clamp));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 80, top: 40, width: 380, height: 780, borderRadius: 56, background: "#111", border: "8px solid #222", overflow: "hidden", boxShadow: "0 40px 90px -30px rgba(0,0,0,0.9)", opacity: pr(t, at, 0.5), transform: `translateY(${(1 - pr(t, at, 0.6)) * 60}px)` }}>
        <div style={{ padding: "26px 22px 14px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: "#000", display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${OR}` }}><Logo width={42} sub={false} /></div>
          <div><div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 20, color: FG }}>markan</div><div style={{ fontFamily: fonts.sans, fontSize: 16, color: MUTED }}>Takipçi {Math.round(likes * 2.4).toLocaleString("tr-TR")}</div></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }}>
          {FEED.map((f, i) => <Img key={i} src={staticFile(f)} style={{ width: "100%", height: 150, objectFit: "cover", opacity: pr(t, at + 0.4 + i * 0.18, 0.3), filter: "grayscale(0.2)" }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 500, top: 120, width: 320, ...card, padding: 24, opacity: pr(t, at + 1.2, 0.5) }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 22, letterSpacing: "0.12em", color: MUTED }}>İÇERİK TAKVİMİ</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginTop: 14 }}>
          {Array.from({ length: 28 }).map((_, i) => <div key={i} style={{ height: 30, borderRadius: 6, background: [2, 5, 9, 12, 16, 19, 23, 26].includes(i) && t > at + 1.4 + i * 0.08 ? OR : "rgba(255,255,255,0.06)" }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 520, top: 480, ...card, padding: "22px 30px", display: "flex", alignItems: "center", gap: 16, transform: `scale(${pop(t, at + 2, 0.4)})` }}>
        <span style={{ fontSize: 44, color: "#ff3b5c" }}>♥</span><span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 48, color: FG }}>{likes.toLocaleString("tr-TR")}</span>
      </div>
      <div style={{ position: "absolute", left: 520, top: 620, ...card, padding: "18px 26px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: FG, transform: `scale(${pop(t, at + 2.6, 0.4)})` }}>▶ Reels · hareketli tasarım</div>
    </AbsoluteFill>
  );
};

/* 04 ads */
const VisAds: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const k = interpolate(t, [at + 0.5, at + 3.2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cpc = (8.4 - k * 4.9).toFixed(2).replace(".", ",");
  const conv = Math.round(k * 312);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, top: 140, width: 780, height: 520, ...card, padding: 36, opacity: pr(t, at, 0.5) }}>
        <div style={{ display: "flex", gap: 20 }}>
          {[["Dönüşüm", `${conv}`, OR], ["Tık başı maliyet", `₺${cpc}`, FG], ["ROAS", `${(1 + k * 3.6).toFixed(1).replace(".", ",")}x`, FG]].map(([l, v, c]) => (
            <div key={l} style={{ flex: 1, padding: "16px 20px", borderRadius: 18, background: "rgba(255,255,255,0.04)", border: `1px solid ${LINE}` }}>
              <div style={{ fontFamily: fonts.sans, fontSize: 20, color: MUTED }}>{l}</div>
              <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 48, color: c }}>{v}</div>
            </div>
          ))}
        </div>
        <svg width={708} height={300} style={{ marginTop: 26 }}>
          {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={708} y1={i * 90 + 20} y2={i * 90 + 20} stroke="rgba(255,255,255,0.06)" />)}
          <path d="M0 260 C 120 250, 200 230, 280 190 S 460 110, 708 30" stroke={OR} strokeWidth={6} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - k)} />
          <path d="M0 60 C 160 80, 300 130, 420 170 S 600 230, 708 250" stroke="rgba(255,255,255,0.35)" strokeWidth={4} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - k)} />
        </svg>
      </div>
      <div style={{ position: "absolute", left: 60, top: 700, display: "flex", gap: 18, opacity: pr(t, at + 1.5, 0.5) }}>
        {["Meta Reklamları", "Google Ads", "Aylık rapor"].map((x) => <div key={x} style={{ ...card, padding: "16px 26px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: FG }}>{x}</div>)}
      </div>
    </AbsoluteFill>
  );
};

/* vertical footage panel */
const Footage: React.FC<{ src: string; from: number; at: number; x: number; y: number; h: number; children?: React.ReactNode }> = ({ src, from, at, x, y, h, children }) => {
  const t = useT();
  const k = pr(t, at, 0.6);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: h * 0.5625, height: h, borderRadius: 30, overflow: "hidden", border: `2px solid ${LINE}`, boxShadow: "0 40px 90px -30px rgba(0,0,0,0.9)", opacity: k, transform: `translateY(${(1 - k) * 50}px)` }}>
      <Sequence from={s(at)} layout="none"><OffthreadVideo src={staticFile(src)} startFrom={s(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence>
      {children}
    </div>
  );
};
const VisPhoto: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const rec = Math.floor((t - at) * 2) % 2 === 0;
  return (
    <AbsoluteFill>
      <Footage src="sunum/villa.mp4" from={0} at={at} x={110} y={40} h={780}>
        {/* camera HUD */}
        <div style={{ position: "absolute", left: 18, top: 18, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "rgba(0,0,0,0.5)", fontFamily: fonts.sans, fontWeight: 600, fontSize: 20, color: "#fff" }}><span style={{ width: 12, height: 12, borderRadius: 6, background: rec ? "#e0262b" : "transparent" }} />REC 4K</div>
        {[[14, 60], [400, 60], [14, 740], [400, 740]].map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x, top: y, width: 26, height: 26, borderLeft: i % 2 ? "none" : "3px solid #fff", borderRight: i % 2 ? "3px solid #fff" : "none", borderTop: i < 2 ? "3px solid #fff" : "none", borderBottom: i >= 2 ? "3px solid #fff" : "none" }} />)}
      </Footage>
      <div style={{ position: "absolute", left: 580, top: 160, display: "flex", flexDirection: "column", gap: 18 }}>
        {["Ürün & mekân", "Video prodüksiyon", "Kurgu & animasyon"].map((x, i) => <div key={x} style={{ ...card, padding: "18px 26px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: FG, transform: `scale(${pop(t, at + 1 + i * 0.4, 0.4)})` }}>{x}</div>)}
      </div>
    </AbsoluteFill>
  );
};
const VisDrone: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const alt = Math.round(interpolate(t, [at, at + 4], [12, 86], clamp));
  return (
    <AbsoluteFill>
      <Footage src="sunum/drone.mp4" from={0} at={at} x={110} y={40} h={780}>
        <div style={{ position: "absolute", left: 18, right: 18, top: 18, display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 20, color: "#fff", textShadow: "0 1px 4px #000" }}><span>ALT {alt}m</span><span>4K · 30fps</span></div>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 80, height: 80, transform: "translate(-50%,-50%)", border: "2px solid rgba(255,255,255,0.7)", borderRadius: 40 }} />
      </Footage>
      <svg width={300} height={160} viewBox="0 0 300 160" style={{ position: "absolute", left: 540, top: 120 + Math.sin(t * 2) * 12, opacity: pr(t, at + 0.5, 0.5) }}>
        <rect x="110" y="62" width="80" height="36" rx="12" fill={FG} />
        {[[40, 40], [260, 40], [40, 120], [260, 120]].map(([x, y], i) => <g key={i}><line x1={150} y1={80} x2={x} y2={y} stroke={FG} strokeWidth={8} /><ellipse cx={x} cy={y} rx={34} ry={8} fill="rgba(234,108,45,0.8)" transform={`rotate(${t * 900 + i * 40} ${x} ${y})`} /></g>)}
        <circle cx="150" cy="100" r="9" fill={OR} />
      </svg>
      <div style={{ position: "absolute", left: 580, top: 360, display: "flex", flexDirection: "column", gap: 18 }}>
        {["Havadan proje çekimi", "Arsa & çevre tanıtımı", "4K görüntü"].map((x, i) => <div key={x} style={{ ...card, padding: "18px 26px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, color: FG, transform: `scale(${pop(t, at + 1 + i * 0.4, 0.4)})` }}>{x}</div>)}
      </div>
    </AbsoluteFill>
  );
};
const VisEstate: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Footage src="sunum/drone.mp4" from={24.5} at={at} x={60} y={40} h={780} />
      <Footage src="sunum/villa.mp4" from={9.4} at={at + 0.6} x={520} y={140} h={560} />
      <div style={{ position: "absolute", left: 330, top: 700, width: 470, ...card, padding: 26, transform: `scale(${pop(t, at + 1.6, 0.45)})` }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 20, letterSpacing: "0.14em", color: OR }}>SATILIK · VİLLA</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 40, color: FG, marginTop: 6 }}>4+1 · Havuzlu · Bahçeli</div>
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          {["Sanal tur", "Broşür", "Lansman"].map((x) => <span key={x} style={{ padding: "10px 18px", borderRadius: 999, border: `1.5px solid ${LINE}`, fontFamily: fonts.sans, fontSize: 22, color: FG }}>{x}</span>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- numbers ---------- */
const Numbers: React.FC = () => {
  const t = useT();
  const at = SENT[10];
  const items: [number, string, string][] = [[100, "+", "Web projesi"], [20, "+", "Marka kimliği"], [50, "+", "Tasarım projesi"], [1000, "+", "Sosyal medya tasarımı"]];
  const cue = [wordAt("yüzden", at), wordAt("yirmiden", at), wordAt("binden", at) - 0.3, wordAt("binden", at)];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", top: 230, fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, letterSpacing: "0.24em", color: OR, opacity: pr(t, at, 0.5) }}>BUGÜNE KADAR</div>
      <div style={{ display: "flex", gap: 60 }}>
        {items.map(([n, suf, lab], i) => {
          const k = interpolate(t, [cue[i], cue[i] + 1.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
          return (
            <div key={lab} style={{ width: 340, textAlign: "center", opacity: pr(t, cue[i] - 0.2, 0.4) }}>
              <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 150, color: FG, letterSpacing: "-0.04em", lineHeight: 1 }}>{Math.round(n * k).toLocaleString("tr-TR")}<span style={{ color: OR }}>{suf}</span></div>
              <div style={{ marginTop: 16, height: 3, background: OR, transform: `scaleX(${k})` }} />
              <div style={{ marginTop: 18, fontFamily: fonts.sans, fontSize: 32, color: MUTED }}>{lab}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- clients ---------- */
const Clients: React.FC = () => {
  const t = useT();
  const at = SENT[11];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: fonts.display, fontWeight: 700, fontSize: 72, color: FG, letterSpacing: "-0.03em" }}>
        {fadeWords("Birlikte çalıştığımız", t, at)}<span style={{ fontFamily: fonts.serif, fontWeight: 400, color: OR }}>{fadeWords("markalar", t, at + 0.4)}</span>
      </div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 250, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", rowGap: 34, columnGap: 30 }}>
        {Array.from({ length: 13 }).map((_, i) => {
          const k = pop(t, at + 0.5 + i * 0.12, 0.45);
          return (
            <div key={i} style={{ height: 150, ...card, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`, opacity: Math.min(1, k) }}>
              <Img src={staticFile(`sunum/logos/${i + 1}.png`)} style={{ maxWidth: 220, maxHeight: 110, objectFit: "contain" }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 300, right: 300, top: 860, ...card, padding: "26px 40px", opacity: pr(t, at + 2.6, 0.6), display: "flex", gap: 26, alignItems: "center" }}>
        <span style={{ fontFamily: fonts.serif, fontSize: 110, lineHeight: 0.6, color: OR }}>“</span>
        <div>
          <div style={{ fontFamily: fonts.sans, fontSize: 30, color: FG, lineHeight: 1.4 }}>Sosyal medya hesaplarımız çok daha profesyonel ve kurumsal bir görünüme kavuştu.</div>
          <div style={{ marginTop: 8, fontFamily: fonts.sans, fontWeight: 600, fontSize: 24, color: MUTED }}>RE/MAX Dream · Gayrimenkul</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- process ---------- */
const Process: React.FC = () => {
  const t = useT();
  const at = SENT[12];
  const steps: [string, string, number][] = [["01", "Dinle", wordAt("dinliyor", at)], ["02", "Planla", wordAt("planlıyor", at)], ["03", "Tasarla", wordAt("tasarlıyor", at)], ["04", "Yayınla", wordAt("yayına", at)]];
  const line = interpolate(t, [steps[0][2], steps[3][2] + 0.4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, letterSpacing: "0.24em", color: OR, opacity: pr(t, at, 0.5) }}>NASIL ÇALIŞIYORUZ</div>
      <div style={{ position: "absolute", left: 260, right: 260, top: 520, height: 4, background: "rgba(255,255,255,0.08)" }}><div style={{ height: 4, width: `${line * 100}%`, background: OR }} /></div>
      {steps.map(([n, l, a], i) => {
        const k = pop(t, a - 0.1, 0.45);
        const on = t >= a;
        return (
          <div key={l} style={{ position: "absolute", left: 260 + i * 466 - 110, top: 410, width: 220, textAlign: "center" }}>
            <div style={{ width: 220, height: 220, borderRadius: 110, ...card, borderColor: on ? OR : LINE, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.8 + k * 0.2})`, boxShadow: on ? "0 0 60px rgba(234,108,45,0.35)" : "none" }}>
              <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 64, color: on ? OR : MUTED }}>{n}</span>
            </div>
            <div style={{ marginTop: 26, fontFamily: fonts.display, fontWeight: 700, fontSize: 52, color: on ? FG : MUTED }}>{l}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- close ---------- */
const Close: React.FC = () => {
  const t = useT();
  const at = SENT[13];
  const contacts: [string, string][] = [["Web", "fngn.com.tr"], ["Instagram", "@fngndijital"], ["E-posta", "hello@fngn.com.tr"], ["WhatsApp", "+90 533 460 61 54"]];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ filter: "drop-shadow(0 0 50px rgba(234,108,45,0.35))", transform: `scale(${0.9 + pr(t, at - 0.3, 0.8) * 0.1})`, opacity: pr(t, at - 0.3, 0.6) }}><Logo width={760} /></div>
      <div style={{ marginTop: 60, fontFamily: fonts.display, fontWeight: 700, fontSize: 76, color: FG, letterSpacing: "-0.03em" }}>
        {fadeWords("Markanı birlikte", t, at + 0.2)}<span style={{ fontFamily: fonts.serif, fontWeight: 400, color: OR }}>{fadeWords("büyütelim.", t, at + 0.7)}</span>
      </div>
      <div style={{ marginTop: 70, display: "flex", gap: 28 }}>
        {contacts.map(([k, v], i) => (
          <div key={k} style={{ ...card, padding: "20px 30px", opacity: pr(t, at + 1.6 + i * 0.2, 0.5), transform: `translateY(${(1 - pr(t, at + 1.6 + i * 0.2, 0.5)) * 30}px)` }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 20, letterSpacing: "0.12em", color: OR }}>{k.toUpperCase()}</div>
            <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: FG, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const o = interpolate(t, [from, from + 0.35, to - 0.35, to], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const SERVICES: [string, string, string[], React.FC<{ at: number }>][] = [
  ["Marka & Kimlik", "Akılda kalan bir logo ve tutarlı bir kimlik.", ["Logo & logotype", "Marka kılavuzu", "Renk & tipografi sistemi"], VisBrand],
  ["Web & Yazılım", "Hızlı, mobil uyumlu siteler ve sana özel yazılımlar.", ["Kurumsal site & e-ticaret", "UI/UX tasarımı", "Özel yazılım & paneller"], VisWeb],
  ["Sosyal Medya", "Planlı yönetim, her ay düzenli içerik.", ["İçerik planı", "Reels & hareketli tasarım", "Aylık yönetim"], VisSocial],
  ["Reklam Yönetimi", "Meta ve Google reklamları, veriyle.", ["Hedef kitle & bütçe", "Kreatif üretimi", "Raporlama"], VisAds],
  ["Fotoğraf & Video", "Markanı en iyi hâliyle gösteren çekimler.", ["Profesyonel fotoğraf", "Video prodüksiyon", "Kurgu & animasyon"], VisPhoto],
  ["Drone Çekimi", "Projeni gökyüzünden anlatan görüntüler.", ["Havadan çekim", "Arsa & çevre tanıtımı", "4K görüntü"], VisDrone],
  ["Gayrimenkul Pazarlama", "Mülkü değil, orada yaşanacak hayatı pazarlıyoruz.", ["Proje markalaşması", "İlan & lansman kampanyası", "Satış materyalleri"], VisEstate],
];

export const SunumFNGN: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <Backdrop />
    <Scene from={0} to={SENT[0] - 0.1}><Intro /></Scene>
    <Scene from={SENT[0] - 0.3} to={SENT[3] - 0.2}><Problem /></Scene>
    {SERVICES.map(([title, lead, bullets, Vis], i) => {
      const at = SENT[3 + i];
      const to = SENT[4 + i] - 0.2;
      return <Scene key={title} from={at - 0.3} to={to}><Service i={i + 1} title={title} lead={lead} bullets={bullets} at={at}><Vis at={at} /></Service></Scene>;
    })}
    <Scene from={SENT[10] - 0.3} to={SENT[11] - 0.2}><Numbers /></Scene>
    <Scene from={SENT[11] - 0.3} to={SENT[12] - 0.2}><Clients /></Scene>
    <Scene from={SENT[12] - 0.3} to={SENT[13] - 0.6}><Process /></Scene>
    <Scene from={SENT[13] - 0.6} to={END + 1}><Close /></Scene>
    <Audio src={staticFile("sunum/music.mp3")} volume={(f) => interpolate(f / 30, [0, 1.5, SENT[0], END - 2, END], [0, 0.5, 0.22, 0.22, 0], clamp)} />
    <Audio src={staticFile("sunum/vo.mp3")} volume={1.15} />
  </AbsoluteFill>
);
