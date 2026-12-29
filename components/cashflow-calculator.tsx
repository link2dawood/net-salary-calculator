"use client";

import React, { useState, useMemo } from "react";
import { Calendar, TrendingUp, Wallet } from "lucide-react";
import { calculateSalary } from "@/lib/salary";

const MONTHS = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
];

interface CashflowInputs {
  ral: number;
  mensilita: 12 | 13 | 14;
  region: string;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function CashflowCalculator() {
  const [inputs, setInputs] = useState<CashflowInputs>({
    ral: 30000,
    mensilita: 13,
    region: "Lombardia",
  });

  const result = useMemo(() => {
    const salaryResult = calculateSalary({
      ral: inputs.ral,
      region: inputs.region,
      months: inputs.mensilita,
      apprentice: false,
      permanent: true,
      days: 365,
      children: 0,
      childShare: 1,
      spouse: false,
      relatives: 0,
      includeBonus: true,
      welfare: 0,
    });

    const annualNet = salaryResult.annualNet;

    // Each mensilità payment is annualNet / mensilità
    // The monthly "stipendio" shown is the same as main calculator's monthlyNet
    const monthlyNet = salaryResult.monthlyNet; // = annualNet / mensilità

    // For 13/14 mensilità, the extra payments are equal to monthly net (not separately taxed)
    // This ensures the year sums to exactly annualNet
    const extraPayment = monthlyNet; // tredicesima = annualNet / mensilità

    // Build monthly cashflow - shows when payments arrive
    const months = MONTHS.map((name, index) => {
      let amount = monthlyNet;
      const extras: string[] = [];

      // December: add tredicesima (13th payment)
      if (index === 11 && inputs.mensilita >= 13) {
        amount += extraPayment;
        extras.push("+ Tredicesima");
      }

      // July: add quattordicesima (14th payment, CCNL-dependent)
      if (index === 6 && inputs.mensilita === 14) {
        amount += extraPayment;
        extras.push("+ Quattordicesima");
      }

      return {
        name,
        amount,
        extras,
        isBonus: extras.length > 0,
      };
    });

    // This should now equal annualNet exactly
    const totalYear = months.reduce((sum, m) => sum + m.amount, 0);
    const maxMonth = Math.max(...months.map(m => m.amount));
    const minMonth = Math.min(...months.map(m => m.amount));

    return {
      months,
      monthlyNet,
      tredicesimaNetta: extraPayment, // Now consistent with main calculator
      totalYear,
      maxMonth,
      minMonth,
      annualNet,
    };
  }, [inputs]);

  return (
    <div className="cashflow-calc">
      {/* Input Section */}
      <div className="cashflow-inputs">
        <div className="cashflow-input-group">
          <label>RAL</label>
          <div className="cashflow-input-wrap">
            <span>€</span>
            <input
              type="number"
              value={inputs.ral}
              onChange={e => setInputs(prev => ({ ...prev, ral: Number(e.target.value) }))}
              min={0}
              step={1000}
            />
          </div>
        </div>

        <div className="cashflow-input-group">
          <label>Mensilità</label>
          <div className="cashflow-toggle">
            {[12, 13, 14].map(m => (
              <button
                key={m}
                className={inputs.mensilita === m ? "active" : ""}
                onClick={() => setInputs(prev => ({ ...prev, mensilita: m as 12 | 13 | 14 }))}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="cashflow-input-group">
          <label>Regione</label>
          <select
            value={inputs.region}
            onChange={e => setInputs(prev => ({ ...prev, region: e.target.value }))}
          >
            <option value="Lombardia">Lombardia</option>
            <option value="Lazio">Lazio</option>
            <option value="Piemonte">Piemonte</option>
            <option value="Veneto">Veneto</option>
            <option value="Emilia Romagna">Emilia Romagna</option>
            <option value="Toscana">Toscana</option>
            <option value="Campania">Campania</option>
            <option value="Sicilia">Sicilia</option>
            <option value="Puglia">Puglia</option>
          </select>
        </div>
      </div>

      {/* Chart Section */}
      <div className="cashflow-chart">
        <div className="cashflow-chart-header">
          <h3>Flusso di cassa mensile</h3>
          <div className="cashflow-legend">
            <span className="cashflow-legend-item regular">
              <span className="cashflow-dot"></span>
              Stipendio
            </span>
            {inputs.mensilita >= 13 && (
              <span className="cashflow-legend-item bonus">
                <span className="cashflow-dot"></span>
                Mensilità extra
              </span>
            )}
          </div>
        </div>

        <div className="cashflow-bars">
          {result.months.map((month, index) => {
            const heightPercent = (month.amount / result.maxMonth) * 100;

            return (
              <div key={index} className="cashflow-bar-container">
                <div className="cashflow-bar-wrapper">
                  <div
                    className={`cashflow-bar ${month.isBonus ? "bonus" : ""}`}
                    style={{ height: `${heightPercent}%` }}
                  >
                    {month.isBonus && (
                      <div
                        className="cashflow-bar-bonus"
                        style={{ height: `${((month.amount - result.monthlyNet) / month.amount) * 100}%` }}
                      />
                    )}
                  </div>
                </div>
                <span className="cashflow-bar-label">{month.name.substring(0, 3)}</span>
                <span className="cashflow-bar-value">{formatCurrency(month.amount)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="cashflow-summary">
        <div className="cashflow-summary-item">
          <Wallet className="w-5 h-5" />
          <div>
            <span>Stipendio mensile netto</span>
            <strong>{formatCurrency(result.monthlyNet)}</strong>
          </div>
        </div>

        {inputs.mensilita >= 13 && (
          <div className="cashflow-summary-item">
            <Calendar className="w-5 h-5" />
            <div>
              <span>Tredicesima netta (dicembre)</span>
              <strong>{formatCurrency(result.tredicesimaNetta)}</strong>
            </div>
          </div>
        )}

        {inputs.mensilita === 14 && (
          <div className="cashflow-summary-item">
            <Calendar className="w-5 h-5" />
            <div>
              <span>Quattordicesima netta (luglio)</span>
              <strong>{formatCurrency(result.tredicesimaNetta)}</strong>
            </div>
          </div>
        )}

        <div className="cashflow-summary-item highlight">
          <TrendingUp className="w-5 h-5" />
          <div>
            <span>Totale anno</span>
            <strong>{formatCurrency(result.totalYear)}</strong>
          </div>
        </div>
      </div>

      {/* Key months callout */}
      <div className="cashflow-callout">
        <h4>Mesi da ricordare</h4>
        <ul>
          {inputs.mensilita >= 13 && (
            <li>
              <strong>Dicembre:</strong> stipendio + tredicesima = {formatCurrency(result.monthlyNet + result.tredicesimaNetta)}
            </li>
          )}
          {inputs.mensilita === 14 && (
            <li>
              <strong>Luglio:</strong> stipendio + quattordicesima = {formatCurrency(result.monthlyNet + result.tredicesimaNetta)}
            </li>
          )}
          <li>
            <strong>Giugno:</strong> conguaglio 730 (se fai dichiarazione) - possibile rimborso o trattenuta
          </li>
        </ul>
      </div>
    </div>
  );
}

export default CashflowCalculator;
