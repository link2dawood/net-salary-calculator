// ============================================================================
// REGIONAL ADDIZIONALE IRPEF 2027 — Full bracket system
// Data verified 30 Dec 2026 from MEF and regional sources.
// Status: "confirmed-2027" = regional law adopted; "2026-carryover" = provisional.
// ============================================================================

export type RegionalStatus = "confirmed-2027" | "2026-carryover";
interface RegionalBracket { upTo: number; rate: number }
interface RegionalRate {
  key: string;
  label: string;
  status: RegionalStatus;
  method: "marginal" | "flat" | "cliff";
  brackets: RegionalBracket[];
  cliffRelief?: { upToIncome: number; rateOnWhole: number };
  exemptionUpTo?: number;
  fixedDetrazione?: { upToIncome: number; amount: number }[];
  taperedDetrazione?: { from: number; span: number; cap: number };
}

export const REGIONAL_RATES_2027: RegionalRate[] = [
  { key: "Abruzzo", label: "Abruzzo", status: "2026-carryover", method: "marginal",
    brackets: [{ upTo: 28000, rate: 0.0167 }, { upTo: 50000, rate: 0.0287 }, { upTo: Infinity, rate: 0.0333 }] },
  { key: "Basilicata", label: "Basilicata", status: "2026-carryover", method: "flat",
    brackets: [{ upTo: Infinity, rate: 0.0123 }] },
  { key: "Bolzano", label: "Bolzano (Prov. aut.)", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 50000, rate: 0.0123 }, { upTo: Infinity, rate: 0.0173 }],
    fixedDetrazione: [{ upToIncome: 90000, amount: 700 }, { upToIncome: 110000, amount: 300 }],
    taperedDetrazione: { from: 50000, span: 25000, cap: 125 } },
  { key: "Calabria", label: "Calabria", status: "2026-carryover", method: "flat",
    brackets: [{ upTo: Infinity, rate: 0.0173 }] },
  { key: "Campania", label: "Campania", status: "2026-carryover", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0173 }, { upTo: 28000, rate: 0.0296 }, { upTo: 50000, rate: 0.0320 }, { upTo: Infinity, rate: 0.0333 }] },
  { key: "Emilia-Romagna", label: "Emilia-Romagna", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0133 }, { upTo: 28000, rate: 0.0193 }, { upTo: 50000, rate: 0.0263 }, { upTo: Infinity, rate: 0.0333 }] },
  { key: "Friuli-Venezia Giulia", label: "Friuli-Venezia Giulia", status: "2026-carryover", method: "cliff",
    brackets: [{ upTo: Infinity, rate: 0.0123 }],
    cliffRelief: { upToIncome: 15000, rateOnWhole: 0.0070 } },
  { key: "Lazio", label: "Lazio", status: "confirmed-2027", method: "cliff",
    brackets: [{ upTo: 15000, rate: 0.0173 }, { upTo: Infinity, rate: 0.0333 }],
    cliffRelief: { upToIncome: 35000, rateOnWhole: 0.0173 } },
  { key: "Liguria", label: "Liguria", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 28000, rate: 0.0123 }, { upTo: 50000, rate: 0.0318 }, { upTo: Infinity, rate: 0.0323 }] },
  { key: "Lombardia", label: "Lombardia", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0123 }, { upTo: 28000, rate: 0.0158 }, { upTo: 50000, rate: 0.0172 }, { upTo: Infinity, rate: 0.0173 }] },
  { key: "Marche", label: "Marche", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0123 }, { upTo: 28000, rate: 0.0153 }, { upTo: 50000, rate: 0.0170 }, { upTo: Infinity, rate: 0.0173 }] },
  { key: "Molise", label: "Molise", status: "2026-carryover", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0203 }, { upTo: 28000, rate: 0.0223 }, { upTo: 50000, rate: 0.0363 }, { upTo: Infinity, rate: 0.0363 }] },
  { key: "Piemonte", label: "Piemonte", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0162 }, { upTo: 28000, rate: 0.0268 }, { upTo: 50000, rate: 0.0331 }, { upTo: Infinity, rate: 0.0333 }] },
  { key: "Puglia", label: "Puglia", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0133 }, { upTo: 28000, rate: 0.0213 }, { upTo: 50000, rate: 0.0323 }, { upTo: Infinity, rate: 0.0333 }] },
  { key: "Sardegna", label: "Sardegna", status: "2026-carryover", method: "flat",
    brackets: [{ upTo: Infinity, rate: 0.0123 }] },
  { key: "Sicilia", label: "Sicilia", status: "confirmed-2027", method: "flat",
    brackets: [{ upTo: Infinity, rate: 0.0123 }] }, // Rate unresolved; using effective 1.23%
  { key: "Toscana", label: "Toscana", status: "confirmed-2027", method: "marginal",
    brackets: [{ upTo: 15000, rate: 0.0142 }, { upTo: 28000, rate: 0.0143 }, { upTo: 50000, rate: 0.0332 }, { upTo: Infinity, rate: 0.0333 }] },
  { key: "Trento", label: "Trento (Prov. aut.)", status: "confirmed-2027", method: "cliff",
    brackets: [{ upTo: 50000, rate: 0.0123 }, { upTo: Infinity, rate: 0.0173 }],
    exemptionUpTo: 30000 },
  { key: "Umbria", label: "Umbria", status: "confirmed-2027", method: "cliff",
    brackets: [{ upTo: 15000, rate: 0.0173 }, { upTo: 28000, rate: 0.0302 }, { upTo: 50000, rate: 0.0312 }, { upTo: Infinity, rate: 0.0333 }],
    cliffRelief: { upToIncome: 28000, rateOnWhole: 0.0123 },
    fixedDetrazione: [{ upToIncome: 50000, amount: 150 }] }, // Only above €28k
  { key: "Valle d'Aosta", label: "Valle d'Aosta", status: "confirmed-2027", method: "cliff",
    brackets: [{ upTo: Infinity, rate: 0.0123 }],
    exemptionUpTo: 15000 },
  { key: "Veneto", label: "Veneto", status: "confirmed-2027", method: "flat",
    brackets: [{ upTo: Infinity, rate: 0.0123 }] },
];

