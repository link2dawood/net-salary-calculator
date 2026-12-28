"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Info, Sparkles, Share2, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateSalary, euro, regions, type SalaryInputs } from "@/lib/salary";

const initial: SalaryInputs = {
  ral: 30000, region: "Lombardia", months: 13, apprentice: false,
  permanent: true, days: 365, children: 0, childShare: 1, spouse: false, relatives: 0,
  includeBonus: true, welfare: 0, municipalRate: 0
};

function parseUrlParams(): Partial<SalaryInputs> | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  if (!params.has("ral")) return null;

  return {
    ral: Number(params.get("ral")) || initial.ral,
    region: params.get("region") || initial.region,
    months: Number(params.get("months")) || initial.months,
    apprentice: params.get("apprentice") === "1",
    permanent: params.get("permanent") !== "0",
    days: Number(params.get("days")) || initial.days,
    children: Number(params.get("children")) || 0,
    childShare: Number(params.get("childShare")) || 1,
    spouse: params.get("spouse") === "1",
    relatives: Number(params.get("relatives")) || 0,
    includeBonus: params.get("bonus") !== "0",
    welfare: Number(params.get("welfare")) || 0,
    municipalRate: Number(params.get("comunale")) || 0,
  };
}

function buildShareUrl(s: SalaryInputs): string {
  const base = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  const params = new URLSearchParams();
  params.set("ral", String(s.ral));
  if (s.region !== initial.region) params.set("region", s.region);
  if (s.months !== initial.months) params.set("months", String(s.months));
  if (s.apprentice) params.set("apprentice", "1");
  if (!s.permanent) params.set("permanent", "0");
  if (s.days !== 365) params.set("days", String(s.days));
  if (s.children > 0) params.set("children", String(s.children));
  if (s.childShare !== 1) params.set("childShare", String(s.childShare));
  if (s.spouse) params.set("spouse", "1");
  if (s.relatives > 0) params.set("relatives", String(s.relatives));
  if (!s.includeBonus) params.set("bonus", "0");
  if (s.welfare > 0) params.set("welfare", String(s.welfare));
  if (s.municipalRate && s.municipalRate > 0) params.set("comunale", String(s.municipalRate));
  return `${base}?${params.toString()}`;
}

function Toggle<T extends string | number | boolean>({ value, options, onChange, disabled = false }: {
  value: T; options: { label: string; value: T }[]; onChange: (v: T) => void; disabled?: boolean;
}) {
  return <div className="grid grid-flow-col auto-cols-fr gap-1 rounded-xl bg-muted p-1">
    {options.map((o) => <Button key={o.label} type="button" disabled={disabled} variant={value === o.value ? "default" : "ghost"}
      className="h-10 rounded-lg px-3 text-sm" onClick={() => onChange(o.value)}>{o.label}</Button>)}
  </div>;
}

function SelectField({ id, value, onChange, children }: React.PropsWithChildren<{ id: string; value: string | number; onChange: (v: string) => void }>) {
  return <div className="relative"><select id={id} value={value} onChange={(e) => onChange(e.target.value)}
    className="h-12 w-full appearance-none rounded-xl border border-input bg-background px-4 pr-10 text-base shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10">{children}</select>
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /></div>;
}

