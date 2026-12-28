import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { AlertTriangle, CheckCircle, ExternalLink, FileText, Info } from "lucide-react";

export const metadata = {
  title: "Metodologia e fonti del calcolo",
  description: "Come calcoliamo lo stipendio netto 2027: INPS, IRPEF, detrazioni, cuneo fiscale e addizionali, con fonti ufficiali, limiti e data di aggiornamento.",
  alternates: { canonical: "/metodologia-e-fonti" },
  openGraph: {
    title: "Metodologia e fonti del calcolo | Quanto Prendo Netto",
    description: "Come calcoliamo lo stipendio netto 2027: INPS, IRPEF, detrazioni, cuneo fiscale e addizionali, con fonti ufficiali, limiti e data di aggiornamento.",
  },
};

const steps = [
  { n: "1", title: "RAL", text: "Partiamo dalla retribuzione annua lorda inserita, comprensiva delle mensilità contrattuali." },
  { n: "2", title: "Contributi INPS", text: "Sottraiamo la quota a carico del lavoratore: 9,19% nel settore privato (5,84% per apprendisti), con eventuale 1% aggiuntivo sulla parte oltre la soglia annua." },
  { n: "3", title: "Imponibile fiscale", text: "La base IRPEF è la RAL al netto dei contributi deducibili e di eventuali altre deduzioni modellate." },
  { n: "4", title: "IRPEF lorda 2027", text: "Applichiamo gli scaglioni: 23% fino a 28.000 €, 33% tra 28.000 e 55.000 € (proposta manovra 2027), 43% oltre." },
  { n: "5", title: "Detrazioni e benefici", text: "Sottraiamo detrazione lavoro dipendente, detrazioni familiari e cuneo fiscale; aggiungiamo, quando spettano, somma aggiuntiva e trattamento integrativo." },
  { n: "6", title: "Addizionali", text: "Applichiamo l'addizionale regionale. L'addizionale comunale non è ancora modellata: è la principale voce mancante." },
  { n: "7", title: "Netto mensile", text: "Dividiamo il netto annuo per le mensilità scelte. È una media: tredicesima, quattordicesima, rate e conguaglio rendono le singole buste diverse." },
];

const includes = [
  "INPS dipendente (9,19% standard, 5,84% apprendisti)",
  "IRPEF con scaglioni 2027 (23% / 33% / 43%)",
  "Detrazione lavoro dipendente",
  "Cuneo fiscale (somma aggiuntiva + ulteriore detrazione)",
  "Trattamento integrativo (ex bonus Renzi)",
  "Detrazioni familiari a carico",
  "Addizionale regionale IRPEF",
  "Welfare e fringe benefit (entro i limiti modellati)",
];

const excludes = [
  "Addizionale comunale (non ancora modellata)",
  "Straordinari, premi variabili e incentivi",
  "Altri redditi del nucleo familiare",
  "Spese detraibili in dichiarazione dei redditi",
  "Fondi pensione e contributi aggiuntivi",
  "Voci specifiche CCNL e settore pubblico",
  "Assegno Unico (pagato da INPS, non in busta paga)",
];

