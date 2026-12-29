"use client";

import { useState, useMemo } from "react";
import { euro, pct } from "@/lib/salary";
import { Calculator } from "lucide-react";

export function TredicesimCalculator() {
  const [ral, setRal] = useState(30000);
  const [apprentice, setApprentice] = useState(false);

  const result = useMemo(() => {
    const lordoMensile = ral / 13;
    const inpsRate = apprentice ? 0.0584 : 0.0919;
    const inps = lordoMensile * inpsRate;
    const imponibile = lordoMensile - inps;

    // Simplified IRPEF calculation (marginal rate based on annual income)
    const annualTaxable = ral * (1 - inpsRate);
    let marginalRate = 0.23;
    if (annualTaxable > 55000) marginalRate = 0.43;
    else if (annualTaxable > 28000) marginalRate = 0.33;

    const irpef = imponibile * marginalRate;

    // Regional addizionale (average estimate ~1.7%)
    const regional = imponibile * 0.017;

    const netto = lordoMensile - inps - irpef - regional;
    const percentuale = netto / lordoMensile * 100;

    return {
      lordoMensile,
      inps,
      imponibile,
      irpef,
      regional,
      netto,
      percentuale,
      marginalRate: Math.round(marginalRate * 100),
    };
  }, [ral, apprentice]);

  return (
    <div className="tredicesima-calc">
      <div className="tredicesima-calc-inputs">
        <div className="tredicesima-input-group">
          <label htmlFor="tred-ral">RAL annua</label>
          <div className="tredicesima-input-wrap">
            <span>€</span>
            <input
              id="tred-ral"
              type="number"
              min="0"
              step="1000"
              value={ral}
              onChange={(e) => setRal(Math.max(0, +e.target.value))}
            />
          </div>
        </div>
        <div className="tredicesima-input-group">
          <label>Apprendistato</label>
          <div className="tredicesima-toggle">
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

      <div className="tredicesima-calc-result">
        <div className="tredicesima-result-main">
          <Calculator className="size-5" />
          <div>
            <span>Tredicesima netta stimata</span>
            <strong>{euro(result.netto)}</strong>
          </div>
        </div>
        <div className="tredicesima-result-detail">
          <div className="tredicesima-detail-row">
            <span>Lordo tredicesima</span>
            <span>{euro(result.lordoMensile)}</span>
          </div>
          <div className="tredicesima-detail-row">
            <span>INPS ({apprentice ? "5,84%" : "9,19%"})</span>
            <span>−{euro(result.inps)}</span>
          </div>
          <div className="tredicesima-detail-row">
            <span>IRPEF ({pct(result.marginalRate, 0)})</span>
            <span>−{euro(result.irpef)}</span>
          </div>
          <div className="tredicesima-detail-row">
            <span>Addizionale regionale (~1,7%)</span>
            <span>−{euro(result.regional)}</span>
          </div>
          <div className="tredicesima-detail-row tredicesima-detail-total">
            <span>Netto ({pct(result.percentuale)} del lordo)</span>
            <strong>{euro(result.netto)}</strong>
          </div>
        </div>
        <p className="tredicesima-calc-note">
          Stima semplificata. Il calcolo esatto dipende dal reddito complessivo e dalla regione.
        </p>
      </div>
    </div>
  );
}
