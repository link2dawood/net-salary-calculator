import { NextRequest, NextResponse } from "next/server";

// Content pages that have markdown versions
const MARKDOWN_ROUTES: Record<string, string> = {
  "/": `# Quanto Prendo Netto

Calcolatore stipendio netto italiano per dipendenti, anno fiscale 2027.

Converti la tua RAL (Retribuzione Annua Lorda) in stipendio netto mensile e annuale, con calcolo dettagliato di IRPEF, contributi INPS, detrazioni e addizionali regionali/comunali.

## Strumenti disponibili

- [Calcolatore stipendio netto](/calcolatore) — da RAL a netto
- [Calcolatore inverso](/calcolatore-inverso) — da netto a RAL
- [Confronta offerte](/confronta-offerte) — paragona due offerte di lavoro
- [TFR netto](/tfr-netto) — calcola la liquidazione
- [Flusso di cassa](/flusso-di-cassa) — visualizza entrate mese per mese
- [Tredicesima netta](/tredicesima-netta) — perché la 13ª è più bassa

## Guide

- [Guida IRPEF 2027](/guida-2027)
- [Detrazioni lavoro dipendente](/detrazioni-lavoro-dipendente)
- [Addizionali regionali](/addizionali-regionali)
- [Come leggere la busta paga](/come-leggere-busta-paga)
- [Glossario](/glossario)
- [FAQ](/domande-frequenti)

## Metodologia

Calcoli basati su normativa vigente (L. 199/2025) e proposta manovra 2027.
Vedi [Metodologia e fonti](/metodologia-e-fonti) per dettagli.
`,

  "/calcolatore": `# Calcolatore Stipendio Netto

Inserisci la tua RAL (Retribuzione Annua Lorda) per calcolare lo stipendio netto.

## Input richiesti

- **RAL** — Retribuzione Annua Lorda in euro
- **Regione** — per addizionale regionale
- **Addizionale comunale** — aliquota 0–0.8%
- **Tipo contratto** — indeterminato, determinato, apprendistato
- **Figli a carico** — numero e percentuale

## Output

- Stipendio netto mensile
- Stipendio netto annuale
- Dettaglio contributi INPS
- Dettaglio IRPEF lorda e netta
- Detrazioni applicate
- Addizionali regionali e comunali

Usa il calcolatore interattivo: https://quantoprendonetto.it/calcolatore
`,

  "/guida-2027": `# Guida IRPEF 2027

## Aliquote e scaglioni

| Scaglione | Aliquota |
|-----------|----------|
| Fino a €28.000 | 23% |
| €28.001 – €50.000 | 33% |
| Oltre €50.000 | 43% |

**Nota:** La proposta manovra 2027 (approvata dalla Camera, in attesa del Senato) estende l'aliquota del 33% fino a €55.000.

## Contributi INPS

- Dipendenti standard: 9,19%
- Apprendisti: 5,84%

## Detrazioni lavoro dipendente

Le detrazioni sono progressive e decrescono al crescere del reddito.
Vedi [Detrazioni lavoro dipendente](/detrazioni-lavoro-dipendente) per le formule complete.

## Addizionali

- **Regionale**: varia per regione (0,9% – 3,33%)
- **Comunale**: 0% – 0,8% (inserita dall'utente)

Fonte: Agenzia delle Entrate, L. 199/2025
`,
};

export function middleware(request: NextRequest) {
  const acceptHeader = request.headers.get("accept") || "";
  const pathname = request.nextUrl.pathname;

  // Always add Vary: Accept for cacheable routes
  const response = NextResponse.next();
  response.headers.set("Vary", "Accept");

  // Check if agent is requesting markdown
  if (acceptHeader.includes("text/markdown")) {
    const markdown = MARKDOWN_ROUTES[pathname];

    if (markdown) {
      return new NextResponse(markdown, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Vary": "Accept",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
  }

  return response;
}

export const config = {
  matcher: [
    // Match content pages, skip static files and API routes
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.png$|.*\\.jpg$|api/).*)",
  ],
};
