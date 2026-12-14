"use client";

import { useId, useMemo, useState } from "react";
import { site } from "@/data/site";

/* ------------------------------------------------------------------ */
/* Demo data: sample prices only (TL, VAT incl.), not a real price list */
/* ------------------------------------------------------------------ */

type ProductId = "pencere" | "balkon" | "kapi";
type Opening = { id: string; label: string; hint: string; factor: number };
type Product = {
  id: ProductId;
  label: string;
  hint: string;
  perM2: number;
  w: [number, number, number]; // min, max, default (cm)
  h: [number, number, number];
  openings: Opening[];
};

const PRODUCTS: Product[] = [
  {
    id: "pencere",
    label: "PVC pencere",
    hint: "Ev, ofis, dükkân",
    perM2: 7200,
    w: [50, 250, 140],
    h: [50, 220, 130],
    openings: [
      { id: "sabit", label: "Sabit", hint: "Açılmaz", factor: 0.8 },
      { id: "vasistas", label: "Vasistas", hint: "Üstten açılır", factor: 1 },
      { id: "cift", label: "Çift açılım", hint: "Yandan + üstten", factor: 1.15 },
      { id: "surme", label: "Sürme", hint: "Yana kayar", factor: 1.25 },
    ],
  },
  {
    id: "balkon",
    label: "Cam balkon",
    hint: "Balkon kapatma",
    perM2: 5400,
    w: [150, 600, 320],
    h: [120, 260, 200],
    openings: [
      { id: "katlanir", label: "Katlanır", hint: "Tek camlı", factor: 1 },
      { id: "surme", label: "Sürme", hint: "Raylı sistem", factor: 1.1 },
      { id: "isicam", label: "Isıcamlı katlanır", hint: "Kışın da sıcak", factor: 1.45 },
    ],
  },
  {
    id: "kapi",
    label: "PVC kapı",
    hint: "Balkon / bahçe kapısı",
    perM2: 8600,
    w: [70, 200, 90],
    h: [190, 250, 215],
    openings: [
      { id: "tek", label: "Tek kanat", hint: "Standart", factor: 1 },
      { id: "ciftk", label: "Çift kanat", hint: "Geniş geçiş", factor: 1.2 },
      { id: "surmek", label: "Sürme kapı", hint: "Yer kaplamaz", factor: 1.35 },
    ],
  },
];

const GLASS = [
  { id: "isicam", label: "Isıcam", hint: "Çift cam", factor: 1 },
  { id: "konfor", label: "Konfor cam", hint: "Isı yalıtımlı (Low-E)", factor: 1.12 },
  { id: "uclu", label: "Üçlü cam", hint: "En iyi yalıtım", factor: 1.25 },
];
const COLORS = [
  { id: "beyaz", label: "Beyaz", swatch: "#ffffff", frame: "#f4f4f2", factor: 1 },
  { id: "antrasit", label: "Antrasit", swatch: "#3b3f45", frame: "#3b3f45", factor: 1.18 },
  { id: "ahsap", label: "Ahşap desen", swatch: "#8a5a35", frame: "#8a5a35", factor: 1.22 },
];
const DISTRICTS = ["Adapazarı", "Serdivan", "Erenler", "Arifiye", "Sapanca", "Akyazı", "Hendek", "Karasu", "Diğer"];

const fmt = (n: number) => "₺" + (Math.round(n / 100) * 100).toLocaleString("tr-TR");

/* ------------------------------------------------------------------ */

