import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { AlertTriangle, FileText, Scale, Shield } from "lucide-react";

export const metadata = {
  title: "Termini di utilizzo e disclaimer",
  description: "Termini d'uso del calcolatore di stipendio netto: stime indicative, limiti del calcolo e perché non sostituisce consulenza fiscale o del lavoro.",
  alternates: { canonical: "/termini-di-utilizzo" },
  openGraph: {
    title: "Termini di utilizzo e disclaimer | Quanto Prendo Netto",
    description: "Termini d'uso del calcolatore di stipendio netto: stime indicative, limiti del calcolo e perché non sostituisce consulenza fiscale o del lavoro.",
  },
};

const sections = [
  {
    icon: FileText,
    title: "1. Oggetto del servizio",
    content: "Quanto Prendo Netto offre gratuitamente strumenti informativi e un calcolatore che stima lo stipendio netto a partire dalla RAL e da altre opzioni inserite dall'utente. L'uso del sito implica l'accettazione di questi termini."
  },
  {
    icon: AlertTriangle,
    title: "2. Natura indicativa dei calcoli — disclaimer fiscale",
    content: "I risultati sono stime indicative, non consulenza fiscale, previdenziale o del lavoro. Il netto reale dipende da contratto collettivo, voci accessorie, addizionali comunale e regionale, altri redditi, detrazioni personali, rate di addizionali di anni precedenti e conguagli. Prima di prendere decisioni economiche rilevanti, verifica i dati con la busta paga, un CAF, un consulente del lavoro o un commercialista.",
    highlight: true
  },
  {
    icon: Scale,
    title: "3. Aggiornamento delle regole",
    content: "I parametri si riferiscono all'anno fiscale indicato nelle pagine e sono verificati sulle fonti elencate in Metodologia e fonti. Le proposte normative non ancora approvate non sono presentate come regole in vigore. Non garantiamo che ogni aliquota locale sia aggiornata in tempo reale."
  },
  {
    icon: Shield,
    title: "4. Limitazione di responsabilità",
    content: "Nei limiti consentiti dalla legge, Quanto Prendo Netto non risponde di decisioni prese sulla base delle stime del sito né di errori o omissioni nei contenuti, fermo restando l'impegno a correggere tempestivamente le segnalazioni verificate."
  },
];

export default function Termini() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Termini di utilizzo", url: "https://quantoprendonetto.it/termini-di-utilizzo" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Ultimo aggiornamento: dicembre 2026</p>
            <h1>Termini di utilizzo e disclaimer</h1>
            <p>
              Condizioni d&apos;uso del calcolatore di stipendio netto e limiti
              delle stime fornite.
            </p>
          </div>

          <div className="privacy-grid">
            {sections.map((s) => (
              <article key={s.title} className={`privacy-card ${s.highlight ? "privacy-card-highlight" : ""}`}>
                <span><s.icon className="size-5" /></span>
                <h2>{s.title}</h2>
                <p>{s.content}</p>
                {s.title.includes("Aggiornamento") && (
                  <p className="mt-2">
                    <Link href="/metodologia-e-fonti" className="text-coral hover:underline">
                      Consulta la metodologia e le fonti →
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="metodologia-section" style={{ marginTop: "2rem" }}>
            <h2>5. Uso corretto</h2>
            <p>
              È vietato usare il sito per attività illecite, tentare di comprometterne
              la sicurezza o copiare massivamente contenuti e calcolatore per ripubblicarli
              come propri. I testi sono protetti dal diritto d&apos;autore; è consentita
              la citazione breve con link alla pagina originale.
            </p>
          </div>

          <div className="metodologia-section">
            <h2>6. Link esterni</h2>
            <p>
              Il sito può linkare fonti ufficiali e siti di terzi. Non controlliamo
              i contenuti esterni e non ne rispondiamo; i link a fonti ufficiali
              servono a permettere la verifica dei dati.
            </p>
          </div>

          <div className="metodologia-section">
            <h2>7. Modifiche e legge applicabile</h2>
            <p>
              Possiamo aggiornare questi termini pubblicando la nuova versione su
              questa pagina. Si applica la legge italiana.
            </p>
          </div>

          <div className="guide-warning">
            <div>
              <p>Hai trovato un errore?</p>
              <h2>Segnalacelo e lo correggeremo.</h2>
            </div>
            <Link href="/contatti">Contattaci</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/metodologia-e-fonti">Metodologia e fonti</Link>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/contatti">Contatti</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
