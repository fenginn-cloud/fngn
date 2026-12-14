// Reel 24 — "Sitendeki iletişim formunu sil." Long contact forms lose leads (friction); replace them with a
// configurator where the customer picks window type / opening / size and sees the price live, so the lead arrives
// qualified. Comment "DEMO" CTA. Light grid look; the FNGN sticker head sits in a circle that moves between
// scenes, mouth driven by VO loudness (MOUTH24). VO = vo24.mp3, music = music24.mp3.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { HANDLE, LOGO_NAVY, LOGO_ORANGE, Logo, fonts, s } from "../brand";
import { MOUTH24, S24, VO24_END, W24 } from "./words24";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const useT = () => useCurrentFrame() / 30;
const END = VO24_END + 2.2;
export const REEL24_FRAMES = s(END);
const at = (word: string, sent: number) => { const w = W24.find(([x, a]) => x.startsWith(word) && a >= S24[sent] - 0.01); return w ? w[1] : S24[sent]; };

const INK = LOGO_NAVY, OR = LOGO_ORANGE, LINE = "#e4e1db", GREEN = "#1f9d55", RED = "#e0262b", BLUE = "#1c5fd6", MUTED = "#8b8f9c";
const card: React.CSSProperties = { background: "#fff", borderRadius: 26, boxShadow: "0 30px 60px -30px rgba(20,24,40,0.45), 0 0 0 1px rgba(20,24,40,0.05)" };

/* ---------- background ---------- */
const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: "#f7f6f3" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(20,24,40,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(20,24,40,0.045) 2px, transparent 2px)", backgroundSize: "72px 72px" }} />
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 45%, transparent 40%, rgba(247,246,243,0.9) 100%)" }} />
  </AbsoluteFill>
);

