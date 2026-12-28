import { Metadata } from "next";
import { Calendar, Info, ArrowRight, Wallet, TrendingUp } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import CashflowCalculator from "@/components/cashflow-calculator";

export const metadata: Metadata = {
  title: "Flusso di Cassa Mensile 2027 - Quando Arrivano i Soldi | quantoprendonetto",
  description: "Visualizza mese per mese quando arrivano stipendio, tredicesima e quattordicesima. Pianifica il tuo budget annuale con precisione.",
  keywords: [
    "flusso di cassa stipendio",
    "quando arriva tredicesima",
    "quando arriva quattordicesima",
    "budget mensile stipendio",
    "pianificazione stipendio",
    "calendario stipendi",
  ],
  openGraph: {
    title: "Flusso di Cassa Mensile 2027 - Pianifica il Tuo Budget",
    description: "Visualizza mese per mese quando arrivano stipendio e mensilità aggiuntive.",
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
      name: "Flusso di Cassa",
      item: "https://quantoprendonetto.it/flusso-di-cassa",
    },
  ],
};

export default function FlussoDiCassaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader />

      <main className="cashflow-page">
        {/* Hero Section */}
        <section className="cashflow-hero">
          <div className="cashflow-hero-content">
            <div className="cashflow-hero-badge">
              <Calendar className="w-4 h-4" />
              Pianificazione 2027
            </div>
            <h1>Flusso di Cassa Mensile</h1>
            <p>
              Visualizza quando arrivano i tuoi soldi durante l&apos;anno.
              Pianifica spese, risparmi e investimenti con precisione.
            </p>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="cashflow-section">
          <CashflowCalculator />
        </section>

        {/* When Money Arrives */}
        <section className="cashflow-info-section">
          <div className="cashflow-info-header">
            <Wallet className="w-5 h-5" />
            <h2>Quando Arrivano i Soldi</h2>
          </div>

          <div className="cashflow-timeline">
            <div className="cashflow-timeline-item">
              <div className="cashflow-timeline-month">Ogni mese</div>
              <div className="cashflow-timeline-content">
                <h4>Stipendio mensile</h4>
                <p>
                  Generalmente accreditato tra il 25 e il 30 del mese, o i primi giorni
                  del mese successivo. Verifica con il tuo datore di lavoro.
                </p>
              </div>
            </div>

            <div className="cashflow-timeline-item highlight">
              <div className="cashflow-timeline-month">Dicembre</div>
              <div className="cashflow-timeline-content">
                <h4>Tredicesima</h4>
                <p>
                  Pagata insieme allo stipendio di dicembre o prima di Natale.
                  È una mensilità piena, ma con tassazione leggermente diversa.
                </p>
                <Link href="/tredicesima-netta" className="cashflow-timeline-link">
                  Calcola tredicesima netta <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="cashflow-timeline-item highlight">
              <div className="cashflow-timeline-month">Giugno/Luglio</div>
              <div className="cashflow-timeline-content">
                <h4>Quattordicesima (se prevista)</h4>
                <p>
                  Alcuni CCNL (Commercio, Turismo, Alimentare) prevedono una 14ª mensilità,
                  pagata a giugno o luglio a seconda del contratto.
                </p>
              </div>
            </div>

            <div className="cashflow-timeline-item">
              <div className="cashflow-timeline-month">Giugno-Luglio</div>
              <div className="cashflow-timeline-content">
                <h4>Conguaglio 730</h4>
                <p>
                  Se fai la dichiarazione dei redditi con il 730, il rimborso (o la trattenuta)
                  arriva in busta paga tra giugno e settembre.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Planning Tips */}
        <section className="cashflow-tips-section">
          <h2>Come Pianificare il Budget</h2>

          <div className="cashflow-tips-grid">
            <div className="cashflow-tip-card">
              <TrendingUp className="w-6 h-6" />
              <h3>Ragiona sul mensile base</h3>
              <p>
                Non contare su tredicesima e quattordicesima per le spese fisse mensili.
                Usale per risparmi, spese extra o debiti.
              </p>
            </div>

            <div className="cashflow-tip-card">
              <Wallet className="w-6 h-6" />
              <h3>Riserva per le emergenze</h3>
              <p>
                Accumula 3-6 mesi di spese fisse come fondo emergenza.
                La tredicesima è perfetta per costruirlo.
              </p>
            </div>

            <div className="cashflow-tip-card">
              <Calendar className="w-6 h-6" />
              <h3>Anticipa le scadenze</h3>
              <p>
                IMU (giugno/dicembre), bollo auto, assicurazioni: pianifica
                in anticipo usando le mensilità extra.
              </p>
            </div>
          </div>
        </section>

        {/* 12 vs 13 vs 14 */}
        <section className="cashflow-compare-section">
          <h2>12, 13 o 14 Mensilità?</h2>
          <p>
            A parità di RAL, il numero di mensilità non cambia il netto annuo ma
            solo come è distribuito durante l&apos;anno.
          </p>

          <div className="cashflow-compare-grid">
            <div className="cashflow-compare-card">
              <h3>12 mensilità</h3>
              <ul>
                <li>Stipendio mensile più alto</li>
                <li>Nessuna mensilità extra</li>
                <li>Tipico di alcuni contratti dirigenziali</li>
              </ul>
            </div>

            <div className="cashflow-compare-card">
              <h3>13 mensilità</h3>
              <ul>
                <li>Standard per la maggior parte dei CCNL</li>
                <li>Tredicesima a dicembre</li>
                <li>Metalmeccanico, Chimico, molti altri</li>
              </ul>
            </div>

            <div className="cashflow-compare-card highlight">
              <h3>14 mensilità</h3>
              <ul>
                <li>Commercio, Turismo, Alimentare</li>
                <li>Tredicesima + Quattordicesima</li>
                <li>Stipendio mensile più basso, ma 2 extra</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Info Note */}
        <section className="cashflow-note">
          <Info className="w-5 h-5" />
          <div>
            <h3>Nota sui calcoli</h3>
            <p>
              La tredicesima e quattordicesima hanno una tassazione leggermente diversa
              dallo stipendio ordinario (niente trattamento integrativo). Il grafico
              mostra stime basate su aliquote medie.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cashflow-cta-section">
          <h2>Calcola il tuo stipendio nel dettaglio</h2>
          <p>
            Usa il calcolatore completo per vedere IRPEF, contributi,
            detrazioni e netto preciso.
          </p>
          <Link href="/calcolatore" className="cashflow-main-cta">
            Vai al Calcolatore
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
