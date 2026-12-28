import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { ContactForm } from "@/components/contact-form";
import { Mail, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Contatti",
  description: "Contatta Quanto Prendo Netto per segnalare errori, aliquote non aggiornate o domande sul calcolatore di stipendio netto. Rispondiamo via email.",
  alternates: { canonical: "/contatti" },
  openGraph: {
    title: "Contatti | Quanto Prendo Netto",
    description: "Contatta Quanto Prendo Netto per segnalare errori, aliquote non aggiornate o domande sul calcolatore di stipendio netto.",
  },
};

export default function Contatti() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Contatti", url: "https://quantoprendonetto.it/contatti" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Siamo qui per aiutarti</p>
            <h1>Contatti</h1>
            <p>
              Hai una domanda sul calcolatore, hai trovato un errore o un&apos;aliquota
              non aggiornata? Scrivici: le segnalazioni verificate ci aiutano a
              correggere e migliorare il sito.
            </p>
          </div>

          <div className="contatti-grid">
            <div className="contatti-main">
              <div className="contatti-email-card">
                <div className="contatti-email-icon">
                  <Mail className="size-6" />
                </div>
                <div>
                  <h2>Scrivici direttamente</h2>
                  <a href="mailto:quantoprendonetti@gmail.com" className="contatti-email-link">
                    quantoprendonetti@gmail.com
                  </a>
                </div>
              </div>

              <div className="contatti-form-section">
                <h2>Oppure usa il modulo</h2>
                <ContactForm />
              </div>
            </div>

            <div className="contatti-sidebar">
              <div className="contatti-info-card">
                <AlertCircle className="size-5" />
                <h3>Prima di scrivere</h3>
                <ul>
                  <li>Controlla le <Link href="/domande-frequenti">domande frequenti</Link></li>
                  <li>Leggi la <Link href="/metodologia-e-fonti">metodologia</Link> per capire i limiti del calcolo</li>
                </ul>
              </div>

              <div className="contatti-warning-card">
                <AlertCircle className="size-5" />
                <h3>Dati sensibili</h3>
                <p>
                  Non inviare documenti con dati sensibili (busta paga completa,
                  codice fiscale, documenti d&apos;identità): per segnalare un errore
                  bastano RAL, regione, mensilità e voci in discussione, senza
                  dati identificativi.
                </p>
              </div>

              <div className="contatti-note-card">
                <p>
                  <strong>Nota:</strong> Non forniamo consulenza fiscale personalizzata.
                  Per il tuo caso specifico, rivolgiti a un CAF o un consulente del lavoro.
                </p>
              </div>
            </div>
          </div>

          <div className="related-links">
            <p>Pagine utili</p>
            <div>
              <Link href="/domande-frequenti">Domande frequenti</Link>
              <Link href="/metodologia-e-fonti">Metodologia e fonti</Link>
              <Link href="/privacy">Privacy policy</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
