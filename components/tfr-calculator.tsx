"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Calculator, Wallet } from "lucide-react";
import Link from "next/link";
import { pct } from "@/lib/salary";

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

  // TFR quota = (RAL / 13.5) - 0.50% employee contribution (art. 2120 c.c.)
  // The 0.50% goes to INPS pension fund guarantee
  const tfrPerAnno = (ralAnnuo / 13.5) * 0.995; // -0.50%
  const tfrLordo = tfrPerAnno * totalAnni;

  // Rivalutazione: 1.5% fixed + 75% of ISTAT (simplified as ~3% average)
  // Applied on prior-year fund, not current-year quota
  const tassoRivalutazione = 0.03;
  let rivalutazioneLorda = 0;
  let fundAtStartOfYear = 0;

  // Calculate revaluation: applies on TFR accumulated up to previous year
  for (let anno = 0; anno < anniServizio; anno++) {
    // Revaluation applies to fund at start of year (not including this year's quota)
    rivalutazioneLorda += fundAtStartOfYear * tassoRivalutazione;
    // Add this year's quota to fund for next year's revaluation
    fundAtStartOfYear += tfrPerAnno;
  }

  // 17% tax on revaluation (imposta sostitutiva, reduces the fund)
  const impostaSuRivalutazione = rivalutazioneLorda * 0.17;
  const rivalutazioneNetta = rivalutazioneLorda - impostaSuRivalutazione;

  const tfrMaturato = tfrLordo + rivalutazioneNetta - anticipoRicevuto;

  // Tassazione separata: applies ONLY to accruals (tfrLordo minus anticipi), NOT to rivalutazione
  // Reference income = accrual base / years * 12
  const tfrTassabile = Math.max(0, tfrLordo - anticipoRicevuto);
  const redditoRiferimento = tfrTassabile / Math.max(totalAnni, 1) * 12;

  // Calculate average tax rate using IRPEF brackets
  let aliquotaMedia: number;

  if (redditoRiferimento <= 15000) {
    aliquotaMedia = 0.23;
  } else if (redditoRiferimento <= 28000) {
    aliquotaMedia = (15000 * 0.23 + (redditoRiferimento - 15000) * 0.25) / redditoRiferimento;
  } else if (redditoRiferimento <= 55000) {
    aliquotaMedia = (15000 * 0.23 + 13000 * 0.25 + (redditoRiferimento - 28000) * 0.33) / redditoRiferimento;
  } else {
    aliquotaMedia = (15000 * 0.23 + 13000 * 0.25 + 27000 * 0.33 + (redditoRiferimento - 55000) * 0.43) / redditoRiferimento;
  }

  // Separate tax applies only to TFR accruals, not revaluation
  const impostaSeparata = tfrTassabile * aliquotaMedia;
  const tfrNetto = tfrMaturato - impostaSeparata;

  return {
    tfrLordo,
    rivalutazione: rivalutazioneNetta, // Net after 17% tax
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
          <h4>Tassazione</h4>

          <div className="tfr-breakdown-row">
            <span>Aliquota media (tassazione separata)</span>
            <strong>{pct(result.impostaMedia)}</strong>
          </div>

          <div className="tfr-breakdown-row">
            <span>Imposta separata su accantonamenti</span>
            <strong>-{formatCurrency((result.tfrLordo - inputs.anticipoRicevuto) * (result.impostaMedia / 100))}</strong>
          </div>

          <p className="tfr-input-hint">
            La rivalutazione è già al netto del 17% di imposta sostitutiva.
          </p>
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