const sources = [
  { name: "Agenzia delle Entrate — Aliquote IRPEF", url: "https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef-cittadini", desc: "Scaglioni e calcolo IRPEF" },
  { name: "MEF — Legge di Bilancio 2026", url: "https://www.mef.gov.it/focus/Principali-misure-della-legge-di-bilancio-2026", desc: "Aliquota 33% fino a 50.000 € (normativa vigente)" },
  { name: "MEF — Manovra 2027", url: "https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/", desc: "Proposta 33% fino a 55.000 € per il 2027" },
  { name: "TUIR art. 13", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:1986-12-22;917~art13", desc: "Detrazione lavoro dipendente" },
  { name: "INPS — Aliquote contributive", url: "https://www.inps.it", desc: "Contributi a carico del lavoratore" },
  { name: "Dipartimento delle Finanze", url: "https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-regionale-allIRPEF/disciplina-del-tributo", desc: "Addizionali regionali e comunali" },
  { name: "Codice Civile art. 2120", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2120", desc: "Trattamento di fine rapporto" },
];

const changelog = [
  { date: "28 dicembre 2026", text: "Verifica parametri e stato della Legge di Bilancio 2027 (testo approvato dalla Camera, in attesa del voto finale del Senato)." },
];

export default function Metodologia() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Metodologia e fonti", url: "https://quantoprendonetto.it/metodologia-e-fonti" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Parametri verificati il 28 dicembre 2026</p>
            <h1>Metodologia e fonti</h1>
            <p>
              Come calcoliamo lo stipendio netto 2027: fonti ufficiali, ipotesi del modello,
              cosa include e cosa esclude, e registro degli aggiornamenti.
            </p>
          </div>

          {/* Stato regole 2027 */}
          <div className="metodologia-alert metodologia-alert-warning">
            <div className="metodologia-alert-icon">
              <AlertTriangle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Stato delle regole 2027 — leggi prima</h2>
              <div className="metodologia-rules">
                <div className="metodologia-rule">
                  <span className="metodologia-rule-badge metodologia-rule-badge-current">Normativa vigente</span>
                  <p>IRPEF 23% fino a 28.000 €, <strong>33% tra 28.000 e 50.000 €</strong>, 43% oltre 50.000 € (Legge di Bilancio 2026, L. 199/2025).</p>
                </div>
                <div className="metodologia-rule">
                  <span className="metodologia-rule-badge metodologia-rule-badge-proposal">Proposta in discussione</span>
                  <p>La manovra 2027, approvata dalla Camera il 22 dicembre 2026 e in attesa del Senato, estende <strong>per il solo 2027</strong> l&apos;aliquota del 33% fino a <strong>55.000 €</strong> di imponibile, con risparmio massimo di 500 €/anno per chi supera i 50.000 €.</p>
                </div>
              </div>
              <p className="metodologia-rule-note">
                <Info className="size-4" />
                Finché il testo non è pubblicato in Gazzetta Ufficiale, questa resta una proposta. Il calcolatore attualmente usa lo scenario proposto (55.000 €) dichiarandolo nelle ipotesi.
              </p>
            </div>
          </div>

          {/* Passaggi del calcolo */}
          <div className="metodologia-section">
            <h2>Come nasce il tuo netto, passo dopo passo</h2>
            <div className="metodologia-steps">
              {steps.map((s) => (
                <div key={s.n} className="metodologia-step">
                  <span className="metodologia-step-num">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cosa include / esclude */}
          <div className="metodologia-grid">
            <div className="metodologia-card metodologia-card-includes">
              <div className="metodologia-card-header">
                <CheckCircle className="size-5" />
                <h2>Cosa include il calcolo</h2>
              </div>
              <ul>
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="metodologia-card metodologia-card-excludes">
              <div className="metodologia-card-header">
                <AlertTriangle className="size-5" />
                <h2>Cosa esclude o semplifica</h2>
              </div>
              <ul>
                {excludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fonti ufficiali */}
          <div className="metodologia-section">
            <h2>Fonti ufficiali</h2>
            <p className="metodologia-section-intro">
              I parametri del calcolatore sono verificati sulle seguenti fonti istituzionali.
            </p>
            <div className="metodologia-sources">
              {sources.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="metodologia-source">
                  <div className="metodologia-source-icon">
                    <ExternalLink className="size-4" />
                  </div>
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Changelog */}
          <div className="metodologia-section">
            <h2>Registro aggiornamenti</h2>
            <p className="metodologia-section-intro">
              Ogni modifica ai parametri fiscali viene registrata con data e dettaglio.
            </p>
            <div className="metodologia-changelog">
              {changelog.map((c) => (
                <div key={c.date} className="metodologia-changelog-item">
                  <span className="metodologia-changelog-date">{c.date}</span>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Limiti e disclaimer */}
          <div className="metodologia-alert metodologia-alert-info">
            <div className="metodologia-alert-icon">
              <FileText className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Limiti e responsabilità</h2>
              <p>
                Il risultato è una <strong>stima informativa</strong>, non consulenza fiscale o del lavoro.
                Prima di prendere decisioni economiche rilevanti, verifica i dati con la busta paga, un CAF,
                un consulente del lavoro o un commercialista.
              </p>
              <p>
                Vedi i <Link href="/termini-di-utilizzo">Termini e disclaimer</Link> completi.
                Errori segnalati a <a href="mailto:quantoprendonetti@gmail.com">quantoprendonetti@gmail.com</a> vengono
                verificati sulle fonti ufficiali e corretti con nota di aggiornamento.
              </p>
            </div>
          </div>

          <div className="guide-warning">
            <div>
              <p>Prova il calcolatore</p>
              <h2>Applica questi parametri alla tua situazione.</h2>
            </div>
            <Link href="/calcolatore">Calcola ora</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/guida-2027">Guida 2027</Link>
              <Link href="/termini-di-utilizzo">Termini di utilizzo</Link>
              <Link href="/contatti">Contatti</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
