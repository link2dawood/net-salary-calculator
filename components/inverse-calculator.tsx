"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { calculateSalary, euro, pct, regions, type SalaryInputs } from "@/lib/salary";
import { ArrowRight, TrendingUp, AlertTriangle } from "lucide-react";

// Binary search to find RAL that produces target net
function findRalForNet(targetNet: number, baseInputs: Omit<SalaryInputs, "ral">): number {
  let low = 0;
  let high = 500000;
  let iterations = 0;
  const maxIterations = 50;

  while (high - low > 10 && iterations < maxIterations) {
    const mid = (low + high) / 2;
    const result = calculateSalary({ ...baseInputs, ral: mid });

    if (result.annualNet < targetNet) {
      low = mid;
    } else {
      high = mid;
    }
    iterations++;
  }

  return Math.round((low + high) / 2);
}

export function InverseCalculator() {
  const [nettoMensile, setNettoMensile] = useState(2000);
  const [nettoInput, setNettoInput] = useState("2000");
  const [months, setMonths] = useState(13);
  const [region, setRegion] = useState("Lombardia");
  const [apprentice, setApprentice] = useState(false);

  // Validate and clamp on blur, not per-keystroke
  const handleNettoBlur = () => {
    const value = parseFloat(nettoInput) || 0;
    const clamped = Math.max(500, Math.min(20000, value));
    setNettoMensile(clamped);
    setNettoInput(String(clamped));
  };

  const result = useMemo(() => {
    const targetNetAnnual = nettoMensile * months;

    const baseInputs: Omit<SalaryInputs, "ral"> = {
      region,
      months,
      apprentice,
      permanent: true,
      days: 365,
      children: 0,
      childShare: 1,
      spouse: false,
      relatives: 0,
      includeBonus: true,
      welfare: 0,
    };

    const ralNeeded = findRalForNet(targetNetAnnual, baseInputs);
    const verification = calculateSalary({ ...baseInputs, ral: ralNeeded });

    // Calculate marginal rate (how much of next 1000€ you keep)
    const ralPlus1000 = calculateSalary({ ...baseInputs, ral: ralNeeded + 1000 });
    const marginalKeepRate = Math.round((ralPlus1000.annualNet - verification.annualNet) / 1000 * 100);

    return {
      ralNeeded,
      actualNetAnnual: verification.annualNet,
      actualNetMonthly: verification.monthlyNet,
      difference: verification.annualNet - targetNetAnnual,
      inps: verification.inps,
      irpef: verification.netIrpef,
      regional: verification.regional,
      detrazioni: verification.deductions,
      bonus: verification.bonus,
      marginalKeepRate,
    };
  }, [nettoMensile, months, region, apprentice]);

  return (
    <div className="inverse-calc">
      <div className="inverse-calc-inputs">
        <div className="inverse-input-section">
          <h3>Quanto vuoi guadagnare?</h3>
          <div className="inverse-input-group">
            <label htmlFor="inv-netto">Netto mensile desiderato</label>
            <div className="inverse-input-wrap">
              <span>€</span>
              <input
                id="inv-netto"
                type="text"
                inputMode="decimal"
                value={nettoInput}
                onChange={(e) => setNettoInput(e.target.value)}
                onBlur={handleNettoBlur}
                placeholder="es. 2000"
              />
            </div>
            <span className="inverse-input-hint">Min €500, max €20.000</span>
          </div>

          <div className="inverse-input-group">
            <label>Mensilità</label>
            <div className="inverse-toggle">
              {[12, 13, 14].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={months === m ? "active" : ""}
                  onClick={() => setMonths(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="inverse-input-group">
            <label htmlFor="inv-region">Regione</label>
            <select
              id="inv-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            >
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="inverse-input-group">
            <label>Apprendistato</label>
            <div className="inverse-toggle">
              <button
                type="button"
                className={!apprentice ? "active" : ""}
                onClick={() => setApprentice(false)}
              >
                No
              </button>
              <button
                type="button"
                className={apprentice ? "active" : ""}
                onClick={() => setApprentice(true)}
              >
                Sì
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="inverse-calc-result">
        <div className="inverse-result-main">
          <span>RAL necessaria</span>
          <strong>{euro(result.ralNeeded)}</strong>
          <p>per ottenere ~{euro(nettoMensile)}/mese su {months} mensilità</p>
        </div>

        <div className="inverse-result-verify">
          <div className="inverse-verify-row">
            <span>Netto annuo risultante</span>
            <span>{euro(result.actualNetAnnual)}</span>
          </div>
          <div className="inverse-verify-row">
            <span>Netto mensile effettivo</span>
            <strong>{euro(result.actualNetMonthly)}</strong>
          </div>
        </div>

        <div className="inverse-result-breakdown">
          <h4>Dettaglio trattenute annue</h4>
          <div className="inverse-breakdown-row">
            <span>Contributi INPS</span>
            <span>−{euro(result.inps)}</span>
          </div>
          <div className="inverse-breakdown-row">
            <span>IRPEF netta</span>
            <span>−{euro(result.irpef)}</span>
          </div>
          <div className="inverse-breakdown-row">
            <span>Addizionale regionale</span>
            <span>−{euro(result.regional)}</span>
          </div>
          <div className="inverse-breakdown-row">
            <span>Detrazioni applicate</span>
            <span>+{euro(result.detrazioni)}</span>
          </div>
          {result.bonus > 0 && (
            <div className="inverse-breakdown-row">
              <span>Trattamento integrativo</span>
              <span>+{euro(result.bonus)}</span>
            </div>
          )}
        </div>

        <div className="inverse-marginal">
          <TrendingUp className="size-5" />
          <div>
            <span>Aliquota marginale</span>
            <strong>{pct(100 - result.marginalKeepRate, 0)}</strong>
            <p>Di 1.000 € lordi in più, ne tieni ~{euro(result.marginalKeepRate * 10)} netti</p>
          </div>
        </div>

        {result.ralNeeded > 50000 && (
          <div className="inverse-warning">
            <AlertTriangle className="size-4" />
            <span>
              Sopra i 50.000 € l&apos;aliquota marginale è alta: valuta benefit non tassati.
            </span>
          </div>
        )}

        <Link href={`/calcolatore?ral=${result.ralNeeded}`} className="inverse-cta">
          <span>Verifica nel calcolatore completo</span>
          <ArrowRight className="size-5" />
        </Link>
      </div>
    </div>
  );
}