/* ---------- caption: short chunks, current word highlighted ---------- */
const CHUNKS: number[][] = (() => {
  const out: number[][] = [];
  let cur: number[] = [];
  const starts = new Set(S24.map((st) => W24.findIndex(([, a]) => a >= st - 0.01)));
  W24.forEach(([w], i) => {
    if (starts.has(i) && cur.length) { out.push(cur); cur = []; }
    cur.push(i);
    const len = cur.map((j) => W24[j][0].length).reduce((x, y) => x + y + 1, 0);
    if (/[,.:!?]$/.test(w) || cur.length >= 4 || len > 24) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
const KEY = new Set(["sil.", "kaybettiriyor.", "bırakıyor.", "kaybediyorsun.", "sürtünme", "kaçınman", "kaldır,", "fiyatı", "anında", "biliyorsun.", "fazla", "talep.", "DEMO"]);
const Caption: React.FC<{ top: number }> = ({ top }) => {
  const t = useT();
  let ci = -1;
  for (let k = 0; k < CHUNKS.length; k++) if (t >= W24[CHUNKS[k][0]][1] - 0.08) ci = k;
  if (ci < 0 || t > VO24_END + 0.4) return null;
  const g = CHUNKS[ci];
  const k = pr(t, W24[g[0]][1] - 0.08, 0.2);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 66, lineHeight: 1.18, letterSpacing: "-0.02em", color: INK, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
      {g.map((i) => {
        const on = t >= W24[i][1] - 0.04;
        const key = KEY.has(W24[i][0]);
        return <span key={i} style={{ opacity: on ? 1 : 0.28, color: key && on ? OR : INK, background: key && on ? "rgba(234,108,45,0.13)" : "transparent", borderRadius: 10, padding: "0 6px" }}>{W24[i][0]} </span>;
      })}
    </div>
  );
};

/* ---------- presenter (moves between spots) ---------- */
type Spot = [number, number, number]; // cx, cy, diameter
const spots = (): [number, Spot][] => [
  [0, [250, 1560, 230]], [S24[1], [540, 620, 230]], [S24[2], [890, 1730, 190]], [S24[3], [200, 1650, 200]],
  [S24[4], [230, 1580, 200]], [S24[5], [540, 1480, 230]], [S24[6], [820, 1600, 200]], [S24[7], [180, 1600, 190]],
  [S24[9], [540, 1500, 230]], [S24[10], [850, 1580, 200]], [S24[11], [540, 1700, 210]], [S24[12], [540, 960, 420]],
  [S24[13], [540, 560, 250]],
];
const spotAt = (t: number): Spot => {
  const l = spots();
  let i = 0; for (let k = 0; k < l.length; k++) if (t >= l[k][0] - 0.25) i = k;
  if (i === 0) return l[0][1];
  const k = pr(t, l[i][0] - 0.25, 0.5);
  const a = l[i - 1][1], b = l[i][1];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};
const Presenter: React.FC = () => {
  const t = useT();
  let face = MOUTH24[Math.floor(t * 30)] ?? 0;
  if (face === 0 && t % 3.6 > 3.47) face = 3;
  const files = ["closed", "half", "open", "blink"];
  const [cx, cy, d] = spotAt(t);
  const bob = Math.sin(t * 2.2) * 5;
  const out = 1 - pr(t, VO24_END + 0.3, 0.4);
  const im = d * 0.967;
  return (
    <div style={{ position: "absolute", left: cx - d / 2, top: cy - d / 2 + bob, width: d, height: d, borderRadius: d / 2, overflow: "hidden", background: "#f4e7dc", border: `7px solid ${OR}`, boxShadow: "0 22px 40px -16px rgba(20,24,40,0.55), 0 0 0 10px rgba(234,108,45,0.16)", transform: `scale(${pop(t, 0, 0.5) * out})` }}>
      {files.map((f, i) => <Img key={f} src={staticFile(`avatar/${f}.png`)} style={{ position: "absolute", left: d * -0.017, top: d * 0.042, width: im, height: im, opacity: i === face ? 1 : 0 }} />)}
    </div>
  );
};

/* ---------- shared UI ---------- */
const Field: React.FC<{ label: string; value?: string; ph?: string; caret?: boolean; focus?: boolean; select?: boolean; tall?: boolean; style?: React.CSSProperties }> = ({ label, value, ph, caret, focus, select, tall, style }) => (
  <div style={{ flex: 1, ...style }}>
    <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 22, color: MUTED, marginBottom: 8 }}>{label}</div>
    <div style={{ height: tall ? 120 : 62, borderRadius: 12, border: `2px solid ${focus ? INK : LINE}`, padding: "0 18px", display: "flex", alignItems: tall ? "flex-start" : "center", paddingTop: tall ? 16 : 0, fontFamily: fonts.sans, fontSize: 25, color: value ? INK : "#b3b5bd" }}>
      <span>{value || ph}</span>{caret && <span style={{ width: 2, height: 30, background: INK, marginLeft: 2 }} />}
      {select && <span style={{ marginLeft: "auto", color: MUTED }}>⌄</span>}
    </div>
  </div>
);
const QuoteForm: React.FC<{ name?: string; phone?: string; caret?: 0 | 1 | 2; scale?: number; x?: number; y?: number; k?: number; rot?: number; shake?: number; extra?: boolean }> = ({ name, phone, caret = 0, scale = 1, x = 540, y = 960, k = 1, rot = 0, shake = 0, extra }) => (
  <div style={{ position: "absolute", left: x - 400, top: y - 330, width: 800, ...card, padding: 40, opacity: k, transform: `translateX(${shake}px) rotate(${rot}deg) scale(${scale * (0.94 + 0.06 * k)})` }}>
    <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: INK, marginBottom: 26 }}>Teklif isteyin</div>
    <div style={{ display: "flex", gap: 20 }}>
      <Field label="Ad Soyad" value={name} ph="Adınız" caret={caret === 1} focus={caret === 1} />
      <Field label="Telefon" value={phone} ph="05xx xxx xx xx" caret={caret === 2} focus={caret === 2} />
    </div>
    {extra && <div style={{ display: "flex", gap: 20, marginTop: 20 }}><Field label="E-posta" ph="ornek@mail.com" /><Field label="Posta kodu" ph="54000" /></div>}
    <Field label="Hizmet" ph="Hizmet seçin" select style={{ marginTop: 20 }} />
    {extra && <Field label="İşi anlatın" ph="Ölçüler, adet, kat, renk…" tall style={{ marginTop: 20 }} />}
    <div style={{ marginTop: 28, height: 72, borderRadius: 14, background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 28 }}>Talep gönder →</div>
  </div>
);
const Cursor: React.FC<{ x: number; y: number; press?: number }> = ({ x, y, press = 0 }) => (
  <svg width="54" height="54" viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - press * 0.15})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    <path d="M4 2 L4 20 L9 15.5 L12.5 22 L15.5 20.6 L12.2 14.3 L19 14 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const typed = (txt: string, t: number, a: number, cps = 12) => txt.slice(0, Math.max(0, Math.floor((t - a) * cps)));