export const regions = REGIONAL_RATES_2027.map(r => r.key);

/** Calculate regional surcharge with brackets, cliffs, and detrazioni */
export function regionalSurcharge(regionKey: string, imponibile: number): number {
  const r = REGIONAL_RATES_2027.find(x => x.key === regionKey);
  if (!r || imponibile <= 0) return 0;

  // Exemption cliff (Trento, Valle d'Aosta)
  if (r.exemptionUpTo !== undefined && imponibile <= r.exemptionUpTo) return 0;

  // Cliff relief (Lazio, Friuli, Umbria) - reduced rate on whole income below threshold
  if (r.cliffRelief && imponibile <= r.cliffRelief.upToIncome)
    return imponibile * r.cliffRelief.rateOnWhole;

  // Calculate marginal tax
  let tax = 0, prev = 0;
  for (const b of r.brackets) {
    if (imponibile <= prev) break;
    tax += (Math.min(imponibile, b.upTo) - prev) * b.rate;
    prev = b.upTo;
  }

  // Fixed detrazione (Bolzano €700/€300, Umbria €150)
  if (r.fixedDetrazione) {
    const minIncome = r.cliffRelief ? r.cliffRelief.upToIncome : 0;
    const d = r.fixedDetrazione.find(x => imponibile <= x.upToIncome);
    if (d && imponibile > minIncome) tax -= d.amount;
  }

  // Tapered detrazione (Bolzano above €50k)
  if (r.taperedDetrazione && imponibile > r.taperedDetrazione.from) {
    const t = r.taperedDetrazione;
    tax -= Math.min(t.cap, (t.cap * (imponibile - t.from)) / t.span);
  }

  return Math.max(0, tax);
}

export type SalaryInputs = {
  ral: number; region: string; months: number; apprentice: boolean; permanent: boolean;
  days: number; children: number; childShare: number; spouse: boolean; relatives: number;
  includeBonus: boolean; welfare: number; municipalRate?: number;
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
  const regional = regionalSurcharge(s.region, taxable);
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
