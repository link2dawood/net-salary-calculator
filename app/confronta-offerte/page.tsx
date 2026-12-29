import { Metadata } from "next";
import { Scale, Info, ArrowRight, Briefcase, CheckCircle } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import OfferComparison from "@/components/offer-comparison";

export const metadata: Metadata = {
  title: "Confronta Offerte di Lavoro 2027 - Calcola il Valore Reale | quantoprendonetto",
  description: "Confronta più offerte di lavoro considerando RAL, buoni pasto, welfare, bonus e smart working. Scopri quale offerta vale di più al netto.",
  keywords: [
    "confronta offerte lavoro",
    "confronto stipendi",
    "quale offerta scegliere",
    "valutare offerta lavoro",
    "ral buoni pasto welfare",
    "confronto ral",
  ],
  openGraph: {
    title: "Confronta Offerte di Lavoro 2027 - Calcola il Valore Reale",
    description: "Confronta più offerte di lavoro considerando tutti i benefit per trovare la più conveniente.",
    type: "website",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://quantoprendonetto.it",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Confronta Offerte",
      item: "https://quantoprendonetto.it/confronta-offerte",
    },
  ],
};

export default function ConfrontaOffertePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader />

      <main className="confronta-page">
        {/* Hero Section */}
        <section className="confronta-hero">
          <div className="confronta-hero-content">
            <div className="confronta-hero-badge">
              <Scale className="w-4 h-4" />
              Strumento di confronto
            </div>
            <h1>Confronta Offerte di Lavoro</h1>
            <p>
              Non guardare solo la RAL: confronta il valore reale di ogni offerta
              considerando benefit, bonus e risparmio da smart working.
            </p>
          </div>
        </section>

        {/* Comparison Tool */}
        <section className="confronta-tool-section">
          <OfferComparison />
        </section>

        {/* What to Consider */}
        <section className="confronta-factors">
          <div className="confronta-factors-header">
            <Briefcase className="w-5 h-5" />
            <h2>Cosa Valutare Oltre la RAL</h2>
          </div>

          <div className="confronta-factors-grid">
            <div className="confronta-factor">
              <h3>Buoni Pasto</h3>
              <p>
                Fino a €10/giorno elettronici (dal 2026) o €4 cartacei sono esenti da tasse.
                Con 220 giorni lavorativi valgono fino a <strong>€2.200/anno</strong> netti.
              </p>
            </div>
            <div className="confronta-factor">
              <h3>Welfare Aziendale</h3>
              <p>
                Importi spendibili per sanità, istruzione, trasporti, sport.
                100% del valore è netto (niente tasse né contributi).
              </p>
            </div>
            <div className="confronta-factor">
              <h3>Bonus e Premi</h3>
              <p>
                I premi di risultato possono essere tassati all&apos;1% fino a €5.000 (2026-2027),
                se legati a obiettivi aziendali misurabili.
              </p>
            </div>
            <div className="confronta-factor">
              <h3>Smart Working</h3>
              <p>
                Ogni giorno da remoto fa risparmiare trasporti e pranzi.
                Stima: <strong>€80-120/mese</strong> per ogni giorno di smart working.
              </p>
            </div>
            <div className="confronta-factor">
              <h3>Fondo Pensione</h3>
              <p>
                Se l&apos;azienda versa al fondo pensione, il contributo è deducibile
                e non entra nel tuo imponibile IRPEF.
              </p>
            </div>
            <div className="confronta-factor">
              <h3>Assicurazione Sanitaria</h3>
              <p>
                Polizze sanitarie aziendali valgono centinaia di euro l&apos;anno
                e non sono tassate se dentro i limiti di legge.
              </p>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="confronta-tips">
          <h2>Consigli per la Negoziazione</h2>

          <div className="confronta-tips-list">
            <div className="confronta-tip">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Chiedi sempre il welfare</h4>
                <p>
                  €1.000 di welfare valgono €1.000 netti. Per ottenere lo stesso
                  in busta paga servirebbero ~€1.400-1.800 di RAL aggiuntiva.
                </p>
              </div>
            </div>
            <div className="confronta-tip">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Valuta le 14 mensilità</h4>
                <p>
                  A parità di RAL, 14 mensilità danno uno stipendio mensile più basso
                  ma due mensilità extra (tredicesima e quattordicesima).
                </p>
              </div>
            </div>
            <div className="confronta-tip">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Considera il CCNL</h4>
                <p>
                  Alcuni contratti prevedono benefit migliori (ferie, permessi, indennità).
                  Il Commercio ha 14 mensilità, il Metalmeccanico ha welfare obbligatorio.
                </p>
              </div>
            </div>
            <div className="confronta-tip">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Non sottovalutare la sede</h4>
                <p>
                  Un&apos;offerta a Milano con 2 giorni di smart working può valere meno
                  di una in provincia con 0 smart working, per via dei costi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Info Note */}
        <section className="confronta-info">
          <Info className="w-5 h-5" />
          <div>
            <h3>Nota sui calcoli</h3>
            <p>
              I calcoli sono stime basate sulle aliquote 2027 (proposta manovra con
              secondo scaglione al 33% fino a €55.000). I valori effettivi possono
              variare in base alla regione di residenza e alla situazione familiare.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="confronta-cta-section">
          <h2>Calcola il dettaglio di ogni offerta</h2>
          <p>
            Usa il calcolatore completo per vedere IRPEF, contributi e detrazioni
            di ogni singola offerta.
          </p>
          <Link href="/calcolatore" className="confronta-main-cta">
            Vai al Calcolatore Completo
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