const Notif: React.FC<{ title: string; sub: string; x?: number; y: number; k: number; w?: number }> = ({ title, sub, x = 540, y, k, w = 860 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, padding: "24px 28px", borderRadius: 30, background: "rgba(28,28,34,0.94)", display: "flex", gap: 22, alignItems: "center", opacity: k, transform: `translateY(${(1 - k) * -40}px) scale(${0.92 + 0.08 * k})`, boxShadow: "0 30px 50px -24px rgba(0,0,0,0.6)" }}>
    <div style={{ width: 76, height: 76, borderRadius: 18, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>✉️</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: "#fff" }}>{title}</div>
      <div style={{ fontFamily: fonts.sans, fontSize: 25, color: "#b9bbc4", marginTop: 4 }}>{sub}</div>
    </div>
    <div style={{ alignSelf: "flex-start", fontFamily: fonts.sans, fontSize: 22, color: "#8e909a" }}>şimdi</div>
  </div>
);
const WindowPic: React.FC<{ kind: number; w: number; h: number }> = ({ kind, w, h }) => (
  <svg width={w} height={h} viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <rect width="300" height="200" fill="#e8e4dc" />
    {Array.from({ length: 10 }).map((_, r) => <line key={r} x1="0" x2="300" y1={r * 22} y2={r * 22} stroke="rgba(0,0,0,0.05)" strokeWidth="2" />)}
    <rect x="70" y="35" width="160" height="130" fill="#fff" rx="3" />
    <rect x="80" y="45" width="140" height="110" fill="#2b3a4a" />
    <rect x="80" y="45" width="140" height="110" fill="url(#gl)" />
    <defs><linearGradient id="gl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#9fc2de" stopOpacity="0.55" /><stop offset="1" stopColor="#25344a" stopOpacity="0" /></linearGradient></defs>
    {kind === 0 && <rect x="148" y="45" width="5" height="110" fill="#fff" />}
    {kind === 1 && <><rect x="148" y="45" width="5" height="110" fill="#fff" /><rect x="135" y="95" width="4" height="16" rx="2" fill="#bbb" /><rect x="161" y="95" width="4" height="16" rx="2" fill="#bbb" /></>}
    {kind === 2 && <><rect x="80" y="80" width="140" height="5" fill="#fff" /><rect x="142" y="52" width="16" height="4" rx="2" fill="#bbb" /></>}
    <rect x="62" y="165" width="176" height="8" fill="#d6d1c7" />
  </svg>
);
const OPEN = ["Sürme", "Çift kanat", "Vasistas"];
const price = (t: number) => {
  const p = 9800 + 4200 * pr(t, at("açılış", 7) + 0.5, 0.6) + 3600 * pr(t, at("ölçüsünü", 7) + 0.3, 1.2) + 800 * pr(t, at("Seçtikçe", 8) + 0.2, 0.8);
  return "₺" + (Math.round(p / 100) * 100).toLocaleString("tr-TR");
};
const Configurator: React.FC<{ x: number; y: number; k: number; scale?: number }> = ({ x, y, k, scale = 1 }) => {
  const t = useT();
  const opt = t >= at("açılış", 7) + 0.4 ? 1 : 0;
  const sz = pr(t, at("ölçüsünü", 7) + 0.3, 1.2);
  const wv = Math.round(100 + 40 * sz), hv = Math.round(110 + 30 * sz);
  const flash = t >= at("Seçtikçe", 8) && t < at("görüyor.", 8) + 0.6 ? 0.5 + 0.5 * Math.sin(t * 12) : 0;
  return (
    <div style={{ position: "absolute", left: x - 270, top: y - 560, width: 540, height: 1120, borderRadius: 70, background: "#111", padding: 16, opacity: k, transform: `translateY(${(1 - k) * 120}px) scale(${scale})`, boxShadow: "0 50px 80px -40px rgba(0,0,0,0.7)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 56, background: "#fff", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: 16, width: 150, height: 40, marginLeft: -75, borderRadius: 20, background: "#111" }} />
        <div style={{ padding: "80px 34px 0" }}>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 38, color: INK }}>Pencereni tasarla</div>
          <div style={{ fontFamily: fonts.sans, fontSize: 21, color: MUTED, marginTop: 6 }}>Açılışı, ölçüyü seç. Fiyat anında güncellenir.</div>
          <div style={{ marginTop: 22, borderRadius: 20, overflow: "hidden" }}><WindowPic kind={opt} w={472} h={300} /></div>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 24, color: INK, marginTop: 24 }}>Açılış tipi</div>
          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            {OPEN.map((o, i) => (
              <div key={o} style={{ flex: 1, padding: "16px 0", borderRadius: 14, textAlign: "center", border: `3px solid ${i === opt ? BLUE : LINE}`, background: i === opt ? "rgba(28,95,214,0.07)" : "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 21, color: i === opt ? BLUE : INK }}>{o}</div>
            ))}
          </div>
          <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 24, color: INK, marginTop: 24 }}>Yaklaşık ölçü</div>
          {[["Genişlik", wv, sz], ["Yükseklik", hv, sz * 0.8]].map(([l, v, f]) => (
            <div key={l as string} style={{ marginTop: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: fonts.sans, fontSize: 21, color: MUTED }}><span>{l}</span><span style={{ color: INK, fontWeight: 700 }}>{v} cm</span></div>
              <div style={{ height: 8, borderRadius: 4, background: LINE, marginTop: 10, position: "relative" }}>
                <div style={{ width: `${30 + (f as number) * 45}%`, height: 8, borderRadius: 4, background: BLUE }} />
                <div style={{ position: "absolute", left: `calc(${30 + (f as number) * 45}% - 14px)`, top: -10, width: 28, height: 28, borderRadius: 14, background: "#fff", border: `3px solid ${BLUE}` }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "22px 34px 34px", borderTop: `2px solid ${LINE}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: fonts.sans, fontSize: 19, color: MUTED }}>Tahmini fiyat (KDV dahil)</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, background: `rgba(234,108,45,${0.22 * flash})`, borderRadius: 10, padding: "0 6px", marginLeft: -6 }}>{price(t)}</div>
          </div>
          <div style={{ padding: "18px 28px", borderRadius: 14, background: BLUE, color: "#fff", fontFamily: fonts.sans, fontWeight: 700, fontSize: 24 }}>Gönder →</div>
        </div>
      </div>
    </div>
  );
};

/* ---------- 0. delete the contact form ---------- */
const SceneDelete: React.FC = () => {
  const t = useT();
  const del = at("sil.", 0);
  const press = t > del - 0.1 && t < del + 0.15 ? 1 : 0;
  const gone = pr(t, del + 0.15, 0.4);
  const cx = interpolate(t, [0.6, del - 0.15], [900, 560], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cy = interpolate(t, [0.6, del - 0.15], [1480, 1240], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, right: 70, top: 520, height: 620, ...card, overflow: "hidden", transform: `scale(${pop(t, 0.1, 0.5)})` }}>
        <div style={{ height: 52, background: "#f1efeb", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}<span style={{ marginLeft: 14, fontFamily: "monospace", fontSize: 24, color: "#888" }}>firmaniz.com/iletisim</span></div>
        <div style={{ display: "flex", height: 568 }}>
          <div style={{ width: 400, background: `linear-gradient(150deg, ${BLUE}, #123f8f)`, padding: 36 }}>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: "#fff" }}>Bize ulaşın</div>
            <div style={{ fontFamily: fonts.sans, fontSize: 24, color: "rgba(255,255,255,0.8)", marginTop: 14, lineHeight: 1.35 }}>Formu doldurun, en kısa sürede size dönüş yapalım.</div>
          </div>
          <div style={{ flex: 1, padding: 30, opacity: 1 - gone, transform: `scale(${1 - gone * 0.2})`, filter: `blur(${gone * 6}px)` }}>
            {["Ad Soyad", "E-posta", "Telefon", "Hizmet", "Mesajınız"].map((l, i) => (
              <div key={l} style={{ marginTop: i ? 14 : 0 }}><div style={{ fontFamily: fonts.sans, fontSize: 18, color: MUTED }}>{l}</div><div style={{ height: i === 4 ? 90 : 46, borderRadius: 10, border: `2px solid ${LINE}`, marginTop: 6 }} /></div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 400, top: 1190, padding: "20px 40px", borderRadius: 18, background: "#fff", border: `3px solid ${press || gone > 0 ? RED : LINE}`, color: press || gone > 0 ? RED : INK, fontFamily: fonts.sans, fontWeight: 700, fontSize: 36, display: "flex", gap: 14, alignItems: "center", boxShadow: "0 18px 30px -18px rgba(0,0,0,0.4)", transform: `scale(${pop(t, 0.8, 0.4) * (1 - press * 0.07)})` }}>⌫ Formu sil</div>
      <Cursor x={cx} y={cy} press={press} />
    </AbsoluteFill>
  );
};

/* ---------- 1–2. yours probably looks like this: so many fields ---------- */
const SceneFields: React.FC = () => {
  const t = useT();
  const chips: [string, string][] = [["Ad", "ad,"], ["E-posta", "e-posta,"], ["Telefon", "telefon,"], ["Hizmet", "hizmet,"], ["İşin detayı", "işin"], ["Posta kodu", "detayı."]];
  const pos: [number, number][] = [[230, 960], [520, 900], [820, 960], [300, 1090], [640, 1060], [880, 1100]];
  const many = t >= S24[2];
  return (
    <AbsoluteFill>
      <QuoteForm y={many ? 1370 : 1120} scale={many ? 0.78 : 1} k={pop(t, S24[1], 0.45)} extra={false} />
      {many && chips.map(([l, w], i) => {
        const k = pop(t, at(w, 2), 0.35);
        return <div key={l} style={{ position: "absolute", left: pos[i][0], top: pos[i][1], transform: `translate(-50%,-50%) scale(${k}) rotate(${(i % 2 ? 1 : -1) * 3}deg)`, padding: "16px 30px", borderRadius: 999, background: "#fff", border: `2px solid ${LINE}`, fontFamily: fonts.sans, fontWeight: 700, fontSize: 34, color: INK, boxShadow: "0 14px 26px -16px rgba(0,0,0,0.35)" }}>{l}</div>;
      })}
    </AbsoluteFill>
  );
};

/* ---------- 3. starts filling, gives up ---------- */
const SceneGiveUp: React.FC = () => {
  const t = useT();
  const a = S24[3];
  const name = typed("Ayşe Yılmaz", t, at("insanlar", 3), 14);
  const phone = typed("0532 4", t, at("başlıyor,", 3) + 0.2, 8);
  const left = at("bırakıyor.", 3);
  const k = pr(t, left, 0.35);
  return (
    <AbsoluteFill>
      <QuoteForm y={1000} k={pop(t, a, 0.4)} name={name} phone={phone} caret={phone ? 2 : 1} extra />
      <div style={{ position: "absolute", left: 640, top: 1290, width: 330, ...card, padding: "24px 26px", textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.9 + 0.1 * k})` }}>
        <div style={{ width: 84, height: 84, borderRadius: 42, margin: "0 auto", background: "#ffd8c4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, position: "relative" }}>👩<span style={{ position: "absolute", right: -4, bottom: -4, width: 34, height: 34, borderRadius: 17, background: RED, color: "#fff", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</span></div>
        <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 30, color: INK, marginTop: 12 }}>Ayşe ayrıldı</div>
        <div style={{ fontFamily: fonts.sans, fontSize: 23, color: RED, marginTop: 4 }}>Talep kaybedildi</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. the traditional way ---------- */
const SceneLost: React.FC = () => {
  const t = useT();
  const a = S24[4];
  const steps: [string, number][] = [["Müşteri sitene giriyor", a + 0.1], ["Formu doldurmaya başlıyor", at("formu", 4)], ["Ortasında takılıyor", at("bitirmiyor.", 4)], ["Vazgeçip çıkıyor", at("Müşteriyi", 4)]];
  const lost = pr(t, at("kaybediyorsun.", 4), 0.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 110, right: 110, top: 620, ...card, padding: "40px 44px", background: "linear-gradient(180deg,#fff 40%,#fff1ec)", transform: `scale(${pop(t, a, 0.45)})` }}>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: RED, marginBottom: 18 }}>Klasik form</div>
        {steps.map(([s0, b], i) => {
          const k = pr(t, b, 0.3);
          return (
            <div key={s0} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18, opacity: k, transform: `translateX(${(1 - k) * -30}px)` }}>
              <span style={{ width: 44, height: 44, borderRadius: 22, background: i < 2 ? "#eceae6" : "rgba(224,38,43,0.12)", color: i < 2 ? MUTED : RED, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 24 }}>{i < 2 ? i + 1 : "✕"}</span>
              <span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 38, color: INK }}>{s0}</span>
            </div>
          );
        })}
        <div style={{ marginTop: 34, padding: "18px 0", borderRadius: 16, background: RED, color: "#fff", textAlign: "center", fontFamily: fonts.sans, fontWeight: 800, fontSize: 36, opacity: lost, transform: `scale(${0.9 + 0.1 * lost})` }}>Müşteri kayıp</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 5. friction ---------- */
const SceneFriction: React.FC = () => {
  const t = useT();
  const a = S24[5];
  const shake = Math.sin(t * 40) * 6 * pr(t, at("sürtünme", 5), 0.2);
  const labels = ["Ad Soyad", "E-posta", "Telefon", "Posta kodu", "Hizmet", "İşi anlatın", "Bütçe", "Adres"];
  return (
    <AbsoluteFill>
      {labels.map((l, i) => {
        const k = pop(t, a + i * 0.12, 0.35);
        const col = i % 2, row = Math.floor(i / 2);
        return (
          <div key={l} style={{ position: "absolute", left: 120 + col * 440, top: 640 + row * 130, width: 400, height: 96, ...card, borderRadius: 16, padding: "0 24px", display: "flex", alignItems: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: MUTED, transform: `translateX(${shake * (i % 2 ? 1 : -1)}px) scale(${k}) rotate(${(i % 3 - 1) * 1.5}deg)` }}>{l}</div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "18px 44px", borderRadius: 20, background: INK, color: "#fff", fontFamily: fonts.display, fontWeight: 800, fontSize: 64, letterSpacing: "0.02em", transform: `scale(${pop(t, at("sürtünme", 5), 0.4)}) rotate(-3deg)` }}>SÜRTÜNME</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6–8. kill the form → configurator ---------- */
const SceneSwap: React.FC = () => {
  const t = useT();
  const kill = at("kaldır,", 6);
  const fly = pr(t, kill, 0.5);
  const phoneIn = at("yerine", 6);
  return (
    <AbsoluteFill>
      {t < kill + 0.6 && <QuoteForm y={1000} k={pop(t, S24[6], 0.35) * (1 - fly)} rot={fly * -18} scale={1 - fly * 0.3} extra />}
      {t >= kill && t < kill + 0.7 && <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 200, color: RED, opacity: 1 - pr(t, kill + 0.35, 0.3), transform: `scale(${pop(t, kill, 0.3)})` }}>✕</div>}
      <Configurator x={540} y={1110} k={pr(t, phoneIn, 0.5)} scale={0.86} />
    </AbsoluteFill>
  );
};

/* ---------- 9. lead arrives qualified ---------- */
const SceneLead: React.FC = () => {
  const t = useT();
  const a = S24[9];
  const k = pop(t, a + 0.1, 0.45);
  const rows: [string, string][] = [["Ürün", "PVC pencere · Çift kanat"], ["Ölçü", "140 × 134 cm"], ["Tahmini fiyat", "₺18.400"], ["Konum", "Serdivan, Sakarya"], ["Telefon", "0532 *** ** 41"]];
  return (
    <AbsoluteFill>
      <Notif title="🔥 Sıcak talep · Çift kanat PVC" sub="Serdivan · Tahmini ₺18.400" y={600} k={k} />
      <div style={{ position: "absolute", left: 110, right: 110, top: 820, ...card, padding: "30px 40px", opacity: pr(t, at("zaten", 9) - 0.2, 0.35), transform: `translateY(${(1 - pr(t, at("zaten", 9) - 0.2, 0.35)) * 30}px)` }}>
        {rows.map(([l, v], i) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "18px 0", borderTop: i ? `2px solid ${LINE}` : "none", fontFamily: fonts.sans, fontSize: 32 }}>
            <span style={{ color: MUTED }}>{l}</span><span style={{ color: INK, fontWeight: 700 }}>{v}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 10. call back with something concrete ---------- */
const SceneCall: React.FC = () => {
  const t = useT();
  const a = S24[10];
  const k = pop(t, a + 0.05, 0.4);
  const k2 = pop(t, at("ölçüye", 10), 0.4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 110, right: 110, top: 640, ...card, padding: "34px 40px", transform: `scale(${k})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 90, height: 90, borderRadius: 45, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, boxShadow: `0 0 0 ${(Math.sin(t * 6) * 0.5 + 0.5) * 14}px rgba(31,157,85,0.25)` }}>📞</div>
          <div><div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 38, color: INK }}>Ayşe Hanım'ı ara</div><div style={{ fontFamily: fonts.sans, fontSize: 26, color: MUTED, marginTop: 4 }}>Talep detayları elinde</div></div>
        </div>
        <div style={{ marginTop: 26, padding: "22px 26px", borderRadius: 18, background: "#f4f3f0", fontFamily: fonts.sans, fontSize: 30, color: INK, lineHeight: 1.4, opacity: pr(t, at("konuşacak", 10), 0.35) }}>
          “Çift kanat, 140×134 seçmişsiniz. Isıcamlı mı olsun, renk tercihiniz var mı?”
        </div>
      </div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 1170, ...card, padding: "26px 32px", display: "flex", gap: 20, alignItems: "center", transform: `scale(${k2})` }}>
        <span style={{ fontSize: 46 }}>📏</span>
        <div><div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, color: INK }}>Ölçü randevusu</div><div style={{ fontFamily: fonts.sans, fontSize: 25, color: MUTED }}>Perşembe 14:00 · Serdivan</div></div>
        <span style={{ marginLeft: "auto", color: GREEN, fontSize: 40, fontWeight: 800 }}>✓</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 11. more enquiries from the same traffic ---------- */