export function Configurator() {
  const [pid, setPid] = useState<ProductId>("pencere");
  const product = PRODUCTS.find((p) => p.id === pid)!;
  const [opening, setOpening] = useState(product.openings[2]?.id ?? product.openings[0].id);
  const [w, setW] = useState(product.w[2]);
  const [h, setH] = useState(product.h[2]);
  const [qty, setQty] = useState(1);
  const [glass, setGlass] = useState("isicam");
  const [color, setColor] = useState("beyaz");
  const [screen, setScreen] = useState(false);
  const [removal, setRemoval] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Serdivan");
  const [contact, setContact] = useState<"ara" | "wa">("ara");
  const [sent, setSent] = useState(false);
  const [touched, setTouched] = useState(false);
  const submit = () => {
    setSent(true);
    window.scrollTo({ top: 0 });
  };

  const pickProduct = (p: Product) => {
    setPid(p.id);
    setOpening(p.openings[0].id);
    setW(p.w[2]);
    setH(p.h[2]);
  };

  const op = product.openings.find((o) => o.id === opening) ?? product.openings[0];
  const gl = GLASS.find((g) => g.id === glass)!;
  const col = COLORS.find((c) => c.id === color)!;

  const price = useMemo(() => {
    const area = Math.max(1, (w * h) / 10000);
    let unit = area * product.perM2 * op.factor * gl.factor * col.factor;
    if (screen) unit += 650 + area * 250;
    if (removal) unit += 450;
    unit += 900; // montaj
    const total = unit * qty;
    return { area, total, low: total * 0.92, high: total * 1.08 };
  }, [w, h, product, op, gl, col, screen, removal, qty]);

  const phoneOk = phone.replace(/\D/g, "").length >= 10;
  const canSend = name.trim().length >= 2 && phoneOk;

  const summary = `${product.label} · ${op.label}`;
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Merhaba, pencere fiyat hesaplayıcı demonuzu denedim. Benzerini kendi siteme istiyorum.",
  )}`;

  return (
    <div className="demo-root min-h-screen bg-[#f6f5f2] text-[#1b1e2b] [font-family:var(--font-sans)]">
      {/* hide the site's floating chat / WhatsApp buttons on this page, they cover the price bar */}
      <style>{`.demo-root ~ .fixed.bottom-5{display:none!important}`}</style>

      <div className="bg-[#1b1e2b] px-4 py-2 text-center text-[13px] text-white/80">
        Bu bir <b className="text-white">FNGN Dijital</b> demosudur · Fiyatlar örnektir, bilgilerin hiçbir yere gönderilmez
      </div>

      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 pb-2 pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1c5fd6] text-xl text-white">▦</div>
          <div>
            <div className="text-[17px] font-bold leading-tight">Örnek Pencere Sistemleri</div>
            <div className="text-[13px] text-[#6d7180]">Sakarya · PVC pencere, kapı, cam balkon</div>
          </div>
        </div>
        <span className="rounded-full bg-[#ea6c2d]/10 px-3 py-1 text-[12px] font-bold text-[#ea6c2d]">DEMO</span>
      </header>

      {sent ? (
        <Sent
          summary={summary}
          w={w}
          h={h}
          qty={qty}
          glass={gl.label}
          color={col.label}
          screen={screen}
          removal={removal}
          price={price}
          name={name}
          phone={phone}
          district={district}
          contact={contact}
          waHref={waHref}
          onReset={() => setSent(false)}
        />
      ) : (
        <main className="mx-auto grid max-w-5xl gap-6 px-4 pb-40 pt-4 lg:grid-cols-[1fr_400px] lg:pb-16">
          <div>
            <h1 className="text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px]">
              Pencereni tasarla, <span className="text-[#1c5fd6]">fiyatını anında gör</span>
            </h1>
            <p className="mt-2 text-[15px] text-[#6d7180]">Seçtikçe fiyat güncellenir. Kesin fiyat ücretsiz ölçüden sonra verilir.</p>

            {/* preview (mobile) */}
            <div className="mt-5 lg:hidden">
              <Preview product={pid} opening={op.id} w={w} h={h} frame={col.frame} />
            </div>

            <Step n={1} title="Ne yaptırmak istiyorsun?">
              <div className="grid grid-cols-3 gap-2">
                {PRODUCTS.map((p) => (
                  <Choice key={p.id} active={p.id === pid} onClick={() => pickProduct(p)} label={p.label} hint={p.hint} />
                ))}
              </div>
            </Step>

            <Step n={2} title="Açılış tipi">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {product.openings.map((o) => (
                  <Choice key={o.id} active={o.id === op.id} onClick={() => setOpening(o.id)} label={o.label} hint={o.hint} />
                ))}
              </div>
            </Step>

            <Step n={3} title="Yaklaşık ölçü">
              <Slider label="Genişlik" value={w} min={product.w[0]} max={product.w[1]} onChange={setW} />
              <Slider label="Yükseklik" value={h} min={product.h[0]} max={product.h[1]} onChange={setH} />
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[15px] font-semibold">Adet</span>
                <div className="flex items-center gap-3">
                  <button type="button" aria-label="Azalt" onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 rounded-xl border-2 border-[#e4e1db] bg-white text-xl font-bold">−</button>
                  <span className="w-6 text-center text-[18px] font-bold">{qty}</span>
                  <button type="button" aria-label="Arttır" onClick={() => setQty(Math.min(20, qty + 1))} className="h-10 w-10 rounded-xl border-2 border-[#e4e1db] bg-white text-xl font-bold">+</button>
                </div>
              </div>
              <p className="mt-2 text-[13px] text-[#8b8f9c]">Ölçüyü tam bilmiyorsan tahmini gir, ölçüye geldiğimizde netleşir.</p>
            </Step>

            <Step n={4} title="Cam ve renk">
              <div className="grid grid-cols-3 gap-2">
                {GLASS.map((g) => (
                  <Choice key={g.id} active={g.id === glass} onClick={() => setGlass(g.id)} label={g.label} hint={g.hint} />
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColor(c.id)}
                    className={`flex items-center gap-2 rounded-2xl border-2 bg-white px-3 py-3 text-left text-[14px] font-semibold transition ${c.id === color ? "border-[#1c5fd6] bg-[#1c5fd6]/5 text-[#1c5fd6]" : "border-[#e4e1db]"}`}
                  >
                    <span className="h-6 w-6 shrink-0 rounded-full border border-black/10" style={{ background: c.swatch }} />
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                <Toggle on={screen} onClick={() => setScreen(!screen)} label="Sineklik ekle" />
                <Toggle on={removal} onClick={() => setRemoval(!removal)} label="Eski doğramayı söküp götürün" />
              </div>
            </Step>

            <Step n={5} title="Sana nasıl ulaşalım?">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Adın" value={name} onChange={setName} placeholder="Ad Soyad" error={touched && name.trim().length < 2} />
                <Input label="Telefon" value={phone} onChange={setPhone} placeholder="05xx xxx xx xx" inputMode="tel" error={touched && !phoneOk} />
              </div>
              <label className="mt-3 block">
                <span className="mb-1 block text-[13px] font-semibold text-[#6d7180]">İlçe</span>
                <select value={district} onChange={(e) => setDistrict(e.target.value)} className="h-12 w-full rounded-xl border-2 border-[#e4e1db] bg-white px-3 text-[15px] outline-none focus:border-[#1b1e2b]">
                  {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
                </select>
              </label>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Choice active={contact === "ara"} onClick={() => setContact("ara")} label="📞 Beni arayın" />
                <Choice active={contact === "wa"} onClick={() => setContact("wa")} label="💬 WhatsApp'tan yazın" />
              </div>
            </Step>
          </div>

          {/* desktop summary */}
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-4">
              <Preview product={pid} opening={op.id} w={w} h={h} frame={col.frame} />
              <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(20,24,40,0.35)]">
                <div className="text-[13px] text-[#8b8f9c]">Tahmini fiyat (montaj ve KDV dahil)</div>
                <div className="mt-1 text-[34px] font-extrabold tracking-tight">{fmt(price.low)} – {fmt(price.high)}</div>
                <div className="mt-1 text-[13px] text-[#8b8f9c]">{summary} · {w}×{h} cm · {qty} adet</div>
                <SendButton canSend={canSend} onClick={() => (canSend ? submit() : setTouched(true))} />
              </div>
            </div>
          </aside>
        </main>
      )}

      {/* mobile sticky price bar */}
      {!sent && (
        <div className="fixed inset-x-0 bottom-0 z-[65] border-t border-[#e4e1db] bg-white/95 px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-5xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-[12px] text-[#8b8f9c]">Tahmini fiyat · montaj dahil</div>
              <div className="truncate text-[22px] font-extrabold tracking-tight">{fmt(price.low)} – {fmt(price.high)}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (canSend) submit();
                else {
                  setTouched(true);
                  document.getElementById("adim-5")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }
              }}
              className="h-12 shrink-0 rounded-xl bg-[#1c5fd6] px-5 text-[15px] font-bold text-white"
            >
              Teklif iste →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={`adim-${n}`} className="mt-6 rounded-3xl bg-white p-5 shadow-[0_20px_40px_-30px_rgba(20,24,40,0.35)] sm:p-6">
      <h2 className="mb-4 flex items-center gap-3 text-[18px] font-bold">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b1e2b] text-[13px] text-white">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Choice({ active, onClick, label, hint }: { active: boolean; onClick: () => void; label: string; hint?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border-2 px-3 py-3 text-left transition ${active ? "border-[#1c5fd6] bg-[#1c5fd6]/5" : "border-[#e4e1db] bg-white hover:border-[#c9c5bd]"}`}
    >
      <div className={`text-[15px] font-bold ${active ? "text-[#1c5fd6]" : ""}`}>{label}</div>
      {hint && <div className="mt-0.5 text-[12px] text-[#8b8f9c]">{hint}</div>}
    </button>
  );
}

