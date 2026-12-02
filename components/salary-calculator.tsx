"use client";

import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Info, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateSalary, euro, regions, type SalaryInputs } from "@/lib/salary";

const initial: SalaryInputs = {
  ral: 30000, region: "Lombardia", months: 13, apprentice: false,
  permanent: true, days: 365, children: 0, childShare: 1, spouse: false, relatives: 0,
  includeBonus: true, welfare: 0
};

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
  const [s, setS] = useState(initial);
  const [view, setView] = useState<"composition" | "flow">("composition");
  const set = <K extends keyof SalaryInputs>(key: K, value: SalaryInputs[K]) => setS((x) => ({ ...x, [key]: value }));
  const r = useMemo(() => calculateSalary(s), [s]);
  const total = Math.max(1, r.ral + s.welfare);
  const segments = [
    { label: "Netto in busta", value: r.annualNet, color: "#df4b57" },
    { label: "Contributi INPS", value: r.inps, color: "#f2b84b" },
    { label: "IRPEF netta", value: r.netIrpef, color: "#7779ad" },
    { label: "Addizionale regionale", value: r.regional, color: "#3b3d76" },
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
        <p className="mt-5 flex gap-2 text-xs leading-relaxed text-white/45"><AlertCircle className="mt-0.5 size-4 shrink-0" /> Stima indicativa: CCNL, comune, altri redditi e detrazioni possono modificare il netto reale.</p>
      </div>
    </Card>
  </div>;
}

function Flow({ label, value, pct, color }: { label: string; value: number; pct: number; color: string }) {
  return <div><div className="mb-2 flex justify-between text-sm"><span className="text-white/65">{label}</span><strong>{euro(value)}</strong></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(2, Math.min(100, pct))}%`, background: color }} /></div></div>;
}
