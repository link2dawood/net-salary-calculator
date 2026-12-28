"use client";

import React, { useState, useMemo } from "react";
import { Plus, Trash2, Trophy, TrendingUp, Wallet } from "lucide-react";
import { calculateSalary } from "@/lib/salary";

interface JobOffer {
  id: string;
  name: string;
  ral: number;
  mensilita: 12 | 13 | 14;
  buoniPasto: number; // monthly value
  welfare: number; // annual value
  bonus: number; // annual bonus
  smartWorking: number; // days per week
}

function createOffer(id: string): JobOffer {
  return {
    id,
    name: `Offerta ${id}`,
    ral: 30000,
    mensilita: 13,
    buoniPasto: 0,
    welfare: 0,
    bonus: 0,
    smartWorking: 0,
  };
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function OfferComparison() {
  const [offers, setOffers] = useState<JobOffer[]>([
    createOffer("A"),
    createOffer("B"),
  ]);

  const addOffer = () => {
    const nextLetter = String.fromCharCode(65 + offers.length); // A, B, C...
    setOffers([...offers, createOffer(nextLetter)]);
  };

  const removeOffer = (id: string) => {
    if (offers.length > 2) {
      setOffers(offers.filter(o => o.id !== id));
    }
  };

  const updateOffer = (id: string, field: keyof JobOffer, value: string | number) => {
    setOffers(offers.map(o =>
      o.id === id ? { ...o, [field]: value } : o
    ));
  };

  // Calculate results for each offer
  const results = useMemo(() => {
    return offers.map(offer => {
      const salaryResult = calculateSalary({
        ral: offer.ral,
        region: "Lombardia",
        months: offer.mensilita,
        apprentice: false,
        permanent: true,
        days: 365,
        children: 0,
        childShare: 1,
        spouse: false,
        relatives: 0,
        includeBonus: true,
        welfare: offer.welfare,
      });

      // Calculate total annual value
      const nettoAnnuo = salaryResult.annualNet;
      const buoniPastoAnnui = offer.buoniPasto * 11; // 11 months (not August typically)
      const totalAnnuo = nettoAnnuo + buoniPastoAnnui + offer.bonus;

      // Smart working savings estimate (transport ~€100/month per day saved)
      const smartWorkingSavings = offer.smartWorking * 100 * 11;
      const totalConRisparmio = totalAnnuo + smartWorkingSavings;

      return {
        offer,
        nettoMensile: salaryResult.monthlyNet,
        nettoAnnuo,
        buoniPastoAnnui,
        totalAnnuo,
        smartWorkingSavings,
        totalConRisparmio,
        irpef: salaryResult.netIrpef,
        contributiInps: salaryResult.inps,
      };
    });
  }, [offers]);

  // Find best offer
  const bestOfferIndex = useMemo(() => {
    let maxTotal = -Infinity;
    let bestIndex = 0;
    results.forEach((r, i) => {
      if (r.totalConRisparmio > maxTotal) {
        maxTotal = r.totalConRisparmio;
        bestIndex = i;
      }
    });
    return bestIndex;
  }, [results]);

  return (
    <div className="offer-comp">
      {/* Offer Cards */}
      <div className="offer-cards" style={{ gridTemplateColumns: `repeat(${offers.length}, 1fr)` }}>
        {offers.map((offer, index) => {
          const result = results[index];
          const isBest = index === bestOfferIndex;

          return (
            <div key={offer.id} className={`offer-card ${isBest ? "best" : ""}`}>
              {isBest && (
                <div className="offer-best-badge">
                  <Trophy className="w-4 h-4" />
                  Più conveniente
                </div>
              )}

              <div className="offer-header">
                <input
                  type="text"
                  value={offer.name}
                  onChange={e => updateOffer(offer.id, "name", e.target.value)}
                  className="offer-name-input"
                />
                {offers.length > 2 && (
                  <button onClick={() => removeOffer(offer.id)} className="offer-remove">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="offer-inputs">
                <div className="offer-input-group">
                  <label>RAL</label>
                  <div className="offer-input-wrap">
                    <span>€</span>
                    <input
                      type="number"
                      value={offer.ral}
                      onChange={e => updateOffer(offer.id, "ral", Number(e.target.value))}
                      min={0}
                      step={1000}
                    />
                  </div>
                </div>

                <div className="offer-input-group">
                  <label>Mensilità</label>
                  <select
                    value={offer.mensilita}
                    onChange={e => updateOffer(offer.id, "mensilita", Number(e.target.value) as 12 | 13 | 14)}
                  >
                    <option value={12}>12 mensilità</option>
                    <option value={13}>13 mensilità</option>
                    <option value={14}>14 mensilità</option>
                  </select>
                </div>

                <div className="offer-input-group">
                  <label>Buoni pasto (€/mese)</label>
                  <div className="offer-input-wrap">
                    <span>€</span>
                    <input
                      type="number"
                      value={offer.buoniPasto}
                      onChange={e => updateOffer(offer.id, "buoniPasto", Number(e.target.value))}
                      min={0}
                      step={10}
                    />
                  </div>
                </div>

                <div className="offer-input-group">
                  <label>Welfare (€/anno)</label>
                  <div className="offer-input-wrap">
                    <span>€</span>
                    <input
                      type="number"
                      value={offer.welfare}
                      onChange={e => updateOffer(offer.id, "welfare", Number(e.target.value))}
                      min={0}
                      step={100}
                    />
                  </div>
                </div>

                <div className="offer-input-group">
                  <label>Bonus annuo</label>
                  <div className="offer-input-wrap">
                    <span>€</span>
                    <input
                      type="number"
                      value={offer.bonus}
                      onChange={e => updateOffer(offer.id, "bonus", Number(e.target.value))}
                      min={0}
                      step={500}
                    />
                  </div>
                </div>

                <div className="offer-input-group">
                  <label>Smart working (gg/sett)</label>
                  <select
                    value={offer.smartWorking}
                    onChange={e => updateOffer(offer.id, "smartWorking", Number(e.target.value))}
                  >
                    <option value={0}>0 giorni</option>
                    <option value={1}>1 giorno</option>
                    <option value={2}>2 giorni</option>
                    <option value={3}>3 giorni</option>
                    <option value={4}>4 giorni</option>
                    <option value={5}>5 giorni (full)</option>
                  </select>
                </div>
              </div>

              <div className="offer-results">
                <div className="offer-result-row">
                  <span>Netto mensile</span>
                  <strong>{formatCurrency(result.nettoMensile)}</strong>
                </div>
                <div className="offer-result-row">
                  <span>Netto annuo</span>
                  <strong>{formatCurrency(result.nettoAnnuo)}</strong>
                </div>
                {result.buoniPastoAnnui > 0 && (
                  <div className="offer-result-row small">
                    <span>+ Buoni pasto</span>
                    <strong>+{formatCurrency(result.buoniPastoAnnui)}</strong>
                  </div>
                )}
                {offer.welfare > 0 && (
                  <div className="offer-result-row small">
                    <span>+ Welfare</span>
                    <strong>+{formatCurrency(offer.welfare)}</strong>
                  </div>
                )}
                {offer.bonus > 0 && (
                  <div className="offer-result-row small">
                    <span>+ Bonus</span>
                    <strong>+{formatCurrency(offer.bonus)}</strong>
                  </div>
                )}
                <div className="offer-result-row total">
                  <span>Totale annuo</span>
                  <strong>{formatCurrency(result.totalAnnuo)}</strong>
                </div>
                {result.smartWorkingSavings > 0 && (
                  <div className="offer-result-row savings">
                    <span>Risparmio smart working</span>
                    <strong>+{formatCurrency(result.smartWorkingSavings)}</strong>
                  </div>
                )}
              </div>

              <div className="offer-total">
                <span>Valore totale stimato</span>
                <strong>{formatCurrency(result.totalConRisparmio)}</strong>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Offer Button */}
      {offers.length < 4 && (
        <button onClick={addOffer} className="offer-add-btn">
          <Plus className="w-4 h-4" />
          Aggiungi offerta
        </button>
      )}

      {/* Summary */}
      {results.length >= 2 && (
        <div className="offer-summary">
          <div className="offer-summary-header">
            <TrendingUp className="w-5 h-5" />
            <h3>Riepilogo Confronto</h3>
          </div>
          <div className="offer-summary-content">
            <p>
              <strong>{results[bestOfferIndex].offer.name}</strong> è la più conveniente con un
              valore totale stimato di <strong>{formatCurrency(results[bestOfferIndex].totalConRisparmio)}</strong>/anno.
            </p>
            {results.length === 2 && (
              <p className="offer-diff">
                Differenza: <strong>{formatCurrency(Math.abs(results[0].totalConRisparmio - results[1].totalConRisparmio))}</strong>/anno
                rispetto a {results[bestOfferIndex === 0 ? 1 : 0].offer.name}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Notes */}
      <div className="offer-notes">
        <Wallet className="w-4 h-4" />
        <p>
          Il risparmio smart working è stimato in ~€100/mese per ogni giorno di lavoro da remoto
          (trasporti, pranzi, ecc.). Il calcolo usa l&apos;aliquota regionale della Lombardia.
        </p>
      </div>
    </div>
  );
}

export default OfferComparison;
