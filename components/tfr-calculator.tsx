"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Calculator, Wallet } from "lucide-react";
import Link from "next/link";

// TFR Formula: RAL / 13.5 per year of service
// Rivalutazione: ISTAT index + 1.5% fixed (simplified as average ~3% per year)
// Taxation: tassazione separata based on average tax rate of last 5 years or specific formula

interface TfrInputs {
  ralAnnuo: number;
  anniServizio: number;
  mesiServizio: number;
  anticipoRicevuto: number; // any advances already taken
}

interface TfrResult {
  tfrLordo: number;
  rivalutazione: number;
  tfrMaturato: number;
  impostaMedia: number;
  tfrNetto: number;
  perAnno: number;
}

function calculateTfr(inputs: TfrInputs): TfrResult {
  const { ralAnnuo, anniServizio, mesiServizio, anticipoRicevuto } = inputs;

  // Total months
  const totalMesi = anniServizio * 12 + mesiServizio;
  const totalAnni = totalMesi / 12;

  // TFR accrued each year = RAL / 13.5
  // For simplicity, we calculate based on current RAL (in reality it's based on each year's RAL)
  const tfrPerAnno = ralAnnuo / 13.5;
  const tfrLordo = tfrPerAnno * totalAnni;

  // Rivalutazione: average ~3% compounded annually (1.5% fixed + 75% of ISTAT)
  // Using simplified formula for accumulated revaluation
  const tassoRivalutazione = 0.03;
  let rivalutazione = 0;

  // Calculate accumulated revaluation on TFR portions
  for (let anno = 0; anno < anniServizio; anno++) {
    const annoTfr = tfrPerAnno; // TFR accrued that year
    const anniRimanenti = anniServizio - anno - 1; // years remaining to compound
    const fattoreRival = Math.pow(1 + tassoRivalutazione, anniRimanenti) - 1;
    rivalutazione += annoTfr * fattoreRival;
  }

  // Note: No rivalutazione on current year's partial TFR

  const tfrMaturato = tfrLordo + rivalutazione - anticipoRicevuto;

  // Tassazione separata: aliquota media degli ultimi 5 anni
  // Simplified: use average based on RAL converted to taxable income
  // Formula: TFR tassabile / anni servizio * 12 = reddito di riferimento
  // Then apply IRPEF brackets to find aliquota media

  const redditoRiferimento = tfrMaturato / Math.max(totalAnni, 1) * 12;

  // Calculate average tax rate (tassazione separata uses simpler formula)
  let aliquotaMedia: number;

  if (redditoRiferimento <= 15000) {
    aliquotaMedia = 0.23;
  } else if (redditoRiferimento <= 28000) {
    // Weighted average
    aliquotaMedia = (15000 * 0.23 + (redditoRiferimento - 15000) * 0.25) / redditoRiferimento;
  } else if (redditoRiferimento <= 55000) {
    aliquotaMedia = (15000 * 0.23 + 13000 * 0.25 + (redditoRiferimento - 28000) * 0.33) / redditoRiferimento;
  } else {
    aliquotaMedia = (15000 * 0.23 + 13000 * 0.25 + 27000 * 0.33 + (redditoRiferimento - 55000) * 0.43) / redditoRiferimento;
  }

  // The taxation applies on (TFR - 0.50% per year after 2000)
  // Simplified: apply directly to maturato
  const impostaLorda = tfrMaturato * aliquotaMedia;

  // Imposta sostitutiva sulla rivalutazione (17%)
  const impostaSostituiva = rivalutazione * 0.17;

  const impostaTotale = impostaLorda + impostaSostituiva;
  const tfrNetto = tfrMaturato - impostaTotale;

  return {
    tfrLordo,
    rivalutazione,
    tfrMaturato,
    impostaMedia: aliquotaMedia * 100,
    tfrNetto: Math.max(0, tfrNetto),
    perAnno: tfrPerAnno,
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

export function TfrCalculator() {
  const [inputs, setInputs] = useState<TfrInputs>({
    ralAnnuo: 30000,
    anniServizio: 5,
    mesiServizio: 0,
    anticipoRicevuto: 0,
  });

  const result = useMemo(() => calculateTfr(inputs), [inputs]);

  const handleInputChange = useCallback((field: keyof TfrInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  }, []);

  return (
    <div className="tfr-calc">
      {/* Input Section */}
      <div className="tfr-input-section">
        <h3>I tuoi dati</h3>

        <div className="tfr-input-group">
          <label>RAL (Retribuzione Annua Lorda)</label>
          <div className="tfr-input-wrap">
            <span>€</span>
            <input
              type="number"
              value={inputs.ralAnnuo}
              onChange={e => handleInputChange("ralAnnuo", Number(e.target.value))}
              min={0}
              step={1000}
            />
          </div>
        </div>

        <div className="tfr-input-row">
          <div className="tfr-input-group">
            <label>Anni di servizio</label>
            <div className="tfr-input-wrap">
              <input
                type="number"
                value={inputs.anniServizio}
                onChange={e => handleInputChange("anniServizio", Number(e.target.value))}
                min={0}
                max={50}
              />
              <span>anni</span>
            </div>
          </div>

          <div className="tfr-input-group">
            <label>Mesi aggiuntivi</label>
            <div className="tfr-input-wrap">
              <input
                type="number"
                value={inputs.mesiServizio}
                onChange={e => handleInputChange("mesiServizio", Number(e.target.value))}
                min={0}
                max={11}
              />
              <span>mesi</span>
            </div>
          </div>
        </div>

        <div className="tfr-input-group">
          <label>Anticipi già ricevuti</label>
          <div className="tfr-input-wrap">
            <span>€</span>
            <input
              type="number"
              value={inputs.anticipoRicevuto}
              onChange={e => handleInputChange("anticipoRicevuto", Number(e.target.value))}
              min={0}
              step={1000}
            />
          </div>
          <span className="tfr-input-hint">
            Eventuali anticipi TFR già erogati durante il rapporto di lavoro
          </span>
        </div>
      </div>

      {/* Results Section */}
      <div className="tfr-result-section">
        <div className="tfr-result-main">
          <span>TFR netto stimato</span>
          <strong>{formatCurrency(result.tfrNetto)}</strong>
          <p>Importo che riceverai al termine del rapporto</p>
        </div>

        <div className="tfr-result-breakdown">
          <h4>Composizione TFR</h4>

          <div className="tfr-breakdown-row">
            <span>TFR lordo accantonato</span>
            <strong>{formatCurrency(result.tfrLordo)}</strong>
          </div>

          <div className="tfr-breakdown-row">
            <span>Rivalutazione ISTAT stimata</span>
            <strong>+{formatCurrency(result.rivalutazione)}</strong>
          </div>

          {inputs.anticipoRicevuto > 0 && (
            <div className="tfr-breakdown-row negative">
              <span>Anticipi già ricevuti</span>
              <strong>-{formatCurrency(inputs.anticipoRicevuto)}</strong>
            </div>
          )}

          <div className="tfr-breakdown-row total">
            <span>TFR maturato</span>
            <strong>{formatCurrency(result.tfrMaturato)}</strong>
          </div>
        </div>

        <div className="tfr-result-taxes">
          <h4>Tassazione separata</h4>

          <div className="tfr-breakdown-row">
            <span>Aliquota media applicata</span>
            <strong>{result.impostaMedia.toFixed(1)}%</strong>
          </div>

          <div className="tfr-breakdown-row">
            <span>Imposta sul TFR</span>
            <strong>-{formatCurrency(result.tfrMaturato * (result.impostaMedia / 100))}</strong>
          </div>

          <div className="tfr-breakdown-row">
            <span>Imposta rivalutazione (17%)</span>
            <strong>-{formatCurrency(result.rivalutazione * 0.17)}</strong>
          </div>
        </div>

        <div className="tfr-result-annual">
          <Wallet className="w-5 h-5" />
          <div>
            <span>Accantonamento annuo</span>
            <strong>{formatCurrency(result.perAnno)}/anno</strong>
            <p>Con RAL di {formatCurrency(inputs.ralAnnuo)}</p>
          </div>
        </div>

        <Link href="/calcolatore" className="tfr-cta">
          <Calculator className="w-4 h-4" />
          Calcola anche il tuo stipendio netto
        </Link>
      </div>
    </div>
  );
}

export default TfrCalculator;