function Slider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="mt-3 block">
      <div className="flex justify-between text-[15px]">
        <span className="font-semibold">{label}</span>
        <span className="font-bold tabular-nums">{value} cm</span>
      </div>
      <input type="range" min={min} max={max} step={5} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[#1c5fd6]" />
    </label>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className="flex w-full items-center justify-between rounded-2xl border-2 border-[#e4e1db] bg-white px-4 py-3 text-[15px] font-semibold">
      {label}
      <span className={`relative h-7 w-12 rounded-full transition ${on ? "bg-[#1f9d55]" : "bg-[#d9d6cf]"}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-6" : "left-1"}`} />
      </span>
    </button>
  );
}

function Input({ label, value, onChange, placeholder, inputMode, error }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; inputMode?: "tel"; error?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[13px] font-semibold text-[#6d7180]">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        className={`h-12 w-full rounded-xl border-2 bg-white px-3 text-[15px] outline-none focus:border-[#1b1e2b] ${error ? "border-[#e0262b]" : "border-[#e4e1db]"}`}
      />
      {error && <span className="mt-1 block text-[12px] text-[#e0262b]">{inputMode === "tel" ? "Geçerli bir telefon gir" : "Adını gir"}</span>}
    </label>
  );
}

function SendButton({ canSend, onClick }: { canSend: boolean; onClick: () => void }) {
  return (
    <>
      <button type="button" onClick={onClick} className="mt-5 h-14 w-full rounded-2xl bg-[#1c5fd6] text-[16px] font-bold text-white">Ücretsiz ölçü ve teklif iste →</button>
      {!canSend && <p className="mt-2 text-center text-[12px] text-[#8b8f9c]">Göndermek için adını ve telefonunu yaz (5. adım)</p>}
    </>
  );
}

