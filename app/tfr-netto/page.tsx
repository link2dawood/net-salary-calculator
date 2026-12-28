import { Metadata } from "next";
import { Calculator, Info, TrendingUp, Calendar, Briefcase, AlertTriangle, ArrowRight, FileText } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import TfrCalculator from "@/components/tfr-calculator";

export const metadata: Metadata = {
  title: "Calcolo TFR Netto 2027 - Trattamento di Fine Rapporto | quantoprendonetto",
  description: "Calcola il TFR netto che riceverai alla fine del rapporto di lavoro. Simulazione con rivalutazione ISTAT, tassazione separata e anticipi.",
  keywords: [
    "tfr netto",
    "calcolo tfr",
    "trattamento fine rapporto",
    "liquidazione netta",
    "tfr tassazione",
    "rivalutazione tfr",
    "anticipo tfr",
    "tfr 2027",
  ],
  openGraph: {
    title: "Calcolo TFR Netto 2027 - Trattamento di Fine Rapporto",
    description: "Calcola il TFR netto che riceverai alla fine del rapporto di lavoro con rivalutazione e tassazione separata.",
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
      name: "Calcolo TFR Netto",
      item: "https://quantoprendonetto.it/tfr-netto",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Come si calcola il TFR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Il TFR si calcola dividendo la retribuzione annua lorda per 13,5. Ogni anno si accantona quindi circa il 7,41% della RAL. A questo si aggiunge la rivalutazione annuale (1,5% fisso + 75% dell&apos;indice ISTAT).",
      },
    },
    {
      "@type": "Question",
      name: "Come viene tassato il TFR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Il TFR è soggetto a tassazione separata, non si cumula con gli altri redditi dell&apos;anno. L&apos;aliquota si calcola in base al reddito di riferimento (TFR diviso anni di servizio moltiplicato 12). La rivalutazione è tassata separatamente al 17%.",
      },
    },
    {
      "@type": "Question",
      name: "Posso chiedere un anticipo del TFR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sì, dopo 8 anni di servizio puoi richiedere un anticipo fino al 70% del TFR maturato per spese sanitarie, acquisto prima casa o congedo parentale. L&apos;anticipo riduce l&apos;importo finale e viene tassato separatamente.",
      },
    },
    {
      "@type": "Question",
      name: "Conviene lasciare il TFR in azienda o in un fondo pensione?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Il fondo pensione offre vantaggi fiscali (deducibilità contributi, tassazione finale 9-15% invece di IRPEF) e potenziale rendimento superiore. Il TFR in azienda garantisce la rivalutazione ISTAT. La scelta dipende dall&apos;orizzonte temporale e dalla propensione al rischio.",
      },
    },
  ],
};

