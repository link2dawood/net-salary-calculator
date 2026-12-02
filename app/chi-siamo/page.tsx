import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Chi siamo",
  description: "quantoprendonetto è il calcolatore gratuito dello stipendio netto in Italia. Scopri la nostra missione e i valori che ci guidano.",
  alternates: { canonical: "/chi-siamo" },
};

const values = [
  ["Chiarezza", "Trasformiamo calcoli fiscali complessi in risultati comprensibili a tutti."],
  ["Privacy", "I tuoi dati restano nel tuo browser. Nessuna registrazione, nessun tracciamento."],
  ["Velocità", "Risultati istantanei mentre digiti, senza attese o pagine da ricaricare."],
  ["Gratuità", "Sempre gratuito, senza pubblicità invasive o funzioni premium nascoste."],
];

const features = [
  ["IRPEF 2026", "Aliquote aggiornate al 23%, 33% e 43% sui tre scaglioni di reddito."],
  ["Contributi INPS", "Calcolo standard al 9,19% e agevolato al 5,84% per apprendisti."],
  ["Detrazioni", "Lavoro dipendente, cuneo fiscale, coniuge, figli e altri familiari."],
  ["21 Regioni", "Addizionali regionali per tutte le regioni italiane."],
];

export default function About() {
  return (
    <>
      <PageHeader />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">La nostra storia</p>
            <h1>Rendiamo semplice capire il tuo stipendio.</h1>
            <p>quantoprendonetto nasce da una frustrazione comune: capire quanto si guadagna davvero non dovrebbe richiedere una laurea in economia. Abbiamo creato uno strumento che trasforma la complessità fiscale italiana in chiarezza immediata.</p>
          </div>

          <div className="about-section">
            <div className="about-section-header">
              <p className="eyebrow">La nostra missione</p>
              <h2>Democratizzare l&apos;informazione fiscale</h2>
            </div>
            <div className="about-text">
              <p>Ogni lavoratore italiano merita di sapere esattamente quanto guadagna. Non solo il lordo scritto nel contratto, ma il netto reale che arriva sul conto ogni mese.</p>
              <p>Abbiamo costruito quantoprendonetto per essere lo strumento che avremmo voluto avere: preciso, trasparente, immediato. Nessuna registrazione, nessun dato salvato, nessuna complicazione.</p>
            </div>
          </div>

          <div className="topic-grid">
            {values.map((v) => (
              <article key={v[0]}>
                <span>Valore</span>
                <h2>{v[0]}</h2>
                <p>{v[1]}</p>
              </article>
            ))}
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
              <Link href="/come-funziona">Come funziona</Link>
              <Link href="/guida-2026">Guida 2026</Link>
              <Link href="/privacy">Privacy policy</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
