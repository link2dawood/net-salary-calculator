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
  const welfare = Math.max(0, s.welfare);

  // Fringe benefit cliff: €1,000 threshold (€2,000 with dependent children)
  // Above threshold, ENTIRE amount becomes taxable income (not just excess)
  const fringeThreshold = s.children > 0 ? 2000 : 1000;
  const fringeTaxable = welfare > fringeThreshold ? welfare : 0;
  const fringeExempt = welfare <= fringeThreshold ? welfare : 0;

  // Add taxable fringe to base for INPS/IRPEF calculation
  const taxableBase = ral + fringeTaxable;

  // INPS: +1% above prima fascia (€56,224 in 2026; 2027 value to verify)
  // Standard rate: 9.19%, above threshold: 10.19%
  const primaFascia = 56224; // 2026 value - update when 2027 published
  const baseInpsRate = s.apprentice ? .0584 : .0919;
  const inps = taxableBase <= primaFascia
    ? taxableBase * baseInpsRate
    : primaFascia * baseInpsRate + (taxableBase - primaFascia) * (baseInpsRate + 0.01);
  const taxable = Math.max(0, taxableBase - inps);
  const grossIrpef = taxable <= 28000 ? taxable * .23
    : taxable <= 55000 ? 6440 + (taxable - 28000) * .33
      : 15350 + (taxable - 55000) * .43;

  const dayFactor = s.permanent ? 1 : Math.max(1, Math.min(365, s.days)) / 365;
  // Art. 13 TUIR: taper to €50,000 (not €55,000). +€65 bonus applied below for €25k–€35k.
  let employment = taxable <= 15000 ? 1955
    : taxable <= 28000 ? 1910 + 1190 * (28000 - taxable) / 13000
      : taxable <= 50000 ? 1910 * (50000 - taxable) / 22000 : 0;
  if (taxable > 25000 && taxable <= 35000) employment += 65;
  employment *= dayFactor;

  // Cuneo fiscale: pro-rated for part-year contracts
  const taxWedgeDeductionFull = taxable > 20000 && taxable <= 32000 ? 1000
    : taxable > 32000 && taxable < 40000 ? 1000 * (40000 - taxable) / 8000 : 0;
  const taxWedgeDeduction = taxWedgeDeductionFull * dayFactor;
  const taxWedgeExemptFull = taxable <= 8500 ? taxable * .071
    : taxable <= 15000 ? taxable * .053 : taxable <= 20000 ? taxable * .048 : 0;
  const taxWedgeExempt = taxWedgeExemptFull * dayFactor;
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
  // Annual net: RAL minus taxes plus exempt benefits
  // fringeExempt is added tax-free; fringeTaxable was already added to taxableBase and taxed
  const annualNet = Math.max(0, ral - inps - netIrpef - regional - municipal + bonus + taxWedgeExempt + fringeExempt);

  // Effective INPS rate for display
  const inpsRate = taxableBase > 0 ? inps / taxableBase : baseInpsRate;

  return {
    ral, inps, taxable, grossIrpef, employment, taxWedgeDeduction, taxWedgeExempt,
    spouse, children, relatives, deductions, netIrpef, regional, municipal, bonus, annualNet,
    monthlyNet: annualNet / Math.max(1, s.months), inpsRate,
    fringeThreshold, fringeExempt, fringeTaxable, welfare
  };
}

export const euro = (value: number, decimals = 0) => new Intl.NumberFormat("it-IT", {
  style: "currency", currency: "EUR", minimumFractionDigits: decimals, maximumFractionDigits: decimals,
}).format(Number.isFinite(value) ? value : 0);

/** Format percentage with Italian locale (comma as decimal separator) */
export const pct = (value: number, decimals = 1) => new Intl.NumberFormat("it-IT", {
  minimumFractionDigits: decimals, maximumFractionDigits: decimals,
}).format(Number.isFinite(value) ? value : 0) + "%";

/**
 * Parse Italian-format numbers: accepts 30.000,50 or 30000,50 or 30000.50
 * Strips € symbol and spaces. Returns { value, error } where error is set if negative or invalid.
 * Max parameter clamps extremely high values with a warning.
 */
export function parseItalianNumber(input: string, max = 1_000_000): { value: number; error?: string } {
  // Strip € symbol, spaces, and normalize
  let s = input.replace(/[€\s]/g, "").trim();
  if (!s) return { value: 0 };

  // Check for negative
  if (s.startsWith("-") || s.includes("-")) {
    return { value: 0, error: "I valori negativi non sono ammessi" };
  }

  // Detect format: Italian uses . as thousand separator and , as decimal
  // If we have both . and ,: treat . as thousand sep, , as decimal (Italian)
  // If only ,: could be Italian decimal or thousand sep - check position
  // If only .: standard decimal
  const hasDot = s.includes(".");
  const hasComma = s.includes(",");

  if (hasDot && hasComma) {
    // Italian format: 30.000,50 → 30000.50
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (hasComma) {
    // Could be: 30000,50 (Italian decimal) or 30,000 (US thousand)
    // If comma is in last 3 chars with 1-2 digits after, treat as decimal
    const commaPos = s.lastIndexOf(",");
    const afterComma = s.length - commaPos - 1;
    if (afterComma <= 2) {
      // Italian decimal: 30000,50 → 30000.50
      s = s.replace(",", ".");
    } else {
      // Likely thousand separator: 30,000 → 30000
      s = s.replace(/,/g, "");
    }
  }
  // If only dot, standard parsing works

  const value = parseFloat(s);
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return { value: 0, error: "Inserisci un numero valido" };
  }

  if (value > max) {
    return { value: max, error: `Valore massimo: ${euro(max)}` };
  }

  return { value: Math.max(0, value) };
}