const SceneMore: React.FC = () => {
  const t = useT();
  const a = S24[11];
  const after = t >= at("Aynı", 11);
  const list: [string, string][] = [["🔥 Sıcak talep · Sürme PVC", "Adapazarı · ₺12.900"], ["🔥 Sıcak talep · Vasistas", "Erenler · ₺7.600"], ["🔥 Sıcak talep · Cam balkon", "Serdivan · ₺42.000"], ["🔥 Sıcak talep · Çift kanat", "Sapanca · ₺16.300"]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 580, display: "flex", justifyContent: "center", transform: `scale(${pop(t, a, 0.35)})` }}>
        <div style={{ display: "flex", padding: 8, borderRadius: 999, background: "#ebe9e4" }}>
          {["Önce", "Sonra"].map((x, i) => <div key={x} style={{ padding: "14px 44px", borderRadius: 999, background: (i === 1) === after ? "#fff" : "transparent", fontFamily: fonts.sans, fontWeight: 700, fontSize: 32, color: (i === 1) === after ? INK : MUTED, boxShadow: (i === 1) === after ? "0 6px 14px -8px rgba(0,0,0,0.3)" : "none" }}>{x}</div>)}
        </div>
      </div>
      {!after && <Notif title="Yeni form mesajı" sub="Ad: A. · Mesaj: (boş)" y={900} k={pr(t, a + 0.2, 0.3)} />}
      {after && list.map(([ti, su], i) => <Notif key={ti} title={ti} sub={su} y={760 + i * 175} k={pop(t, at("Aynı", 11) + 0.1 + i * 0.28, 0.35)} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1490, textAlign: "center", fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: MUTED, opacity: pr(t, at("ziyaretçiyle", 11), 0.3) }}>Aynı ziyaretçi sayısı</div>
    </AbsoluteFill>
  );
};