export function SalaryCalculator() {
  const [s, setS] = useState<SalaryInputs>(initial);
  const [view, setView] = useState<"composition" | "flow">("composition");
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof SalaryInputs>(key: K, value: SalaryInputs[K]) => setS((x) => ({ ...x, [key]: value }));

  // Read URL params after hydration to avoid mismatch
  useEffect(() => {
    const fromUrl = parseUrlParams();
    if (fromUrl) setS({ ...initial, ...fromUrl });
  }, []);

  // Share button handler
  const handleShare = useCallback(async () => {
    const url = buildShareUrl(s);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      window.history.replaceState({}, "", url);
    } catch {
      window.history.replaceState({}, "", url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [s]);

  // PDF export handler
  const handleExportPdf = useCallback(() => {
    const result = calculateSalary(s);
    const html = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Calcolo Stipendio Netto - quantoprendonetto.it</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 40px auto; padding: 20px; color: #1a1a2e; }
    h1 { font-size: 24px; margin-bottom: 8px; }
    .subtitle { color: #666; font-size: 14px; margin-bottom: 32px; }
    .result-box { background: #1a1a2e; color: white; padding: 24px; border-radius: 16px; margin-bottom: 24px; }
    .result-label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #f3929a; }
    .result-value { font-size: 36px; font-weight: 700; margin: 8px 0; }
    .result-sub { font-size: 14px; color: rgba(255,255,255,0.7); }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    th { font-weight: 600; color: #666; font-size: 12px; text-transform: uppercase; }
    td:last-child { text-align: right; font-weight: 600; }
    .section-title { font-size: 16px; font-weight: 600; margin: 24px 0 12px; }
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #eee; font-size: 12px; color: #999; }
    @media print { body { margin: 20px; } }
  </style>
</head>
<body>
  <h1>Calcolo Stipendio Netto</h1>
  <p class="subtitle">Generato da quantoprendonetto.it • ${new Date().toLocaleDateString("it-IT")}</p>

  <div class="result-box">
    <div class="result-label">Netto mensile stimato</div>
    <div class="result-value">${euro(result.monthlyNet)}</div>
    <div class="result-sub">${euro(result.annualNet)} netti all'anno • ${s.months} mensilità</div>
  </div>

  <div class="section-title">Dati inseriti</div>
  <table>
    <tr><th>RAL</th><td>${euro(s.ral)}</td></tr>
    <tr><th>Regione</th><td>${s.region}</td></tr>
    <tr><th>Mensilità</th><td>${s.months}</td></tr>
    <tr><th>Contratto</th><td>${s.permanent ? "Indeterminato" : "Determinato"}</td></tr>
    ${s.apprentice ? "<tr><th>Apprendistato</th><td>Sì</td></tr>" : ""}
    ${s.spouse ? "<tr><th>Coniuge a carico</th><td>Sì</td></tr>" : ""}
    ${s.children ? `<tr><th>Figli a carico</th><td>${s.children} (${s.childShare * 100}%)</td></tr>` : ""}
    ${s.welfare ? `<tr><th>Welfare</th><td>${euro(s.welfare)}</td></tr>` : ""}
    ${s.municipalRate ? `<tr><th>Addizionale comunale</th><td>${(s.municipalRate * 100).toFixed(2)}%</td></tr>` : ""}
  </table>

  <div class="section-title">Dettaglio calcolo</div>
  <table>
    <tr><th>Contributi INPS</th><td>− ${euro(result.inps)}</td></tr>
    <tr><th>Imponibile fiscale</th><td>${euro(result.taxable)}</td></tr>
    <tr><th>IRPEF lorda</th><td>− ${euro(result.grossIrpef)}</td></tr>
    <tr><th>Detrazioni totali</th><td>+ ${euro(result.deductions)}</td></tr>
    <tr><th>IRPEF netta</th><td>− ${euro(result.netIrpef)}</td></tr>
    <tr><th>Addizionale regionale</th><td>− ${euro(result.regional)}</td></tr>
    ${result.municipal > 0 ? `<tr><th>Addizionale comunale</th><td>− ${euro(result.municipal)}</td></tr>` : ""}
    ${result.bonus ? `<tr><th>Trattamento integrativo</th><td>+ ${euro(result.bonus)}</td></tr>` : ""}
    <tr style="border-top: 2px solid #1a1a2e;"><th>NETTO ANNUO</th><td><strong>${euro(result.annualNet)}</strong></td></tr>
  </table>

  <div class="footer">
    <p>Stima indicativa basata su aliquote 2027 (proposta manovra). Non costituisce consulenza fiscale.</p>
    <p>Fonte: quantoprendonetto.it/metodologia-e-fonti</p>
  </div>
</body>
</html>`;

    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.print();
    }
  }, [s]);
  const r = useMemo(() => calculateSalary(s), [s]);
  const total = Math.max(1, r.ral + s.welfare);
  const segments = [
    { label: "Netto in busta", value: r.annualNet, color: "#df4b57" },
    { label: "Contributi INPS", value: r.inps, color: "#f2b84b" },
    { label: "IRPEF netta", value: r.netIrpef, color: "#7779ad" },
    { label: "Addizionale regionale", value: r.regional, color: "#3b3d76" },
    ...(r.municipal > 0 ? [{ label: "Addizionale comunale", value: r.municipal, color: "#2d2e5a" }] : []),
  ];
  const netPct = Math.max(0, Math.min(100, r.annualNet / total * 100));
  const inpsPct = Math.max(0, Math.min(100, r.inps / total * 100));
  const taxPct = Math.max(0, 100 - netPct - inpsPct);

  return <div className="grid items-start gap-6 xl:grid-cols-[1.12fr_.88fr]">
    <Card className="overflow-hidden border-0 bg-white p-5 shadow-[0_24px_80px_rgba(0,1,40,.08)] sm:p-8">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div><p className="eyebrow">I tuoi dati</p><h3 className="mt-2 font-heading text-2xl text-ink sm:text-3xl">Personalizza il calcolo</h3></div>
        <span className="hidden rounded-full bg-success-soft px-3 py-1.5 text-xs font-semibold text-success sm:inline-flex"><CheckCircle2 className="mr-1.5 size-4" /> Calcolo istantaneo</span>
      </div>
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2"><Label htmlFor="ral">Stipendio lordo annuale (RAL)</Label><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">€</span><Input id="ral" type="number" min="0" step="500" value={s.ral} onChange={(e) => set("ral", Math.max(0, +e.target.value))} className="h-14 pl-10 text-xl font-semibold" /></div></div>
        <div><Label htmlFor="region">Regione di residenza</Label><SelectField id="region" value={s.region} onChange={(v) => set("region", v)}>{regions.map((x) => <option key={x}>{x}</option>)}</SelectField></div>
        <div><Label htmlFor="municipal">Addizionale comunale %</Label><div className="relative"><Input id="municipal" type="number" min="0" max="0.8" step="0.01" value={s.municipalRate ? (s.municipalRate * 100).toFixed(2) : ""} placeholder="es. 0.80" onChange={(e) => set("municipalRate", Math.min(0.008, Math.max(0, +e.target.value / 100)))} /><span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">%</span></div><p className="field-help">Aliquota del tuo comune (0–0,8%). <a href="/metodologia-e-fonti" className="underline">Dove trovarla</a></p></div>
        <div><Label>Numero mensilità</Label><Toggle value={s.months} options={[12, 13, 14, 15].map(x => ({ label: String(x), value: x }))} onChange={(v) => set("months", v)} /></div>
        <div><Label>Tipo di contratto</Label><Toggle value={s.permanent} options={[{ label: "Indeterminato", value: true }, { label: "Determinato", value: false }]} onChange={(v) => set("permanent", v)} /></div>
        <div><Label htmlFor="days">Giorni lavorati nell&apos;anno</Label><Input id="days" type="number" min="1" max="365" disabled={s.permanent} value={s.days} onChange={(e) => set("days", Math.min(365, Math.max(1, +e.target.value)))} /></div>
        <div><Label>Apprendistato</Label><Toggle value={s.apprentice} options={[{ label: "Sì", value: true }, { label: "No", value: false }]} onChange={(v) => set("apprentice", v)} /></div>
        <div><Label>Coniuge a carico</Label><Toggle value={s.spouse} options={[{ label: "Sì", value: true }, { label: "No", value: false }]} onChange={(v) => set("spouse", v)} /></div>
        <div><Label htmlFor="children">Figli 21–30 anni a carico</Label><Input id="children" type="number" min="0" max="15" value={s.children} onChange={(e) => set("children", Math.min(15, Math.max(0, +e.target.value)))} /><p className="field-help">Per i figli sotto i 21 anni si applica l&apos;Assegno Unico INPS.</p></div>
        <div><Label>Quota figli a carico</Label><Toggle disabled={!s.children} value={s.childShare} options={[{ label: "100%", value: 1 }, { label: "50%", value: .5 }]} onChange={(v) => set("childShare", v)} /></div>
        <div><Label htmlFor="relatives">Altri familiari a carico</Label><Input id="relatives" type="number" min="0" max="15" value={s.relatives} onChange={(e) => set("relatives", Math.min(15, Math.max(0, +e.target.value)))} /></div>
        <div><Label>Bonus 100 €</Label><Toggle value={s.includeBonus} options={[{ label: "Includi", value: true }, { label: "Escludi", value: false }]} onChange={(v) => set("includeBonus", v)} /><p className="field-help flex gap-1.5"><Info className="mt-0.5 size-3.5 shrink-0" /> Applichiamo la regola fiscale, non un bonus fisso.</p></div>
        <div className="sm:col-span-2"><Label htmlFor="welfare">Welfare / fringe benefit annui</Label><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-muted-foreground">€</span><Input id="welfare" type="number" min="0" step="100" value={s.welfare} onChange={(e) => set("welfare", Math.max(0, +e.target.value))} className="pl-10" /></div><p className="field-help">Compensi non tassabili concessi annualmente dall&apos;azienda.</p></div>
      </div>
    </Card>

    <Card className="sticky top-24 overflow-hidden border-0 bg-ink text-white shadow-[0_28px_90px_rgba(0,1,40,.25)]">
      <div className="relative overflow-hidden p-6 sm:p-8"><div className="result-glow" /><p className="relative text-xs font-bold uppercase tracking-[.16em] text-coral-light">Il tuo netto mensile stimato</p><div className="relative mt-3 font-heading text-[clamp(3rem,7vw,5.3rem)] leading-none tracking-tight">{euro(r.monthlyNet, 2)}</div><p className="relative mt-3 text-sm text-white/65">{euro(r.annualNet)} netti all&apos;anno · {s.months} mensilità</p>
        <div className="relative mt-7 grid grid-cols-2 gap-3"><div className="result-stat"><span>Netto / RAL</span><strong>{(r.annualNet / Math.max(1, r.ral) * 100).toFixed(1)}%</strong></div><div className="result-stat"><span>Imponibile</span><strong>{euro(r.taxable)}</strong></div></div>
      </div>
      <div className="border-t border-white/10 bg-white/[.035] p-5 sm:p-7">
        <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-white/5 p-1"><button onClick={() => setView("composition")} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${view === "composition" ? "bg-white text-ink" : "text-white/55 hover:text-white"}`}>Composizione</button><button onClick={() => setView("flow")} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${view === "flow" ? "bg-white text-ink" : "text-white/55 hover:text-white"}`}>Flusso di calcolo</button></div>
        {view === "composition" ? <><div className="mb-6 flex justify-center"><div className="donut" style={{ background: `conic-gradient(#df4b57 0 ${netPct}%, #f2b84b ${netPct}% ${netPct + inpsPct}%, #7779ad ${netPct + inpsPct}% 100%)` }}><div><Sparkles className="size-5 text-coral-light" /><strong>{netPct.toFixed(0)}%</strong><span>resta a te</span></div></div></div><div>{segments.map((x) => <div key={x.label} className="result-row"><span className="size-2.5 rounded-sm" style={{ background: x.color }} /><span>{x.label}</span><strong>{euro(x.value)}</strong></div>)}</div></> : <div className="space-y-4"><Flow label="RAL" value={r.ral} pct={100} color="#df4b57" /><Flow label="Contributi INPS" value={r.inps} pct={r.inps / total * 100} color="#f2b84b" /><Flow label="IRPEF + addizionale" value={r.netIrpef + r.regional} pct={taxPct} color="#7779ad" /><Flow label="Netto annuo" value={r.annualNet} pct={netPct} color="#df4b57" /></div>}
        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm"><div className="flex justify-between py-1 text-white/60"><span>IRPEF lorda</span><span>{euro(r.grossIrpef)}</span></div><div className="flex justify-between py-1 text-white/60"><span>Detrazioni totali</span><span>− {euro(r.deductions)}</span></div><div className="flex justify-between py-1 text-white/60"><span>Trattamento integrativo</span><span>+ {euro(r.bonus)}</span></div><div className="flex justify-between py-1 text-white/60"><span>Welfare</span><span>+ {euro(s.welfare)}</span></div></div>
        <p className="mt-4 flex gap-2 text-xs leading-relaxed text-white/45"><Info className="mt-0.5 size-4 shrink-0" /> IRPEF: 33% fino a 55.000 € (proposta manovra 2027, in attesa di approvazione definitiva). <a href="/metodologia-e-fonti" className="underline hover:text-white/60">Vedi metodologia</a>.</p>
        <p className="mt-2 flex gap-2 text-xs leading-relaxed text-white/45"><AlertCircle className="mt-0.5 size-4 shrink-0" /> Stima indicativa: CCNL, comune, altri redditi e detrazioni possono modificare il netto reale.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={handleShare} className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
            {copied ? <><Check className="size-4" /> Copiato!</> : <><Share2 className="size-4" /> Condividi</>}
          </button>
          <button onClick={handleExportPdf} className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
            <Download className="size-4" /> Esporta PDF
          </button>
        </div>
      </div>
    </Card>
  </div>;
}

function Flow({ label, value, pct, color }: { label: string; value: number; pct: number; color: string }) {
  return <div><div className="mb-2 flex justify-between text-sm"><span className="text-white/65">{label}</span><strong>{euro(value)}</strong></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(2, Math.min(100, pct))}%`, background: color }} /></div></div>;
}