/* ---------- live window drawing ---------- */
function Preview({ product, opening, w, h, frame }: { product: ProductId; opening: string; w: number; h: number; frame: string }) {
  const maxW = 260, maxH = 200;
  const s = Math.min(maxW / w, maxH / h);
  const W = w * s, H = h * s;
  const x = (320 - W) / 2, y = (240 - H) / 2 + 4;
  const f = 9;
  const panes = product === "balkon" ? Math.max(3, Math.round(w / 70)) : opening === "sabit" || opening === "vasistas" || opening === "tek" ? 1 : 2;
  const pw = (W - f * 2) / panes;
  const gid = "sky" + useId().replace(/:/g, "");
  const handle = frame === "#f4f4f2" ? "#b9b9b9" : "#e8e8e8";
  return (
    <div className="overflow-hidden rounded-3xl bg-[#e9e5dd]">
      <svg viewBox="0 0 320 250" className="block w-full">
        <defs>
          <linearGradient id={gid} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#bcd8ef" />
            <stop offset="1" stopColor="#5c7d9e" />
          </linearGradient>
        </defs>
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1="0" x2="320" y1={i * 22} y2={i * 22} stroke="rgba(0,0,0,0.04)" strokeWidth="2" />)}
        <rect x={x - 3} y={y - 3} width={W + 6} height={H + 6} rx="3" fill="rgba(0,0,0,0.12)" />
        <rect x={x} y={y} width={W} height={H} rx="2" fill={frame} />
        {Array.from({ length: panes }).map((_, i) => {
          const px = x + f + i * pw;
          return (
            <g key={i}>
              <rect x={px + 2} y={y + f} width={pw - 4} height={H - f * 2} fill={`url(#${gid})`} />
              <path d={`M${px + 8} ${y + f + 6} L${px + pw * 0.45} ${y + f + 6} L${px + 8} ${y + f + (H - f * 2) * 0.5} Z`} fill="rgba(255,255,255,0.25)" />
              {i > 0 && <rect x={px - 3} y={y + f} width="6" height={H - f * 2} fill={frame} />}
              {opening !== "sabit" && (product !== "balkon" || i === panes - 1) && (
                opening === "vasistas" ? (
                  <rect x={px + pw / 2 - 9} y={y + f + 4} width="18" height="5" rx="2" fill={handle} />
                ) : (
                  <rect x={i % 2 === 0 ? px + pw - 10 : px + 5} y={y + H / 2 - 10} width="5" height="20" rx="2" fill={handle} />
                )
              )}
            </g>
          );
        })}
        {opening === "vasistas" && <path d={`M${x + f} ${y + H - f} L${x + W / 2} ${y + f + 4} L${x + W - f} ${y + H - f}`} fill="none" stroke="rgba(255,255,255,0.6)" strokeDasharray="4 4" />}
        {(opening === "surme" || opening === "surmek") && <path d={`M${x + W / 2 - 24} ${y + H + 12} L${x + W / 2 + 24} ${y + H + 12} M${x + W / 2 + 16} ${y + H + 7} L${x + W / 2 + 24} ${y + H + 12} L${x + W / 2 + 16} ${y + H + 17}`} stroke="#1b1e2b" strokeWidth="2" fill="none" />}
        <text x="160" y="16" textAnchor="middle" fontSize="11" fill="#6d7180" fontWeight="600">{w} cm</text>
        <text x={x + W + 14} y={y + H / 2} fontSize="11" fill="#6d7180" fontWeight="600" transform={`rotate(90 ${x + W + 14} ${y + H / 2})`} textAnchor="middle">{h} cm</text>
      </svg>
    </div>
  );
}

