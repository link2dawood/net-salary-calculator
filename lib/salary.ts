export const regions = [
  "Abruzzo", "Basilicata", "Bolzano (provincia autonoma)", "Calabria", "Campania",
  "Emilia Romagna", "Friuli Venezia Giulia", "Lazio", "Liguria", "Lombardia",
  "Marche", "Molise", "Piemonte", "Puglia", "Sardegna", "Sicilia", "Toscana",
  "Trentino Alto Adige", "Umbria", "Valle d'Aosta", "Veneto",
] as const;

export type SalaryInputs = {
  ral: number; region: string; months: number; apprentice: boolean; permanent: boolean;
  days: number; children: number; childShare: number; spouse: boolean; relatives: number;
  includeBonus: boolean; welfare: number; municipalRate?: number;
};

// Effective regional estimates. Replace with verified official 2027 bracket tables before production use.
const regionalRates: Record<string, number> = {
  Abruzzo: .0173, Basilicata: .0173, "Bolzano (provincia autonoma)": .0123, Calabria: .0203,
  Campania: .0248, "Emilia Romagna": .0185, "Friuli Venezia Giulia": .0123, Lazio: .0245,
  Liguria: .0185, Lombardia: .0159, Marche: .0173, Molise: .0263, Piemonte: .0225,
  Puglia: .0188, Sardegna: .0123, Sicilia: .0173, Toscana: .0190,
  "Trentino Alto Adige": .0123, Umbria: .0183, "Valle d'Aosta": .0123, Veneto: .0123,
};

export function calculateSalary(s: SalaryInputs) {
  const ral = Math.max(0, s.ral);
  const inpsRate = s.apprentice ? .0584 : .0919;
  const inps = ral * inpsRate;
  const taxable = Math.max(0, ral - inps);
  const grossIrpef = taxable <= 28000 ? taxable * .23
    : taxable <= 55000 ? 6440 + (taxable - 28000) * .33
      : 15350 + (taxable - 55000) * .43;

  const dayFactor = s.permanent ? 1 : Math.max(1, Math.min(365, s.days)) / 365;
  let employment = taxable <= 15000 ? 1955
    : taxable <= 28000 ? 1910 + 1190 * (28000 - taxable) / 13000
      : taxable <= 55000 ? 1910 * (55000 - taxable) / 27000 : 0;
  if (taxable > 25000 && taxable <= 35000) employment += 65;
  employment *= dayFactor;

  const taxWedgeDeduction = taxable > 20000 && taxable <= 32000 ? 1000
    : taxable > 32000 && taxable < 40000 ? 1000 * (40000 - taxable) / 8000 : 0;
  const taxWedgeExempt = taxable <= 8500 ? taxable * .071
    : taxable <= 15000 ? taxable * .053 : taxable <= 20000 ? taxable * .048 : 0;
  const spouse = !s.spouse ? 0 : taxable <= 15000 ? 800 - 110 * taxable / 15000
    : taxable <= 40000 ? 690 : taxable <= 80000 ? 690 * (80000 - taxable) / 40000 : 0;
  const childBase = 95000 + 15000 * Math.max(0, s.children - 1);
  const children = s.children * 950 * Math.max(0, (childBase - taxable) / childBase) * s.childShare;
  const relatives = s.relatives * 750 * Math.max(0, (80000 - taxable) / 80000);
  const deductions = Math.max(0, employment + taxWedgeDeduction + spouse + children + relatives);
  const netIrpef = Math.max(0, grossIrpef - deductions);
  const regional = taxable * (regionalRates[s.region] ?? .0173);
  const municipal = taxable * Math.min(0.008, Math.max(0, s.municipalRate ?? 0)); // Max 0.8%
  const bonus = !s.includeBonus || taxable > 28000 ? 0 : taxable <= 15000
    ? (grossIrpef > employment ? 1200 : 0)
    : Math.min(1200, Math.max(0, deductions - grossIrpef));
  const annualNet = Math.max(0, ral - inps - netIrpef - regional - municipal + bonus + taxWedgeExempt + Math.max(0, s.welfare));

  return {
    ral, inps, taxable, grossIrpef, employment, taxWedgeDeduction, taxWedgeExempt,
    spouse, children, relatives, deductions, netIrpef, regional, municipal, bonus, annualNet,
    monthlyNet: annualNet / Math.max(1, s.months), inpsRate
  };
}

export const euro = (value: number, decimals = 0) => new Intl.NumberFormat("it-IT", {
  style: "currency", currency: "EUR", minimumFractionDigits: decimals, maximumFractionDigits: decimals,
}).format(Number.isFinite(value) ? value : 0);
