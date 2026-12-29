import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { TredicesimCalculator } from "@/components/tredicesima-calculator";
import { Gift, AlertCircle, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Calcolo tredicesima netta 2027",
  description: "Calcola la tredicesima netta dalla RAL: contributi, IRPEF senza detrazioni e importo stimato in busta paga, spiegato con esempi e regole aggiornate.",
  alternates: { canonical: "/tredicesima-netta" },
  openGraph: {
    title: "Calcolo tredicesima netta 2027 | Quanto Prendo Netto",
    description: "Calcola la tredicesima netta dalla RAL: contributi, IRPEF senza detrazioni e importo stimato in busta paga.",
  },
};

const faqs = [
  {
    q: "La tredicesima è tassata di più?",
    a: "No, le aliquote IRPEF sono le stesse. Sembra più tassata perché le detrazioni per lavoro dipendente sono già state distribuite sulle 12 mensilità ordinarie e non si applicano alla tredicesima."
  },
  {
    q: "Quando viene pagata la tredicesima?",
    a: "Di solito a dicembre, insieme all'ultima busta paga dell'anno o poco prima delle festività natalizie. Il CCNL può prevedere date specifiche."
  },
  {
    q: "La quattordicesima funziona allo stesso modo?",
    a: "Sì, la quattordicesima (se prevista dal CCNL) segue le stesse regole fiscali: INPS + IRPEF senza detrazioni. Viene solitamente pagata a giugno o luglio."
  },
  {
    q: "Perché il netto della tredicesima è più basso del mese ordinario?",
    a: "Perché in un mese ordinario le detrazioni riducono l'IRPEF. Sulla tredicesima le detrazioni non si applicano, quindi l'IRPEF pesa di più sul netto."
  },
];

export default function TredicesimaPage() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Tredicesima netta", url: "https://quantoprendonetto.it/tredicesima-netta" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Mensilità aggiuntive</p>
            <h1>Calcolo tredicesima netta</h1>
            <p className="quick-answer">
              La tredicesima netta è circa il <strong>68-75%</strong> del lordo mensile,
              perché le detrazioni per lavoro dipendente non si applicano.
              Con una RAL di 30.000 €, la tredicesima netta è circa 1.578 € invece dei ~1.814 €
              di un mese ordinario.
            </p>
          </div>

          {/* Mini calculator */}
          <div className="tredicesima-calc-section">
            <div className="tredicesima-calc-header">
              <Gift className="size-6 text-coral" />
              <h2>Calcola la tua tredicesima</h2>
            </div>
            <TredicesimCalculator />
          </div>

          {/* Come si calcola */}
          <div className="tredicesima-section">
            <h2>Come si calcola la tredicesima netta</h2>
            <div className="tredicesima-steps">
              <div className="tredicesima-step">
                <span className="step-num">1</span>
                <div>
                  <h3>Lordo mensile</h3>
                  <p>RAL ÷ 13 = lordo della tredicesima</p>
                </div>
              </div>
              <div className="tredicesima-step">
                <span className="step-num">2</span>
                <div>
                  <h3>Contributi INPS</h3>
                  <p>−9,19% (o 5,84% apprendisti) del lordo</p>
                </div>
              </div>
              <div className="tredicesima-step">
                <span className="step-num">3</span>
                <div>
                  <h3>IRPEF lorda</h3>
                  <p>Aliquota marginale sul lordo − INPS (senza detrazioni)</p>
                </div>
              </div>
              <div className="tredicesima-step">
                <span className="step-num">4</span>
                <div>
                  <h3>Addizionali</h3>
                  <p>Quota mensile di regionale + comunale</p>
                </div>
              </div>
            </div>
          </div>

          {/* Perché sembra più tassata */}
          <div className="metodologia-alert metodologia-alert-info">
            <div className="metodologia-alert-icon">
              <HelpCircle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Perché la tredicesima sembra più tassata?</h2>
              <p>
                Le <Link href="/detrazioni-lavoro-dipendente">detrazioni per lavoro dipendente</Link>
                {" "}sono calcolate sull&apos;intero anno e distribuite sulle 12 mensilità ordinarie.
                La tredicesima (e la quattordicesima) non ricevono quote di detrazioni,
                quindi l&apos;IRPEF non viene abbattuta e il netto risulta proporzionalmente più basso.
              </p>
              <p style={{ marginTop: ".5rem" }}>
                Non è una tassazione maggiore: è la stessa aliquota, ma senza lo sconto delle detrazioni.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="tredicesima-section">
            <h2>Domande frequenti</h2>
            <div className="tredicesima-faq-grid">
              {faqs.map((faq) => (
                <div key={faq.q} className="tredicesima-faq-card">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Nota */}
          <div className="metodologia-alert metodologia-alert-warning">
            <div className="metodologia-alert-icon">
              <AlertCircle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Stima indicativa</h2>
              <p>
                Il calcolo è semplificato: il netto reale della tredicesima dipende dal CCNL,
                dalla situazione fiscale complessiva e dal conguaglio di fine anno.
                Per il calcolo completo, usa il{" "}
                <Link href="/calcolatore">calcolatore principale</Link> con 13 o 14 mensilità.
              </p>
            </div>
          </div>

          <div className="guide-warning">
            <div>
              <p>Calcolo completo</p>
              <h2>Includi la tredicesima nel calcolo annuale.</h2>
            </div>
            <Link href="/calcolatore">Calcolatore completo</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/esempi-ral">Esempi RAL</Link>
              <Link href="/domande-frequenti#categoria-7">FAQ Mensilità</Link>
              <Link href="/come-leggere-la-busta-paga">Busta paga</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
