import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { InverseCalculator } from "@/components/inverse-calculator";
import { ArrowLeftRight, AlertCircle, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Da netto a RAL: calcolatore inverso 2027",
  description: "Quanto RAL serve per il netto che desideri nel 2027? Calcola gratis la RAL necessaria per il tuo obiettivo mensile, con IRPEF, INPS e detrazioni incluse.",
  alternates: { canonical: "/calcolatore-inverso" },
  openGraph: {
    title: "Da netto a RAL: calcolatore inverso 2027 | Quanto Prendo Netto",
    description: "Quanto RAL serve per il netto che desideri? Calcola la RAL necessaria per il tuo obiettivo mensile.",
  },
};

const useCases = [
  {
    title: "Negoziare lo stipendio",
    description: "Sai quanto vuoi guadagnare netto: scopri quale RAL chiedere per ottenerlo.",
  },
  {
    title: "Confrontare offerte",
    description: "Due offerte con netti simili ma RAL diverse? Verifica quale conviene davvero.",
  },
  {
    title: "Pianificare un aumento",
    description: "Vuoi 200 € netti in più al mese? Scopri quanta RAL aggiuntiva serve.",
  },
];

export default function CalcolatoreInversoPage() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Calcolatore inverso", url: "https://quantoprendonetto.it/calcolatore-inverso" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Da netto a lordo</p>
            <h1>Da netto desiderato a RAL</h1>
            <p className="quick-answer">
              Vuoi sapere quanta RAL ti serve per guadagnare 2.000 € netti al mese?
              Il calcolatore inverso trova la RAL necessaria, tenendo conto di INPS, IRPEF,
              detrazioni e addizionali.
            </p>
          </div>

          {/* Calculator */}
          <div className="inverse-section">
            <div className="inverse-section-header">
              <ArrowLeftRight className="size-6 text-coral" />
              <h2>Calcola la RAL necessaria</h2>
            </div>
            <InverseCalculator />
          </div>

          {/* Use cases */}
          <div className="inverse-use-cases">
            <h2>Quando usarlo</h2>
            <div className="inverse-use-cases-grid">
              {useCases.map((uc) => (
                <div key={uc.title} className="inverse-use-case">
                  <h3>{uc.title}</h3>
                  <p>{uc.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Aliquota marginale */}
          <div className="inverse-info-section">
            <div className="inverse-info-header">
              <TrendingUp className="size-6 text-coral" />
              <h2>L&apos;effetto dell&apos;aliquota marginale</h2>
            </div>
            <p>
              Non tutto l&apos;aumento lordo diventa netto: all&apos;aumentare della RAL,
              l&apos;aliquota marginale cresce e le detrazioni diminuiscono. Per questo
              1.000 € lordi in più possono valere solo 550-700 € netti, a seconda della fascia.
            </p>
            <div className="inverse-marginal-table">
              <div className="inverse-marginal-row">
                <span>RAL fino a 28.000 €</span>
                <strong>~77% del lordo in più resta netto</strong>
              </div>
              <div className="inverse-marginal-row">
                <span>RAL 28.000 – 50.000 €</span>
                <strong>~62% del lordo in più resta netto</strong>
              </div>
              <div className="inverse-marginal-row">
                <span>RAL oltre 55.000 €</span>
                <strong>~55% del lordo in più resta netto</strong>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="metodologia-alert metodologia-alert-warning">
            <div className="metodologia-alert-icon">
              <AlertCircle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Stima indicativa</h2>
              <p>
                Il calcolo usa le stesse ipotesi del calcolatore principale
                (dipendente a tempo indeterminato, intero anno, senza familiari).
                Il netto reale dipende da CCNL, comune, altri redditi e voci variabili.
              </p>
              <p style={{ marginTop: ".5rem" }}>
                Vedi la <Link href="/metodologia-e-fonti">metodologia</Link> per i dettagli.
              </p>
            </div>
          </div>

          <div className="guide-warning">
            <div>
              <p>Calcolo classico</p>
              <h2>Hai già la RAL? Calcola il netto.</h2>
            </div>
            <Link href="/calcolatore">Dal lordo al netto</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore RAL→Netto</Link>
              <Link href="/esempi-ral">Esempi RAL</Link>
              <Link href="/confronto-offerte">Confronto offerte</Link>
              <Link href="/domande-frequenti#categoria-12">FAQ Calcolatore</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