/* ---------- 12. very simple ---------- */
const SceneSimple: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", justifyContent: "center" }}>
        <span style={{ padding: "16px 40px", borderRadius: 999, background: GREEN, color: "#fff", fontFamily: fonts.sans, fontWeight: 800, fontSize: 44, transform: `scale(${pop(t, at("basit,", 12), 0.35)})` }}>✓ Form yok, sürtünme yok</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 13. comment DEMO ---------- */
const SceneCTA: React.FC = () => {
  const t = useT();
  const a = S24[13];
  const names = ["pvc_pencere_sakarya", "cambalkon.erenler", "kapi.dunyasi54", "pencere_ustasi"];
  const tags = ["Pencere", "Kapı", "Cam balkon"];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 14 }}>
        {tags.map((x, i) => <span key={x} style={{ padding: "12px 28px", borderRadius: 999, background: "#fff", border: `2px solid ${LINE}`, fontFamily: fonts.sans, fontWeight: 700, fontSize: 30, color: INK, transform: `scale(${pop(t, at(["Pencere,", "kapı", "cam"][i], 13), 0.3)})` }}>{x}</span>)}
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 870, ...card, background: "#16161a", padding: 32, transform: `scale(${pop(t, at("yorumlara", 13) - 0.2, 0.4)})` }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 26, color: "#fff", textAlign: "center", paddingBottom: 12, borderBottom: "1px solid #333" }}>Yorumlar</div>
        {names.map((n, i) => {
          const k = pr(t, at("DEMO", 13) + i * 0.25, 0.3);
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16, opacity: k }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, background: ["#ffd8c4", "#c9e6ff", "#d3f2dd", "#fde7a8"][i] }} />
              <div><div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: 20, color: "#bbb" }}>{n}</div><div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 30, color: "#fff" }}>DEMO</div></div>
              <span style={{ marginLeft: "auto", fontSize: 26, color: RED }}>♥</span>
            </div>
          );
        })}
        <div style={{ marginTop: 22, padding: "16px 20px", borderRadius: 18, background: OR, color: "#fff", fontFamily: fonts.sans, fontWeight: 600, fontSize: 26, lineHeight: 1.35, transform: `scale(${pop(t, at("DM'den", 13), 0.35)})`, transformOrigin: "0 0" }}>
          📩 Fiyat hesaplayıcı demon burada 👇
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ opacity: interpolate(t, [from, from + 0.15], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

export const Reel24Form: React.FC = () => {
  const t = useT();
  const B = (i: number) => S24[i] - 0.1;
  const endA = VO24_END + 0.3;
  const capTop = t >= B(1) && t < B(2) ? 260 : 300;
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{ opacity: 1 - pr(t, endA, 0.4) }}>
        <Scene from={0} to={B(1)}><SceneDelete /></Scene>
        <Scene from={B(1)} to={B(3)}><SceneFields /></Scene>
        <Scene from={B(3)} to={B(4)}><SceneGiveUp /></Scene>
        <Scene from={B(4)} to={B(5)}><SceneLost /></Scene>
        <Scene from={B(5)} to={B(6)}><SceneFriction /></Scene>
        <Scene from={B(6)} to={B(9)}><SceneSwap /></Scene>
        <Scene from={B(9)} to={B(10)}><SceneLead /></Scene>
        <Scene from={B(10)} to={B(11)}><SceneCall /></Scene>
        <Scene from={B(11)} to={B(12)}><SceneMore /></Scene>
        <Scene from={B(12)} to={B(13)}><SceneSimple /></Scene>
        <Scene from={B(13)} to={END}><SceneCTA /></Scene>
        <Caption top={capTop} />
      </AbsoluteFill>
      <Presenter />
      {t > endA + 0.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, opacity: pr(t, endA + 0.4, 0.5) }}><Logo width={460} color={LOGO_NAVY} /><span style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, color: INK }}>{HANDLE}</span></div>}
      <Audio src={staticFile("music24.mp3")} volume={(f) => interpolate(f / 30, [0, 0.4, END - 1, END], [0, 0.15, 0.15, 0], clamp)} />
      <Audio src={staticFile("vo24.mp3")} volume={1.2} />
    </AbsoluteFill>
  );
};
