import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { MapPin, AlertCircle, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Addizionali regionali IRPEF 2027",
  description: "Tabella delle addizionali regionali IRPEF con aliquote per regione, fonti ufficiali e impatto sullo stipendio netto 2027: controlla la tua regione.",
  alternates: { canonical: "/addizionali-regionali" },
  openGraph: {
    title: "Addizionali regionali IRPEF 2027 | Quanto Prendo Netto",
    description: "Tabella delle addizionali regionali IRPEF con aliquote per regione, fonti ufficiali e impatto sullo stipendio netto 2027.",
  },
};

// Regional rates from lib/salary.ts - these are effective estimates
const regionalData = [
  { regione: "Abruzzo", aliquota: 1.73, note: "Aliquota unica" },
  { regione: "Basilicata", aliquota: 1.73, note: "Aliquota unica" },
  { regione: "Bolzano (Provincia Autonoma)", aliquota: 1.23, note: "Aliquota agevolata" },
  { regione: "Calabria", aliquota: 2.03, note: "Aliquota unica" },
  { regione: "Campania", aliquota: 2.48, note: "Aliquota massima applicata" },
  { regione: "Emilia Romagna", aliquota: 1.85, note: "Progressiva per scaglioni" },
  { regione: "Friuli Venezia Giulia", aliquota: 1.23, note: "Aliquota agevolata" },
  { regione: "Lazio", aliquota: 2.45, note: "Progressiva per scaglioni" },
  { regione: "Liguria", aliquota: 1.85, note: "Progressiva per scaglioni" },
  { regione: "Lombardia", aliquota: 1.59, note: "Progressiva per scaglioni" },
  { regione: "Marche", aliquota: 1.73, note: "Aliquota unica" },
  { regione: "Molise", aliquota: 2.63, note: "Aliquota massima" },
  { regione: "Piemonte", aliquota: 2.25, note: "Progressiva per scaglioni" },
  { regione: "Puglia", aliquota: 1.88, note: "Progressiva per scaglioni" },
  { regione: "Sardegna", aliquota: 1.23, note: "Aliquota agevolata" },
  { regione: "Sicilia", aliquota: 1.73, note: "Aliquota unica" },
  { regione: "Toscana", aliquota: 1.90, note: "Progressiva per scaglioni" },
  { regione: "Trento (Provincia Autonoma)", aliquota: 1.23, note: "Aliquota agevolata" },
  { regione: "Umbria", aliquota: 1.83, note: "Progressiva per scaglioni" },
  { regione: "Valle d'Aosta", aliquota: 1.23, note: "Aliquota agevolata" },
  { regione: "Veneto", aliquota: 1.23, note: "Aliquota agevolata" },
];

// Calculate impact example for 30k RAL
function calculateImpact(aliquota: number, imponibile: number = 27243) {
  return Math.round(imponibile * aliquota / 100);
}

