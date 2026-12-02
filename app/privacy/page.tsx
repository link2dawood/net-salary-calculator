import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Privacy policy",
  description: "Informativa sulla privacy di quantoprendonetto: nessun dato personale viene salvato, calcoli elaborati localmente nel browser.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  ["Dati del calcolatore", "I valori inseriti nel calcolatore (RAL, regione, situazione familiare) vengono elaborati esclusivamente nel tuo browser tramite JavaScript. Nessuna di queste informazioni viene trasmessa ai nostri server o a terze parti."],
  ["Nessuna registrazione", "Non richiediamo la creazione di un account né la condivisione di dati personali identificativi. Puoi utilizzare il calcolatore in modo completamente anonimo."],
  ["Cookie tecnici", "Il sito utilizza esclusivamente cookie tecnici necessari al funzionamento. Non utilizziamo cookie di profilazione pubblicitaria."],
  ["Google Analytics", "Per comprendere come viene utilizzato il sito, potremmo utilizzare Google Analytics. In tal caso, puoi disattivare il tracciamento installando il componente aggiuntivo per la disattivazione di Google Analytics."],
  ["Conservazione dei dati", "Non conserviamo dati personali sui nostri server. I cookie tecnici vengono eliminati alla chiusura del browser o puoi rimuoverli dalle impostazioni del browser."],
  ["I tuoi diritti", "Ai sensi del GDPR hai diritto di accesso, rettifica, cancellazione e opposizione. Poiché non conserviamo dati personali identificativi, questi diritti si applicano principalmente ai cookie."],
];

export default function Privacy() {
  return (
    <>
      <PageHeader />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Ultimo aggiornamento: Dicembre 2026</p>
            <h1>Privacy policy</h1>
            <p>La tua privacy è importante. Questo sito è progettato per funzionare senza raccogliere dati personali: tutti i calcoli avvengono nel tuo browser.</p>
          </div>

          <div className="privacy-grid">
            {sections.map((s, i) => (
              <article key={s[0]} className="privacy-card">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h2>{s[0]}</h2>
                <p>{s[1]}</p>
              </article>
            ))}
          </div>

          <div className="guide-warning">
            <div>
              <p>Hai domande?</p>
              <h2>Contattaci per qualsiasi chiarimento sulla privacy.</h2>
            </div>
            <a href="mailto:feedback@quantoprendonetto.it">feedback@quantoprendonetto.it</a>
          </div>

          <div className="related-links">
            <p>Altre pagine</p>
            <div>
              <Link href="/chi-siamo">Chi siamo</Link>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/guida-2026">Guida 2026</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
