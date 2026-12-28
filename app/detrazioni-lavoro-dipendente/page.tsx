import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { Calculator, TrendingDown, Wallet, AlertCircle, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Detrazioni lavoro dipendente 2027",
  description: "Quanto valgono le detrazioni per lavoro dipendente nel 2027: importi, formule, cuneo fiscale e trattamento integrativo spiegati con esempi e fonti ufficiali.",
  alternates: { canonical: "/detrazioni-lavoro-dipendente" },
  openGraph: {
    title: "Detrazioni lavoro dipendente 2027 | Quanto Prendo Netto",
    description: "Quanto valgono le detrazioni per lavoro dipendente nel 2027: importi, formule, cuneo fiscale e trattamento integrativo spiegati con esempi e fonti ufficiali.",
  },
};

const detrazioniTable = [
  { fascia: "Fino a 15.000 €", importo: "1.955 €", formula: "Importo fisso (1.380 € minimo per tempo determinato)" },
  { fascia: "Da 15.001 a 28.000 €", importo: "1.910 € decrescente", formula: "1.910 + 1.190 × (28.000 − reddito) / 13.000" },
  { fascia: "Da 25.001 a 35.000 €", importo: "+ 65 €", formula: "Bonus aggiuntivo di 65 € annui" },
  { fascia: "Da 28.001 a 50.000 €", importo: "Decrescente fino a 0", formula: "1.910 × (50.000 − reddito) / 22.000" },
  { fascia: "Oltre 50.000 €", importo: "0 €", formula: "La detrazione non spetta" },
];

const cuneoTable = [
  { fascia: "Fino a 8.500 €", tipo: "Somma esente", valore: "7,1% del reddito", maxAnnuo: "~604 €" },
  { fascia: "Da 8.501 a 15.000 €", tipo: "Somma esente", valore: "5,3% del reddito", maxAnnuo: "~795 €" },
  { fascia: "Da 15.001 a 20.000 €", tipo: "Somma esente", valore: "4,8% del reddito", maxAnnuo: "~960 €" },
  { fascia: "Da 20.001 a 32.000 €", tipo: "Ulteriore detrazione", valore: "1.000 € fissi", maxAnnuo: "1.000 €" },
  { fascia: "Da 32.001 a 40.000 €", tipo: "Ulteriore detrazione", valore: "Decrescente", maxAnnuo: "1.000 × (40.000 − reddito) / 8.000" },
  { fascia: "Oltre 40.000 €", tipo: "Nessun beneficio", valore: "0 €", maxAnnuo: "—" },
];

const examples = [
  { ral: 25000, detrazione: 2065, cuneo: 1000, totale: 3065, note: "Detrazione piena + ulteriore detrazione + bonus 65€" },
  { ral: 35000, detrazione: 1146, cuneo: 625, totale: 1771, note: "Detrazione ridotta, ulteriore detrazione parziale" },
  { ral: 50000, detrazione: 0, cuneo: 0, totale: 0, note: "Nessun beneficio: sopra le soglie" },
];