export default function AddizionaliRegionaliPage() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Addizionali regionali", url: "https://quantoprendonetto.it/addizionali-regionali" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Aliquote per regione</p>
            <h1>Addizionali regionali IRPEF</h1>
            <p className="quick-answer">
              L&apos;addizionale regionale IRPEF è un&apos;imposta aggiuntiva che varia da regione a regione,
              con aliquote tra l&apos;1,23% e il 3,33% dell&apos;imponibile. Con una RAL di 30.000 €,
              l&apos;impatto va da circa 335 € (regioni agevolate) a oltre 700 € (regioni con aliquote massime).
            </p>
          </div>

          {/* Tabella principale */}
          <div className="addizionali-section">
            <div className="addizionali-section-header">
              <MapPin className="size-6 text-coral" />
              <h2>Aliquote per regione 2027</h2>
            </div>
            <p className="addizionali-intro">
              Le aliquote mostrate sono stime effettive medie. Molte regioni applicano aliquote
              progressive per scaglioni di reddito. Verifica sempre l&apos;aliquota esatta sul sito
              della tua regione o del Dipartimento delle Finanze.
            </p>
            <div className="addizionali-table-wrap">
              <table className="addizionali-table">
                <thead>
                  <tr>
                    <th>Regione</th>
                    <th>Aliquota effettiva</th>
                    <th>Impatto su 30k RAL</th>
                    <th>Note</th>
                  </tr>
                </thead>
                <tbody>
                  {regionalData.sort((a, b) => a.aliquota - b.aliquota).map((r) => (
                    <tr key={r.regione} className={r.aliquota <= 1.5 ? "row-low" : r.aliquota >= 2.0 ? "row-high" : ""}>
                      <td className="regione-cell">{r.regione}</td>
                      <td><strong>{r.aliquota.toFixed(2)}%</strong></td>
                      <td>~{calculateImpact(r.aliquota).toLocaleString("it-IT")} €/anno</td>
                      <td className="note-cell">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="addizionali-table-note">
              Impatto calcolato su imponibile di 27.243 € (RAL 30.000 € − INPS 9,19%).
              Ordinato per aliquota crescente.
            </p>
          </div>

          {/* Come funziona */}
          <div className="addizionali-section">
            <h2>Come funziona l&apos;addizionale regionale</h2>
            <div className="addizionali-info-grid">
              <div className="addizionali-info-card">
                <h3>Base di calcolo</h3>
                <p>
                  L&apos;addizionale si calcola sull&apos;<strong>imponibile IRPEF</strong>,
                  cioè la RAL meno i contributi INPS. Non si applicano le detrazioni.
                </p>
              </div>
              <div className="addizionali-info-card">
                <h3>Quando si paga</h3>
                <p>
                  Viene trattenuta a rate dal datore di lavoro, solitamente da gennaio
                  a novembre dell&apos;anno successivo a quello di riferimento.
                </p>
              </div>
              <div className="addizionali-info-card">
                <h3>Regione di riferimento</h3>
                <p>
                  Si applica l&apos;aliquota della regione in cui hai il <strong>domicilio fiscale</strong>
                  al 1° gennaio dell&apos;anno di riferimento.
                </p>
              </div>
            </div>
          </div>

          {/* Addizionale comunale */}
          <div className="metodologia-alert metodologia-alert-warning">
            <div className="metodologia-alert-icon">
              <AlertCircle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Addizionale comunale non inclusa</h2>
              <p>
                L&apos;addizionale comunale (fino a 0,8% dell&apos;imponibile) varia per ciascuno
                dei 7.904 comuni italiani e non è ancora modellata nel calcolatore.
                Questo significa che il netto reale sarà leggermente inferiore alla stima.
              </p>
              <p style={{ marginTop: ".5rem" }}>
                Puoi verificare l&apos;aliquota del tuo comune sul{" "}
                <a href="https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-comunale-allIRPEF/"
                   target="_blank" rel="noopener noreferrer">
                  Dipartimento delle Finanze <ExternalLink className="inline size-3" />
                </a>.
              </p>
            </div>
          </div>

          {/* Esempio di impatto */}
          <div className="addizionali-section">
            <h2>Quanto incide sul netto?</h2>
            <p className="addizionali-intro">
              Confronto dell&apos;impatto su una RAL di 30.000 € tra tre regioni tipo:
            </p>
            <div className="addizionali-compare-grid">
              <div className="addizionali-compare-card addizionali-compare-low">
                <span className="compare-label">Regione agevolata</span>
                <h3>Veneto</h3>
                <div className="compare-rate">1,23%</div>
                <div className="compare-impact">−335 €/anno</div>
                <p>~28 € in meno al mese</p>
              </div>
              <div className="addizionali-compare-card addizionali-compare-mid">
                <span className="compare-label">Regione media</span>
                <h3>Lombardia</h3>
                <div className="compare-rate">1,59%</div>
                <div className="compare-impact">−433 €/anno</div>
                <p>~36 € in meno al mese</p>
              </div>
              <div className="addizionali-compare-card addizionali-compare-high">
                <span className="compare-label">Regione alta</span>
                <h3>Molise</h3>
                <div className="compare-rate">2,63%</div>
                <div className="compare-impact">−716 €/anno</div>
                <p>~60 € in meno al mese</p>
              </div>
            </div>
            <p className="addizionali-compare-note">
              La differenza tra la regione più agevolata e quella con l&apos;aliquota più alta
              può superare i <strong>380 €/anno</strong> a parità di RAL.
            </p>
          </div>

          {/* Fonti */}
          <div className="addizionali-section">
            <h2>Fonti ufficiali</h2>
            <div className="detrazioni-sources">
              <a href="https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-regionale-allIRPEF/disciplina-del-tributo"
                 target="_blank" rel="noopener noreferrer" className="detrazioni-source">
                <ExternalLink className="size-4" />
                <span>Dipartimento delle Finanze — Addizionale regionale IRPEF</span>
              </a>
              <a href="https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-comunale-allIRPEF/"
                 target="_blank" rel="noopener noreferrer" className="detrazioni-source">
                <ExternalLink className="size-4" />
                <span>Dipartimento delle Finanze — Addizionale comunale IRPEF</span>
              </a>
            </div>
            <p className="detrazioni-note" style={{ marginTop: "1rem" }}>
              <AlertCircle className="size-4" />
              Le aliquote mostrate sono stime effettive. Verifica la{" "}
              <Link href="/metodologia-e-fonti">metodologia</Link> per i dettagli.
            </p>
          </div>

          <div className="guide-warning">
            <div>
              <p>Calcola con la tua regione</p>
              <h2>Seleziona la tua regione nel calcolatore.</h2>
            </div>
            <Link href="/calcolatore">Calcola ora</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/esempi-ral">Esempi RAL</Link>
              <Link href="/domande-frequenti#categoria-6">FAQ Addizionali</Link>
              <Link href="/metodologia-e-fonti">Metodologia</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
