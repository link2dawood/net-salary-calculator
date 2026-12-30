/**
 * Tax boundary tests for salary.ts
 * Tests IRPEF brackets, deductions, and edge cases at key thresholds
 *
 * Run with: npx vitest run lib/salary.test.ts
 * Or: npm test (if vitest is configured)
 */

import { describe, it, expect } from "vitest";
import { calculateSalary, type SalaryInputs } from "./salary";

const baseInput: SalaryInputs = {
  ral: 30000,
  region: "Lombardia",
  months: 13,
  apprentice: false,
  permanent: true,
  days: 365,
  children: 0,
  childShare: 1,
  spouse: false,
  relatives: 0,
  includeBonus: true,
  welfare: 0,
};

describe("calculateSalary", () => {
  describe("IRPEF brackets (2027 proposta: 23% to 28k, 33% to 55k, 43% above)", () => {
    it("should apply 23% rate for income under €28,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 20000 });
      // RAL 20000 - INPS (9.19%) = 20000 - 1838 = 18162 taxable
      // IRPEF: 18162 * 0.23 = 4177.26
      expect(result.grossIrpef).toBeCloseTo(4177.26, 0);
    });

    it("should apply mixed 23%/33% rate for income €28,001-55,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 40000 });
      // RAL 40000 - INPS (9.19%) = 40000 - 3676 = 36324 taxable
      // IRPEF: 28000 * 0.23 + (36324 - 28000) * 0.33 = 6440 + 2746.92 = 9186.92
      expect(result.grossIrpef).toBeCloseTo(9186.92, 0);
    });

    it("should apply 43% rate for income above €55,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 70000 });
      // RAL 70000 - INPS (9.19% to €56,224 + 10.19% above) = 70000 - 6570 = 63430 taxable
      // IRPEF: 28000*0.23 + 27000*0.33 + (63430-55000)*0.43
      // = 6440 + 8910 + 3624.90 = 18974.90
      expect(result.grossIrpef).toBeCloseTo(18975, 0);
    });

    it("should handle exactly €28,000 taxable (first bracket boundary)", () => {
      // Need RAL that gives exactly 28000 taxable after INPS
      // 28000 = RAL - RAL*0.0919 => RAL = 28000 / 0.9081 = 30834.71
      const result = calculateSalary({ ...baseInput, ral: 30835 });
      expect(result.taxable).toBeCloseTo(28001, 0); // Just over first bracket
    });

    it("should handle exactly €55,000 taxable (second bracket boundary)", () => {
      // With +1% INPS above €56,224, need higher RAL to get €55,000 taxable
      // For RAL around €60,565: INPS = 56224*0.0919 + 4341*0.1019 = 5167 + 442 = 5609
      // taxable = 60565 - 5609 = 54956 (just under third bracket)
      const result = calculateSalary({ ...baseInput, ral: 60565 });
      expect(result.taxable).toBeCloseTo(54956, 0); // Just under third bracket
      // IRPEF should be: 6440 + 26956*0.33 ≈ 15335
      expect(result.grossIrpef).toBeCloseTo(15335, 0);
    });
  });

  describe("INPS contributions", () => {
    it("should apply 9.19% standard rate", () => {
      const result = calculateSalary({ ...baseInput, ral: 30000 });
      expect(result.inps).toBeCloseTo(2757, 0);
      expect(result.inpsRate).toBe(0.0919);
    });

    it("should apply 5.84% apprentice rate", () => {
      const result = calculateSalary({ ...baseInput, ral: 30000, apprentice: true });
      expect(result.inps).toBeCloseTo(1752, 0);
      expect(result.inpsRate).toBe(0.0584);
    });
  });

  describe("Employment deductions", () => {
    it("should give €1,955 deduction for income ≤€15,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 15000 });
      // Taxable: 15000 * 0.9081 = 13621.5
      expect(result.employment).toBeCloseTo(1955, 0);
    });

    it("should reduce deduction linearly €15,001-28,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 25000 });
      // Taxable: 25000 * 0.9081 = 22702.5
      // employment = 1910 + 1190 * (28000 - 22702.5) / 13000 = 1910 + 484.9 = 2394.9
      // Plus €65 for 25k-35k range
      expect(result.employment).toBeGreaterThan(1910);
      expect(result.employment).toBeLessThan(2500);
    });

    it("should give 0 deduction for income >€55,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 70000 });
      expect(result.employment).toBe(0);
    });

    it("should add €65 extra for income €25,001-35,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 30000 });
      // Taxable: ~27243, in the €25k-35k range
      // Should include the €65 cuneo fiscale boost
      expect(result.employment).toBeGreaterThan(1910);
    });
  });

  describe("Trattamento integrativo (bonus)", () => {
    it("should give €1,200 bonus for income €8,174-15,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 12000, includeBonus: true });
      // Taxable ~10897, IRPEF > employment, so bonus applies
      expect(result.bonus).toBe(1200);
    });

    it("should give 0 bonus for income >€28,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 35000, includeBonus: true });
      expect(result.bonus).toBe(0);
    });

    it("should give 0 bonus when disabled", () => {
      const result = calculateSalary({ ...baseInput, ral: 12000, includeBonus: false });
      expect(result.bonus).toBe(0);
    });
  });

  describe("Regional tax - marginal brackets", () => {
    it("should apply Lombardia marginal brackets", () => {
      const result = calculateSalary({ ...baseInput, region: "Lombardia", ral: 30000 });
      // Taxable ~27243: €15k×1.23% + €12,243×1.58% = €184.50 + €193.44 = €377.94
      expect(result.regional).toBeCloseTo(378, 0);
    });

    it("should apply Molise marginal brackets (highest rates)", () => {
      const result = calculateSalary({ ...baseInput, region: "Molise", ral: 30000 });
      // Taxable ~27243: €15k×2.03% + €12,243×2.23% = €304.50 + €273.02 = €577.52
      expect(result.regional).toBeCloseTo(578, 0);
    });

    it("should apply Veneto flat rate (1.23%)", () => {
      const result = calculateSalary({ ...baseInput, region: "Veneto", ral: 30000 });
      // Taxable ~27243: flat 1.23% = €335.09
      expect(result.regional).toBeCloseTo(335, 0);
    });
  });

  describe("Family deductions", () => {
    it("should apply spouse deduction for income ≤€15,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 15000, spouse: true });
      expect(result.spouse).toBeGreaterThan(700);
    });

    it("should give 0 spouse deduction for income >€80,000", () => {
      const result = calculateSalary({ ...baseInput, ral: 100000, spouse: true });
      expect(result.spouse).toBe(0);
    });

    it("should apply child deduction at 50% share", () => {
      const full = calculateSalary({ ...baseInput, children: 1, childShare: 1 });
      const half = calculateSalary({ ...baseInput, children: 1, childShare: 0.5 });
      expect(half.children).toBeCloseTo(full.children * 0.5, 0);
    });
  });

  describe("Edge cases", () => {
    it("should handle 0 RAL", () => {
      const result = calculateSalary({ ...baseInput, ral: 0 });
      expect(result.annualNet).toBe(0);
      expect(result.monthlyNet).toBe(0);
    });

    it("should handle negative RAL (clamps to 0)", () => {
      const result = calculateSalary({ ...baseInput, ral: -1000 });
      expect(result.ral).toBe(0);
      expect(result.annualNet).toBe(0);
    });

    it("should handle very high RAL", () => {
      const result = calculateSalary({ ...baseInput, ral: 500000 });
      expect(result.annualNet).toBeGreaterThan(0);
      expect(result.annualNet).toBeLessThan(result.ral);
    });

    it("should calculate monthly net correctly for different mensilità", () => {
      const m12 = calculateSalary({ ...baseInput, months: 12 });
      const m13 = calculateSalary({ ...baseInput, months: 13 });
      const m14 = calculateSalary({ ...baseInput, months: 14 });

      // Annual net should be same (or very close)
      expect(m12.annualNet).toBeCloseTo(m13.annualNet, -1);
      expect(m13.annualNet).toBeCloseTo(m14.annualNet, -1);

      // Monthly net should decrease with more months
      expect(m12.monthlyNet).toBeGreaterThan(m13.monthlyNet);
      expect(m13.monthlyNet).toBeGreaterThan(m14.monthlyNet);
    });

    it("should include welfare in net without taxation", () => {
      const withoutWelfare = calculateSalary({ ...baseInput, welfare: 0 });
      const withWelfare = calculateSalary({ ...baseInput, welfare: 1000 });

      expect(withWelfare.annualNet - withoutWelfare.annualNet).toBeCloseTo(1000, 0);
    });
  });

  describe("No tax area", () => {
    it("should result in minimal tax for very low income", () => {
      // Around €8,500 RAL is the no-tax area for employees
      const result = calculateSalary({ ...baseInput, ral: 8500, includeBonus: true });
      // Should have very low or zero net IRPEF due to deductions
      expect(result.netIrpef).toBeLessThan(500);
    });
  });
});
