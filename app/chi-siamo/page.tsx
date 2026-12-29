import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { BookOpen, Calendar, Eye, FileCheck, Lock, Mail } from "lucide-react";

export const metadata = {
  title: "Chi siamo",
  description: "Quanto Prendo Netto è un calcolatore gratuito e indipendente per capire lo stipendio netto dalla RAL, con fonti ufficiali e metodo trasparente.",
  alternates: { canonical: "/chi-siamo" },
  openGraph: {
    title: "Chi siamo | Quanto Prendo Netto",
    description: "Quanto Prendo Netto è un calcolatore gratuito e indipendente per capire lo stipendio netto dalla RAL, con fonti ufficiali e metodo trasparente.",
  },
};

const values = [
  {
    icon: FileCheck,
    title: "Fonti ufficiali",
    text: "Aliquote e regole verificate su Agenzia delle Entrate, INPS, Dipartimento delle Finanze e Gazzetta Ufficiale."
  },
  {
    icon: Calendar,
    title: "Anno dichiarato",
    text: "Ogni calcolo indica l'anno fiscale di riferimento. Le proposte non ancora approvate non vengono presentate come legge."
  },
  {
    icon: Eye,
    title: "Trasparenza sui limiti",
    text: "Dichiariamo cosa il calcolatore include e cosa esclude, per esempio l'addizionale comunale quando non è modellata."
  },
  {
    icon: BookOpen,
    title: "Aggiornamenti",
    text: "I parametri sono rivisti a ogni legge di bilancio e quando regioni e comuni pubblicano nuove aliquote."
  },
];

const features = [
  ["IRPEF 2027", "Aliquote aggiornate al 23%, 33% e 43% sui tre scaglioni di reddito."],
  ["Contributi INPS", "Calcolo standard al 9,19% e agevolato al 5,84% per apprendisti."],
  ["Detrazioni", "Lavoro dipendente, cuneo fiscale, coniuge, figli e altri familiari."],
  ["21 Regioni", "Addizionali regionali per tutte le regioni italiane."],
];

export default function About() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Chi siamo", url: "https://quantoprendonetto.it/chi-siamo" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">La nostra missione</p>
            <h1>Rendiamo semplice capire il tuo stipendio</h1>
            <p>
              Quanto Prendo Netto nasce da una domanda che ogni lavoratore si fa
              almeno una volta: <em>&laquo;Mi hanno offerto questa RAL: quanto prendo
              davvero ogni mese?&raquo;</em>
            </p>
          </div>

          <div className="about-section">
            <div className="about-text">
              <p>
                Le risposte online sono spesso confuse, piene di pubblicità o basate
                su regole fiscali vecchie. Abbiamo creato un calcolatore gratuito,
                senza registrazione, che mostra non solo il risultato ma anche{" "}
                <strong>come</strong> ci arriva: contributi INPS, IRPEF, detrazioni,
                cuneo fiscale e addizionali locali, voce per voce.
              </p>
            </div>
          </div>

          <div className="about-section">
            <div className="about-section-header">
              <p className="eyebrow">Il nostro approccio</p>
              <h2>Un progetto indipendente</h2>
            </div>
            <div className="about-text">
              <p>
                Non siamo un CAF, uno studio di consulenza del lavoro né un ente pubblico:
                siamo un progetto indipendente di informazione. I nostri calcoli sono stime
                basate sulle regole in vigore e sulle ipotesi dichiarate nella pagina{" "}
                <Link href="/metodologia-e-fonti">Metodologia e fonti</Link>.
              </p>
            </div>
          </div>

          <div className="about-section">
            <div className="about-section-header">
              <p className="eyebrow">I nostri principi</p>
              <h2>Come lavoriamo</h2>
            </div>
            <div className="topic-grid">
              {values.map((v) => (
                <article key={v.title}>
                  <span><v.icon className="size-5" /></span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-sm text-secondary">
              Data di ultimo aggiornamento parametri: 28 dicembre 2026.
            </p>
          </div>

          <div className="about-section">
            <div className="about-section-header">
              <div className="flex items-center gap-3">
                <Lock className="size-6 text-coral" />
                <h2>Privacy e indipendenza</h2>
              </div>
            </div>
            <div className="about-text">
              <p>
                Il calcolo avviene nel tuo browser: non chiediamo registrazione e non
                salviamo i dati che inserisci nel calcolatore. Attualmente il sito{" "}
                <strong>non utilizza Google Analytics né Google AdSense</strong>.
                Se in futuro introdurremo strumenti di analisi o pubblicità, aggiorneremo
                prima l&apos;<Link href="/privacy-policy">informativa privacy</Link> e la{" "}
                <Link href="/cookie-policy">cookie policy</Link> e chiederemo il consenso
                dove richiesto.
              </p>
            </div>
          </div>

          <div className="worked-example" style={{ marginTop: "3rem" }}>
            <p>Cosa calcola</p>
            <h2>Tutto ciò che determina il tuo netto</h2>
            <div>
              {features.map((f) => (
                <span key={f[0]}>
                  {f[0]}
                  <strong>{f[1]}</strong>
                </span>
              ))}
            </div>
            <Link href="/calcolatore">Prova il calcolatore</Link>
          </div>

          <div className="about-section">
            <div className="about-section-header">
              <div className="flex items-center gap-3">
                <Mail className="size-6 text-coral" />
                <h2>Contatti e segnalazioni</h2>
              </div>
            </div>
            <div className="about-text">
              <p>
                Hai trovato un errore, un&apos;aliquota non aggiornata o una spiegazione
                poco chiara? Scrivici dalla pagina <Link href="/contatti">Contatti</Link> o
                a <a href="mailto:hi@quantoprendonetto.it">hi@quantoprendonetto.it</a>.
                Le segnalazioni corrette ci aiutano a migliorare il calcolatore per tutti.
              </p>
            </div>
          </div>

          <div className="guide-warning">
            <div>
              <p>Pronto a scoprire il tuo netto?</p>
              <h2>Inserisci la tua RAL e ottieni il risultato in pochi secondi.</h2>
            </div>
            <Link href="/calcolatore">Calcola ora</Link>
          </div>

          <div className="related-links">
            <p>Scopri di più</p>
            <div>
              <Link href="/metodologia-e-fonti">Metodologia e fonti</Link>
              <Link href="/contatti">Contatti</Link>
              <Link href="/guida-2027">Guida 2027</Link>
              <Link href="/privacy-policy">Privacy policy</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
