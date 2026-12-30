"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Info, Sparkles, Download, Share2, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateSalary, euro, pct, regions, parseItalianNumber, type SalaryInputs } from "@/lib/salary";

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

function Toggle<T extends string | number | boolean>({ value, options, onChange, disabled = false, name }: {
  value: T; options: { label: string; value: T }[]; onChange: (v: T) => void; disabled?: boolean; name?: string;
}) {
  return <div role="radiogroup" aria-label={name} className="grid grid-flow-col auto-cols-fr gap-1 rounded-xl bg-muted p-1">
    {options.map((o) => <Button key={o.label} type="button" role="radio" aria-checked={value === o.value} disabled={disabled} variant={value === o.value ? "default" : "ghost"}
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
  const [ralInput, setRalInput] = useState("30000");
  const [ralError, setRalError] = useState<string | undefined>();
  const [hydrated, setHydrated] = useState(false);
  const set = <K extends keyof SalaryInputs>(key: K, value: SalaryInputs[K]) => setS((x) => ({ ...x, [key]: value }));

  // Parse RAL with Italian format support
  const handleRalChange = useCallback((input: string) => {
    setRalInput(input);
    const { value, error } = parseItalianNumber(input);
    setRalError(error);
    set("ral", value);
  }, []);

  // Read URL params after hydration to avoid mismatch
  // Using requestAnimationFrame to batch state updates and avoid cascading renders
  useEffect(() => {
    if (hydrated) return;
    requestAnimationFrame(() => {
      const fromUrl = parseUrlParams();
      if (fromUrl) {
        setS({ ...initial, ...fromUrl });
        if (fromUrl.ral) setRalInput(String(fromUrl.ral));
      }
      setHydrated(true);
    });
  }, [hydrated]);

  // Share link with all state
  const [copied, setCopied] = useState(false);
  const handleShare = useCallback(() => {
    const params = new URLSearchParams();
    params.set("ral", String(s.ral));
    params.set("region", s.region);
    params.set("months", String(s.months));
    if (s.apprentice) params.set("apprentice", "1");
    if (!s.permanent) params.set("permanent", "0");
    if (!s.permanent) params.set("days", String(s.days));
    if (s.children) {
      params.set("children", String(s.children));
      params.set("childShare", String(s.childShare));
    }
    if (s.spouse) params.set("spouse", "1");
    if (s.relatives) params.set("relatives", String(s.relatives));
    if (!s.includeBonus) params.set("bonus", "0");
    if (s.welfare) params.set("welfare", String(s.welfare));
    if (s.municipalRate) params.set("comunale", String(s.municipalRate));

    const url = `${window.location.origin}/calcolatore?${params.toString()}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [s]);

  // Reset to defaults
  const handleReset = useCallback(() => {
    setS(initial);
    setRalInput("30000");
    setRalError(undefined);
  }, []);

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
    ${s.municipalRate ? `<tr><th>Addizionale comunale</th><td>${pct(s.municipalRate * 100, 2)}</td></tr>` : ""}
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

  // WebMCP: Register calculator as a browser tool for AI agents
  useEffect(() => {
    if (typeof window === "undefined") return;

    const toolDefinition = {
      name: "calculate_italian_net_salary",
      title: "Calcola Stipendio Netto",
      description: "Calculate Italian net salary from gross RAL with IRPEF, INPS, regional/municipal taxes, and deductions",
      inputSchema: {
        type: "object",
        properties: {
          ral: { type: "number", description: "Gross annual salary (RAL) in euros" },
          region: { type: "string", description: "Italian region for regional tax calculation" },
          months: { type: "number", enum: [12, 13, 14], description: "Number of monthly payments" },
          apprentice: { type: "boolean", description: "Apprenticeship contract (reduced INPS)" },
          children: { type: "number", description: "Number of dependent children" },
          municipalRate: { type: "number", description: "Municipal surcharge rate (0-0.8%)" }
        },
        required: ["ral"]
      },
      annotations: { audience: ["user", "assistant"], readOnlyHint: true },
      execute: async (params: Record<string, unknown>) => {
        const inputs: SalaryInputs = {
          ...initial,
          ral: Number(params.ral) || initial.ral,
          region: String(params.region || initial.region),
          months: Number(params.months) || initial.months,
          apprentice: Boolean(params.apprentice),
          permanent: true,
          days: 365,
          children: Number(params.children) || 0,
          childShare: 1,
          spouse: false,
          relatives: 0,
          includeBonus: true,
          welfare: 0,
          municipalRate: Number(params.municipalRate) || 0
        };
        const result = calculateSalary(inputs);
        return {
          monthlyNet: result.monthlyNet,
          annualNet: result.annualNet,
          inps: result.inps,
          grossIrpef: result.grossIrpef,
          deductions: result.deductions,
          netIrpef: result.netIrpef,
          regional: result.regional,
          municipal: result.municipal,
          bonus: result.bonus,
          calculatorUrl: `https://quantoprendonetto.it/calcolatore?ral=${inputs.ral}&region=${inputs.region}`
        };
      }
    };

    // Register with WebMCP (feature-detect both APIs)
    const registerTool = async () => {
      try {
        if ("toolManager" in window && (window as unknown as { toolManager: { registerTool: (tool: unknown) => Promise<void> } }).toolManager) {
          await (window as unknown as { toolManager: { registerTool: (tool: unknown) => Promise<void> } }).toolManager.registerTool({
            name: toolDefinition.name,
            naturalLanguageProperties: {
              title: toolDefinition.title,
              description: toolDefinition.description,
              inputSchema: toolDefinition.inputSchema,
              annotations: toolDefinition.annotations
            },
            execute: toolDefinition.execute
          });
        } else if ("modelContext" in document && (document as unknown as { modelContext: { registerTool: (tool: unknown) => Promise<void> } }).modelContext) {
          await (document as unknown as { modelContext: { registerTool: (tool: unknown) => Promise<void> } }).modelContext.registerTool(toolDefinition);
        }
      } catch {
        // WebMCP not available - silent fail is expected
      }
    };

    registerTool();
  }, []);

  const r = useMemo(() => calculateSalary(s), [s]);
  const total = Math.max(1, r.ral + r.fringeExempt); // Taxable fringe is already in taxable base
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
        <div className="sm:col-span-2"><Label htmlFor="ral">Stipendio lordo annuale (RAL)</Label><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">€</span><Input id="ral" type="text" inputMode="decimal" value={ralInput} onChange={(e) => handleRalChange(e.target.value)} className={`h-14 pl-10 text-xl font-semibold ${ralError ? "border-coral focus:border-coral" : ""}`} aria-invalid={!!ralError} aria-describedby={ralError ? "ral-error" : undefined} /></div>{ralError && <p id="ral-error" role="alert" className="mt-1.5 text-sm text-coral">{ralError}</p>}</div>
        <div><Label htmlFor="region">Regione di residenza</Label><SelectField id="region" value={s.region} onChange={(v) => set("region", v)}>{regions.map((x) => <option key={x}>{x}</option>)}</SelectField></div>
        <div><Label htmlFor="municipal">Addizionale comunale %</Label><div className="relative"><Input id="municipal" type="number" min="0" max="0.8" step="0.01" value={s.municipalRate ? (s.municipalRate * 100).toFixed(2) : ""} placeholder="es. 0.80" onChange={(e) => set("municipalRate", Math.min(0.008, Math.max(0, +e.target.value / 100)))} /><span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">%</span></div><p className="field-help">Aliquota del tuo comune (0–0,8%). <a href="/metodologia-e-fonti" className="underline">Dove trovarla</a></p></div>
        <div><Label>Numero mensilità</Label><Toggle name="Numero mensilità" value={s.months} options={[12, 13, 14, 15].map(x => ({ label: String(x), value: x }))} onChange={(v) => set("months", v)} /></div>
        <div><Label>Tipo di contratto</Label><Toggle name="Tipo di contratto" value={s.permanent} options={[{ label: "Indeterminato", value: true }, { label: "Determinato", value: false }]} onChange={(v) => set("permanent", v)} /></div>
        <div><Label htmlFor="days">Giorni lavorati nell&apos;anno</Label><Input id="days" type="number" min="1" max="365" disabled={s.permanent} value={s.days} onChange={(e) => set("days", Math.min(365, Math.max(1, +e.target.value)))} /></div>
        <div><Label>Apprendistato</Label><Toggle name="Apprendistato" value={s.apprentice} options={[{ label: "Sì", value: true }, { label: "No", value: false }]} onChange={(v) => set("apprentice", v)} /></div>
        <div><Label>Coniuge a carico</Label><Toggle name="Coniuge a carico" value={s.spouse} options={[{ label: "Sì", value: true }, { label: "No", value: false }]} onChange={(v) => set("spouse", v)} /></div>
        <div><Label htmlFor="children">Figli 21–30 anni a carico</Label><Input id="children" type="number" min="0" max="15" value={s.children} onChange={(e) => set("children", Math.min(15, Math.max(0, +e.target.value)))} /><p className="field-help">Per i figli sotto i 21 anni si applica l&apos;Assegno Unico INPS.</p></div>
        <div><Label>Quota figli a carico</Label><Toggle name="Quota figli a carico" disabled={!s.children} value={s.childShare} options={[{ label: "100%", value: 1 }, { label: "50%", value: .5 }]} onChange={(v) => set("childShare", v)} /></div>
        <div><Label htmlFor="relatives">Altri familiari a carico</Label><Input id="relatives" type="number" min="0" max="15" value={s.relatives} onChange={(e) => set("relatives", Math.min(15, Math.max(0, +e.target.value)))} /></div>
        <div><Label>Bonus 100 €</Label><Toggle name="Bonus 100 €" value={s.includeBonus} options={[{ label: "Includi", value: true }, { label: "Escludi", value: false }]} onChange={(v) => set("includeBonus", v)} /><p className="field-help flex gap-1.5"><Info className="mt-0.5 size-3.5 shrink-0" /> Applichiamo la regola fiscale, non un bonus fisso.</p></div>
        <div className="sm:col-span-2"><Label htmlFor="welfare">Welfare / fringe benefit annui</Label><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-muted-foreground">€</span><Input id="welfare" type="number" min="0" step="100" value={s.welfare} onChange={(e) => set("welfare", Math.max(0, +e.target.value))} className="pl-10" /></div>{s.welfare > (s.children > 0 ? 2000 : 1000) ? <p role="alert" className="mt-1.5 text-sm text-coral">Sopra €{s.children > 0 ? "2.000" : "1.000"} l&apos;intero importo diventa tassabile.</p> : <p className="field-help">Esenti fino a €{s.children > 0 ? "2.000" : "1.000"} (soglia con figli a carico).</p>}</div>
      </div>
    </Card>

    <Card className="sticky top-24 overflow-hidden border-0 bg-ink text-white shadow-[0_28px_90px_rgba(0,1,40,.25)]">
      <div className="relative overflow-hidden p-6 sm:p-8"><div className="result-glow" /><p className="relative text-xs font-bold uppercase tracking-[.16em] text-coral-light">Il tuo netto mensile stimato</p><div className="relative mt-3 font-heading text-[clamp(3rem,7vw,5.3rem)] leading-none tracking-tight">{euro(r.monthlyNet, 2)}</div><p className="relative mt-3 text-sm text-white/65">{euro(r.annualNet)} netti all&apos;anno · {s.months} mensilità</p>
        <div className="relative mt-7 grid grid-cols-2 gap-3"><div className="result-stat"><span>Netto / RAL</span><strong>{pct(r.annualNet / Math.max(1, r.ral) * 100)}</strong></div><div className="result-stat"><span>Imponibile</span><strong>{euro(r.taxable)}</strong></div></div>
      </div>
      <div className="border-t border-white/10 bg-white/[.035] p-5 sm:p-7">
        <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-white/5 p-1"><button onClick={() => setView("composition")} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${view === "composition" ? "bg-white text-ink" : "text-white/55 hover:text-white"}`}>Composizione</button><button onClick={() => setView("flow")} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${view === "flow" ? "bg-white text-ink" : "text-white/55 hover:text-white"}`}>Flusso di calcolo</button></div>
        {view === "composition" ? <><div className="mb-6 flex justify-center"><div className="donut" style={{ background: `conic-gradient(#df4b57 0 ${netPct}%, #f2b84b ${netPct}% ${netPct + inpsPct}%, #7779ad ${netPct + inpsPct}% 100%)` }}><div><Sparkles className="size-5 text-coral-light" /><strong>{pct(netPct, 0)}</strong><span>resta a te</span></div></div></div><div>{segments.map((x) => <div key={x.label} className="result-row"><span className="size-2.5 rounded-sm" style={{ background: x.color }} /><span>{x.label}</span><strong>{euro(x.value)}</strong></div>)}</div></> : <div className="space-y-4"><Flow label="RAL" value={r.ral} pct={100} color="#df4b57" /><Flow label="Contributi INPS" value={r.inps} pct={r.inps / total * 100} color="#f2b84b" /><Flow label="IRPEF + addizionale" value={r.netIrpef + r.regional} pct={taxPct} color="#7779ad" /><Flow label="Netto annuo" value={r.annualNet} pct={netPct} color="#df4b57" /></div>}
        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm"><div className="flex justify-between py-1 text-white/60"><span>IRPEF lorda</span><span>{euro(r.grossIrpef)}</span></div><div className="flex justify-between py-1 text-white/60"><span>Detrazioni totali</span><span>− {euro(r.deductions)}</span></div>{r.taxWedgeExempt > 0 && <div className="flex justify-between py-1 text-white/60"><span>Somma cuneo fiscale</span><span>+ {euro(r.taxWedgeExempt)}</span></div>}<div className="flex justify-between py-1 text-white/60"><span>Trattamento integrativo</span><span>+ {euro(r.bonus)}</span></div>{r.fringeExempt > 0 && <div className="flex justify-between py-1 text-white/60"><span>Welfare esente</span><span>+ {euro(r.fringeExempt)}</span></div>}{r.fringeTaxable > 0 && <div className="flex justify-between py-1 text-coral/80"><span>Welfare tassato</span><span>{euro(r.fringeTaxable)} (sopra soglia)</span></div>}</div>
        <p className="mt-4 flex gap-2 text-xs leading-relaxed text-white/45"><Info className="mt-0.5 size-4 shrink-0" /> IRPEF: 33% fino a 55.000 € (proposta manovra 2027, in attesa di approvazione definitiva). <a href="/metodologia-e-fonti" className="underline hover:text-white/60">Vedi metodologia</a>.</p>
        <p className="mt-2 flex gap-2 text-xs leading-relaxed text-white/45"><AlertCircle className="mt-0.5 size-4 shrink-0" /> Stima indicativa: CCNL, comune, altri redditi e detrazioni possono modificare il netto reale.</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <button type="button" onClick={handleShare} className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Condividi link calcolatore">
            {copied ? <Check className="size-4" /> : <Share2 className="size-4" />} {copied ? "Copiato!" : "Condividi"}
          </button>
          <button type="button" onClick={handleExportPdf} className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Esporta risultati in PDF">
            <Download className="size-4" /> PDF
          </button>
          <button type="button" onClick={handleReset} className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Reimposta valori predefiniti">
            <RotateCcw className="size-4" /> Reset
          </button>
        </div>
      </div>
    </Card>
  </div>;
}

function Flow({ label, value, pct, color }: { label: string; value: number; pct: number; color: string }) {
  return <div><div className="mb-2 flex justify-between text-sm"><span className="text-white/65">{label}</span><strong>{euro(value)}</strong></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(2, Math.min(100, pct))}%`, background: color }} /></div></div>;
}
