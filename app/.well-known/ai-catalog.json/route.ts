import { NextResponse } from "next/server";

const SITE_URL = "https://quantoprendonetto.it";

export function GET() {
  const catalog = {
    specVersion: "1.0.0",
    host: {
      name: "Quanto Prendo Netto",
      description:
        "Calcolatore stipendio netto italiano: converti RAL in netto mensile e annuale con detrazioni IRPEF, INPS, addizionali regionali e comunali.",
      website: SITE_URL,
      contactEmail: "info@quantoprendonetto.it",
    },
    entries: [
      {
        identifier: `urn:air:quantoprendonetto.it:salary-calculator`,
        type: "text/html",
        url: `${SITE_URL}/calcolatore`,
        displayName: "Calcolatore Stipendio Netto",
        description:
          "Calcola lo stipendio netto da RAL (Retribuzione Annua Lorda) considerando IRPEF 2027, contributi INPS, detrazioni lavoro dipendente, addizionali regionali e comunali.",
        representativeQueries: [
          "Quanto prendo netto con 30000 RAL?",
          "Calcola stipendio netto da lordo Italia",
          "Converti RAL in netto mensile",
          "Quante tasse pago su 40000 euro lordi?",
          "Stipendio netto con figli a carico",
        ],
      },
      {
        identifier: `urn:air:quantoprendonetto.it:inverse-calculator`,
        type: "text/html",
        url: `${SITE_URL}/calcolatore-inverso`,
        displayName: "Calcolatore Inverso (Netto → RAL)",
        description:
          "Calcola quale RAL serve per ottenere un determinato stipendio netto mensile o annuale.",
        representativeQueries: [
          "Quale RAL per 2000 euro netti al mese?",
          "Quanto lordo per 1500 netti?",
          "RAL necessaria per 30000 netti annui",
        ],
      },
      {
        identifier: `urn:air:quantoprendonetto.it:offer-comparison`,
        type: "text/html",
        url: `${SITE_URL}/confronta-offerte`,
        displayName: "Confronta Offerte di Lavoro",
        description:
          "Confronta due o più offerte di lavoro considerando RAL, buoni pasto, welfare, bonus e smart working.",
        representativeQueries: [
          "Confronta due offerte di lavoro",
          "Quale offerta conviene di più?",
          "Confronto RAL con benefit",
        ],
      },
      {
        identifier: `urn:air:quantoprendonetto.it:tfr-calculator`,
        type: "text/html",
        url: `${SITE_URL}/tfr-netto`,
        displayName: "Calcolatore TFR Netto",
        description:
          "Calcola il TFR netto (Trattamento di Fine Rapporto) considerando rivalutazione e tassazione separata.",
        representativeQueries: [
          "Quanto TFR netto prendo?",
          "Calcola liquidazione netta",
          "TFR dopo 5 anni di lavoro",
        ],
      },
      {
        identifier: `urn:air:quantoprendonetto.it:cashflow`,
        type: "text/html",
        url: `${SITE_URL}/flusso-di-cassa`,
        displayName: "Flusso di Cassa Mensile",
        description:
          "Visualizza il flusso di cassa mese per mese con tredicesima e quattordicesima.",
        representativeQueries: [
          "Quando arriva la tredicesima?",
          "Flusso cassa stipendio annuale",
          "Mesi con doppio stipendio",
        ],
      },
      {
        identifier: `urn:air:quantoprendonetto.it:guide-2027`,
        type: "text/html",
        url: `${SITE_URL}/guida-2027`,
        displayName: "Guida IRPEF 2027",
        description:
          "Guida completa alle aliquote IRPEF, scaglioni e detrazioni fiscali per l'anno 2027.",
        representativeQueries: [
          "Aliquote IRPEF 2027",
          "Scaglioni tasse Italia 2027",
          "Come funziona IRPEF",
        ],
      },
      {
        identifier: `urn:air:quantoprendonetto.it:methodology`,
        type: "text/html",
        url: `${SITE_URL}/metodologia-e-fonti`,
        displayName: "Metodologia e Fonti",
        description:
          "Fonti ufficiali, metodologia di calcolo e changelog delle modifiche normative.",
        representativeQueries: [
          "Fonti calcolo stipendio netto",
          "Metodologia calcolatore RAL",
          "Normativa IRPEF riferimento",
        ],
      },
    ],
  };

  return NextResponse.json(catalog, {
    headers: {
      "Content-Type": "application/ai-catalog+json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