/* ---------- what the business receives ---------- */
function Sent(p: {
  summary: string; w: number; h: number; qty: number; glass: string; color: string; screen: boolean; removal: boolean;
  price: { low: number; high: number; area: number }; name: string; phone: string; district: string; contact: "ara" | "wa";
  waHref: string; onReset: () => void;
}) {
  const masked = p.phone.replace(/\D/g, "").replace(/^(\d{4})\d+(\d{2})$/, "$1 *** ** $2");
  const rows: [string, string][] = [
    ["Ürün", p.summary],
    ["Ölçü", `${p.w} × ${p.h} cm · ${p.qty} adet (${(p.price.area * p.qty).toFixed(1).replace(".", ",")} m²)`],
    ["Cam / renk", `${p.glass} · ${p.color}`],
    ["Ekstralar", [p.screen && "Sineklik", p.removal && "Söküm"].filter(Boolean).join(", ") || "Yok"],
    ["Tahmini fiyat", `${fmt(p.price.low)} – ${fmt(p.price.high)}`],
    ["Konum", `${p.district}, Sakarya`],
    ["İletişim", `${p.name} · ${masked} · ${p.contact === "ara" ? "Arayın" : "WhatsApp"}`],
  ];
  return (
    <main className="mx-auto max-w-xl px-4 pb-16 pt-6">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1f9d55] text-3xl text-white">✓</div>
        <h1 className="mt-4 text-[28px] font-extrabold tracking-tight">Talebin alındı</h1>
        <p className="mt-1 text-[15px] text-[#6d7180]">Gerçek sitede firma seni kısa sürede {p.contact === "ara" ? "arar" : "WhatsApp'tan yazar"}.</p>
      </div>

      <p className="mt-8 text-center text-[13px] font-bold uppercase tracking-wider text-[#8b8f9c]">Firmanın telefonuna düşen talep</p>
      <div className="mt-3 flex items-center gap-4 rounded-[26px] bg-[#1c1c22] p-4 text-white shadow-[0_30px_50px_-24px_rgba(0,0,0,0.6)]">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">✉️</div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[16px] font-bold">🔥 Sıcak talep · {p.summary}</div>
          <div className="truncate text-[14px] text-white/60">{p.district} · {fmt(p.price.low)} – {fmt(p.price.high)}</div>
        </div>
        <span className="self-start text-[12px] text-white/50">şimdi</span>
      </div>
      <div className="mt-3 rounded-3xl bg-white p-5 shadow-[0_20px_40px_-30px_rgba(20,24,40,0.35)]">
        {rows.map(([l, v], i) => (
          <div key={l} className={`flex justify-between gap-4 py-3 text-[14px] ${i ? "border-t border-[#eeece7]" : ""}`}>
            <span className="shrink-0 text-[#8b8f9c]">{l}</span>
            <span className="text-right font-semibold">{v}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[13px] text-[#8b8f9c]">Firma aramadan önce ne istediğini biliyor. Konuşma “Ne lazım?” diye değil, ölçü randevusuyla başlıyor.</p>

      <div className="mt-8 rounded-3xl bg-[#1b1e2b] p-6 text-white">
        <div className="text-[13px] font-bold uppercase tracking-wider text-[#ea6c2d]">FNGN Dijital</div>
        <div className="mt-2 text-[22px] font-extrabold leading-tight">Bu hesaplayıcı kendi ürünlerin ve fiyatlarınla senin sitende olsun</div>
        <p className="mt-2 text-[14px] text-white/70">Pencere, kapı, cam balkon, sineklik, panjur… Talepler WhatsApp’ına ya da e-postana düşer.</p>
        <a href={p.waHref} target="_blank" rel="noopener noreferrer" className="mt-5 flex h-13 items-center justify-center rounded-2xl bg-[#25D366] py-4 text-[16px] font-bold text-[#0a0a0a]">💬 WhatsApp’tan yaz</a>
        <a href="https://www.instagram.com/fngndijital" target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-[14px] text-white/70 underline underline-offset-4">@fngndijital</a>
      </div>
      <button type="button" onClick={p.onReset} className="mt-6 w-full text-center text-[14px] font-semibold text-[#1c5fd6]">← Baştan dene</button>
    </main>
  );
}