export default function TfrNettoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHeader />

      <main className="tfr-page">
        {/* Hero Section */}
        <section className="tfr-hero">
          <div className="tfr-hero-content">
            <div className="tfr-hero-badge">
              <Briefcase className="w-4 h-4" />
              Trattamento di Fine Rapporto 2027
            </div>
            <h1>Calcolo TFR Netto</h1>
            <p>
              Scopri quanto riceverai di liquidazione al termine del rapporto di lavoro.
              Simulazione con rivalutazione ISTAT e tassazione separata.
            </p>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="tfr-calc-section">
          <TfrCalculator />
        </section>

        {/* What is TFR Section */}
        <section className="tfr-info-section">
          <div className="tfr-info-header">
            <Info className="w-5 h-5" />
            <h2>Cos&apos;è il TFR?</h2>
          </div>
          <p>
            Il <strong>Trattamento di Fine Rapporto</strong> (TFR), comunemente chiamato
            &quot;liquidazione&quot;, è una quota della retribuzione che il datore di lavoro
            accantona ogni anno e corrisponde al lavoratore alla cessazione del rapporto.
          </p>

          <div className="tfr-formula-box">
            <h3>Formula di calcolo annuale</h3>
            <div className="tfr-formula">
              TFR annuo = RAL ÷ 13,5
            </div>
            <p>
              Ogni anno si accantona circa il <strong>7,41%</strong> della retribuzione
              annua lorda. A questo si aggiunge la rivalutazione sugli importi
              accantonati negli anni precedenti.
            </p>
          </div>
        </section>

        {/* Rivalutazione Section */}
        <section className="tfr-section">
          <div className="tfr-section-header">
            <TrendingUp className="w-5 h-5" />
            <h2>Rivalutazione del TFR</h2>
          </div>
          <p>
            Il TFR accantonato viene rivalutato annualmente secondo questa formula:
          </p>

          <div className="tfr-rival-formula">
            <strong>1,5% fisso + 75% dell&apos;indice ISTAT</strong>
          </div>

          <p>
            Con un&apos;inflazione media del 2%, la rivalutazione è circa il <strong>3% annuo</strong>.
            Questa rivalutazione è soggetta a un&apos;imposta sostitutiva del 17%.
          </p>

          <div className="tfr-example-box">
            <h4>Esempio</h4>
            <p>
              Con €10.000 di TFR accantonato e inflazione al 2%:
            </p>
            <ul>
              <li>Rivalutazione: 1,5% + (75% × 2%) = 3%</li>
              <li>Importo: €10.000 × 3% = <strong>€300</strong></li>
              <li>Imposta sostitutiva: €300 × 17% = €51</li>
              <li>Rivalutazione netta: <strong>€249</strong></li>
            </ul>
          </div>
        </section>

        {/* Tassazione Section */}
        <section className="tfr-section">
          <div className="tfr-section-header">
            <Calculator className="w-5 h-5" />
            <h2>Tassazione Separata</h2>
          </div>
          <p>
            Il TFR beneficia della <strong>tassazione separata</strong>: non si cumula
            con gli altri redditi dell&apos;anno, quindi non fa aumentare l&apos;aliquota marginale.
          </p>

          <div className="tfr-tax-steps">
            <div className="tfr-tax-step">
              <span className="tfr-step-num">1</span>
              <div>
                <h4>Calcolo reddito di riferimento</h4>
                <p>TFR totale ÷ anni di servizio × 12</p>
              </div>
            </div>
            <div className="tfr-tax-step">
              <span className="tfr-step-num">2</span>
              <div>
                <h4>Determinazione aliquota media</h4>
                <p>Si applicano gli scaglioni IRPEF al reddito di riferimento</p>
              </div>
            </div>
            <div className="tfr-tax-step">
              <span className="tfr-step-num">3</span>
              <div>
                <h4>Applicazione al TFR</h4>
                <p>L&apos;aliquota media si applica al TFR maturato</p>
              </div>
            </div>
          </div>

          <div className="tfr-warning">
            <AlertTriangle className="w-5 h-5" />
            <div>
              <strong>Attenzione</strong>
              <p>
                L&apos;Agenzia delle Entrate ricalcola l&apos;imposta definitiva considerando
                i redditi effettivi degli ultimi 5 anni. La differenza viene comunicata
                con un conguaglio (a debito o a credito) dopo 2-3 anni.
              </p>
            </div>
          </div>
        </section>

        {/* Anticipo TFR Section */}
        <section className="tfr-section">
          <div className="tfr-section-header">
            <Calendar className="w-5 h-5" />
            <h2>Anticipo del TFR</h2>
          </div>
          <p>
            Dopo <strong>8 anni di servizio</strong> continuativo presso lo stesso
            datore di lavoro, puoi richiedere un anticipo fino al 70% del TFR maturato.
          </p>

          <h3>Motivi ammessi</h3>
          <div className="tfr-reasons-grid">
            <div className="tfr-reason">
              <h4>Spese sanitarie</h4>
              <p>Terapie e interventi straordinari per te o i familiari</p>
            </div>
            <div className="tfr-reason">
              <h4>Acquisto prima casa</h4>
              <p>Per te o per i tuoi figli (anche in costruzione)</p>
            </div>
            <div className="tfr-reason">
              <h4>Congedo parentale</h4>
              <p>Per periodi di formazione o congedo</p>
            </div>
          </div>

          <p className="tfr-note">
            L&apos;anticipo viene tassato separatamente come il TFR finale. Riduce
            proporzionalmente l&apos;importo che riceverai alla cessazione del rapporto.
          </p>
        </section>

        {/* TFR vs Fondo Pensione */}
        <section className="tfr-compare-section">
          <h2>TFR in Azienda vs Fondo Pensione</h2>
          <p>
            Puoi scegliere di destinare il TFR a un fondo pensione invece di
            lasciarlo in azienda. Ecco il confronto:
          </p>

          <div className="tfr-compare-grid">
            <div className="tfr-compare-card">
              <h3>TFR in Azienda</h3>
              <ul>
                <li>✓ Rivalutazione garantita (ISTAT)</li>
                <li>✓ Sempre disponibile al termine</li>
                <li>✓ Anticipo dopo 8 anni</li>
                <li>✗ Tassazione IRPEF ordinaria</li>
                <li>✗ Nessun contributo datoriale aggiuntivo</li>
              </ul>
            </div>
            <div className="tfr-compare-card highlight">
              <h3>Fondo Pensione</h3>
              <ul>
                <li>✓ Contributi deducibili (fino €5.164/anno)</li>
                <li>✓ Tassazione 9-15% (non IRPEF)</li>
                <li>✓ Contributo datoriale se previsto</li>
                <li>✗ Vincolato fino a pensionamento</li>
                <li>✗ Rendimento non garantito</li>
              </ul>
            </div>
          </div>

          <div className="tfr-compare-note">
            <FileText className="w-5 h-5" />
            <p>
              La scelta dipende dall&apos;orizzonte temporale e dalla propensione al rischio.
              Per carriere lunghe e stabili, il fondo pensione è generalmente più vantaggioso.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="tfr-cta-section">
          <h2>Calcola anche il tuo stipendio</h2>
          <p>
            Scopri quanto prendi netto ogni mese con il nostro calcolatore
            completo per dipendenti.
          </p>
          <Link href="/calcolatore" className="tfr-main-cta">
            Vai al Calcolatore Stipendio
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