export default function DetrazioniPage() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Detrazioni lavoro dipendente", url: "https://quantoprendonetto.it/detrazioni-lavoro-dipendente" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Anno fiscale 2027</p>
            <h1>Detrazioni per lavoro dipendente 2027</h1>
            <p className="quick-answer">
              Le detrazioni per lavoro dipendente riducono l&apos;IRPEF dovuta: fino a 1.955 € per redditi bassi,
              poi decrescenti fino ad azzerarsi oltre 50.000 €. A queste si aggiunge il cuneo fiscale:
              una somma esente fino a 20.000 € o una detrazione di 1.000 € tra 20.000 e 32.000 €.
            </p>
          </div>

          {/* Detrazione lavoro dipendente */}
          <div className="detrazioni-section">
            <div className="detrazioni-section-header">
              <TrendingDown className="size-6 text-coral" />
              <h2>Detrazione per lavoro dipendente</h2>
            </div>
            <p className="detrazioni-intro">
              È lo sconto sull&apos;IRPEF riservato ai lavoratori dipendenti. L&apos;importo dipende
              dal reddito complessivo e dai giorni di lavoro nell&apos;anno.
            </p>
            <div className="detrazioni-table-wrap">
              <table className="detrazioni-table">
                <thead>
                  <tr>
                    <th>Reddito complessivo</th>
                    <th>Importo detrazione</th>
                    <th>Formula</th>
                  </tr>
                </thead>
                <tbody>
                  {detrazioniTable.map((row) => (
                    <tr key={row.fascia}>
                      <td>{row.fascia}</td>
                      <td><strong>{row.importo}</strong></td>
                      <td className="formula-cell">{row.formula}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="detrazioni-note">
              <AlertCircle className="size-4" />
              Per contratti a tempo determinato, la detrazione minima è 1.380 € invece di 690 €.
              La detrazione è rapportata ai giorni effettivamente lavorati nell&apos;anno.
            </p>
          </div>

          {/* Cuneo fiscale */}
          <div className="detrazioni-section">
            <div className="detrazioni-section-header">
              <Wallet className="size-6 text-coral" />
              <h2>Cuneo fiscale 2027</h2>
            </div>
            <p className="detrazioni-intro">
              Dal 2025 il taglio del cuneo non è più uno sconto sui contributi INPS, ma una combinazione
              di somma esente (per redditi fino a 20.000 €) e ulteriore detrazione (tra 20.000 e 40.000 €).
            </p>
            <div className="detrazioni-table-wrap">
              <table className="detrazioni-table">
                <thead>
                  <tr>
                    <th>Reddito complessivo</th>
                    <th>Tipo beneficio</th>
                    <th>Valore</th>
                    <th>Max annuo</th>
                  </tr>
                </thead>
                <tbody>
                  {cuneoTable.map((row) => (
                    <tr key={row.fascia}>
                      <td>{row.fascia}</td>
                      <td>{row.tipo}</td>
                      <td><strong>{row.valore}</strong></td>
                      <td>{row.maxAnnuo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="detrazioni-note">
              <AlertCircle className="size-4" />
              La somma esente arriva in busta paga anche se l&apos;IRPEF è zero.
              L&apos;ulteriore detrazione invece può solo ridurre l&apos;imposta dovuta, non generare un rimborso.
            </p>
          </div>

          {/* Trattamento integrativo */}
          <div className="detrazioni-section">
            <div className="detrazioni-section-header">
              <Calculator className="size-6 text-coral" />
              <h2>Trattamento integrativo (ex bonus Renzi)</h2>
            </div>
            <p className="detrazioni-intro">
              Il trattamento integrativo vale fino a <strong>1.200 €/anno</strong> (~100 €/mese)
              per i dipendenti con reddito complessivo fino a 15.000 € e imposta lorda sufficiente
              a coprire le detrazioni. Non è tassato e viene pagato dal datore in busta paga.
            </p>
            <div className="detrazioni-highlight">
              <h3>Chi ne ha diritto nel 2027?</h3>
              <ul>
                <li>Reddito complessivo ≤ 15.000 €</li>
                <li>IRPEF lorda &gt; detrazioni spettanti (capienza fiscale)</li>
                <li>Lavoro dipendente per almeno parte dell&apos;anno</li>
              </ul>
            </div>
          </div>

          {/* Esempi pratici */}
          <div className="detrazioni-section">
            <h2>Esempi pratici</h2>
            <p className="detrazioni-intro">
              Ecco come detrazioni e cuneo fiscale impattano su tre fasce di RAL
              (ipotesi: dipendente a tempo indeterminato, intero anno, senza familiari a carico).
            </p>
            <div className="examples-grid">
              {examples.map((ex) => (
                <div key={ex.ral} className="example-card">
                  <div className="example-ral">RAL {ex.ral.toLocaleString("it-IT")} €</div>
                  <div className="example-details">
                    <div className="example-row">
                      <span>Detrazione lavoro</span>
                      <strong>{ex.detrazione.toLocaleString("it-IT")} €</strong>
                    </div>
                    <div className="example-row">
                      <span>Cuneo fiscale</span>
                      <strong>{ex.cuneo.toLocaleString("it-IT")} €</strong>
                    </div>
                    <div className="example-row example-total">
                      <span>Totale benefici</span>
                      <strong>{ex.totale.toLocaleString("it-IT")} €</strong>
                    </div>
                  </div>
                  <p className="example-note">{ex.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fonti ufficiali */}
          <div className="detrazioni-section">
            <h2>Fonti ufficiali</h2>
            <div className="detrazioni-sources">
              <a href="https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:1986-12-22;917~art13"
                 target="_blank" rel="noopener noreferrer" className="detrazioni-source">
                <ExternalLink className="size-4" />
                <span>TUIR art. 13 — Detrazione lavoro dipendente</span>
              </a>
              <a href="https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef-cittadini"
                 target="_blank" rel="noopener noreferrer" className="detrazioni-source">
                <ExternalLink className="size-4" />
                <span>Agenzia delle Entrate — Calcolo IRPEF</span>
              </a>
            </div>
            <p className="detrazioni-note" style={{ marginTop: "1rem" }}>
              <AlertCircle className="size-4" />
              Ultimo aggiornamento: 28 dicembre 2026. Vedi la{" "}
              <Link href="/metodologia-e-fonti">metodologia completa</Link>.
            </p>
          </div>

          <div className="guide-warning">
            <div>
              <p>Vedi l&apos;effetto sul tuo netto</p>
              <h2>Calcola le detrazioni applicate alla tua RAL.</h2>
            </div>
            <Link href="/calcolatore">Calcola ora</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/guida-2027">Guida 2027</Link>
              <Link href="/domande-frequenti#categoria-3">FAQ Detrazioni</Link>
              <Link href="/metodologia-e-fonti">Metodologia</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
