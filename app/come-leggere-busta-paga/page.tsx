import { Metadata } from "next";
import { FileText, Info, ArrowRight, Eye, AlertTriangle, CheckCircle } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Come Leggere la Busta Paga 2027 - Guida Completa | quantoprendonetto",
  description: "Guida completa per capire ogni voce della busta paga: dalla RAL al netto, contributi INPS, IRPEF, detrazioni, TFR e tutte le voci da controllare.",
  keywords: [
    "come leggere busta paga",
    "capire busta paga",
    "voci busta paga",
    "busta paga spiegata",
    "leggere cedolino",
    "capire cedolino paga",
  ],
  openGraph: {
    title: "Come Leggere la Busta Paga 2027 - Guida Completa",
    description: "Guida completa per capire ogni voce della busta paga italiana.",
    type: "website",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://quantoprendonetto.it",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Come Leggere la Busta Paga",
      item: "https://quantoprendonetto.it/come-leggere-busta-paga",
    },
  ],
};

export default function ComeLeggereBustaPagaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader />

      <main className="busta-page">
        {/* Hero Section */}
        <section className="busta-hero">
          <div className="busta-hero-content">
            <div className="busta-hero-badge">
              <FileText className="w-4 h-4" />
              Guida pratica 2027
            </div>
            <h1>Come Leggere la Busta Paga</h1>
            <p>
              Capire ogni voce del cedolino: dalla retribuzione lorda al netto in tasca,
              passando per contributi, imposte e detrazioni.
            </p>
          </div>
        </section>

        {/* Structure Overview */}
        <section className="busta-overview">
          <h2>Struttura della Busta Paga</h2>
          <p>
            La busta paga (o cedolino) è divisa in <strong>quattro sezioni principali</strong>.
            Ogni sezione contiene informazioni specifiche sul tuo rapporto di lavoro e la retribuzione.
          </p>

          <div className="busta-sections-grid">
            <div className="busta-section-card">
              <span className="busta-section-num">1</span>
              <h3>Intestazione</h3>
              <p>Dati azienda, dati dipendente, periodo di riferimento, posizione INPS/INAIL</p>
            </div>
            <div className="busta-section-card">
              <span className="busta-section-num">2</span>
              <h3>Corpo</h3>
              <p>Voci retributive (paga base, straordinari, indennità, premi)</p>
            </div>
            <div className="busta-section-card">
              <span className="busta-section-num">3</span>
              <h3>Trattenute</h3>
              <p>Contributi INPS, IRPEF, addizionali regionali e comunali</p>
            </div>
            <div className="busta-section-card">
              <span className="busta-section-num">4</span>
              <h3>Riepilogo</h3>
              <p>Netto in busta, progressivi annui, TFR maturato, ferie/permessi</p>
            </div>
          </div>
        </section>

        {/* Section 1: Header */}
        <section className="busta-detail">
          <div className="busta-detail-header">
            <span className="busta-detail-num">1</span>
            <h2>Intestazione</h2>
          </div>

          <div className="busta-voices">
            <div className="busta-voice">
              <h4>Dati Azienda</h4>
              <p>Ragione sociale, indirizzo, codice fiscale e partita IVA del datore di lavoro.</p>
            </div>
            <div className="busta-voice">
              <h4>Dati Dipendente</h4>
              <p>Nome, cognome, codice fiscale, data di assunzione, qualifica e livello contrattuale.</p>
            </div>
            <div className="busta-voice">
              <h4>Matricola INPS</h4>
              <p>Codice che identifica l&apos;azienda presso l&apos;INPS per il versamento dei contributi.</p>
            </div>
            <div className="busta-voice">
              <h4>CCNL Applicato</h4>
              <p>Il contratto collettivo che regola il tuo rapporto (es. Commercio, Metalmeccanico).</p>
            </div>
            <div className="busta-voice">
              <h4>Periodo di Paga</h4>
              <p>Mese e anno di riferimento della retribuzione (es. &quot;Dicembre 2027&quot;).</p>
            </div>
          </div>
        </section>

        {/* Section 2: Body */}
        <section className="busta-detail">
          <div className="busta-detail-header">
            <span className="busta-detail-num">2</span>
            <h2>Voci Retributive (Competenze)</h2>
          </div>

          <p className="busta-intro">
            Questa sezione elenca tutte le voci che compongono la tua <strong>retribuzione lorda</strong>.
            La somma di queste voci forma l&apos;imponibile previdenziale.
          </p>

          <div className="busta-voices">
            <div className="busta-voice highlight">
              <h4>Paga Base (o Minimo Tabellare)</h4>
              <p>
                Retribuzione minima prevista dal CCNL per il tuo livello di inquadramento.
                È la voce principale della busta paga.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Contingenza</h4>
              <p>
                Elemento retributivo storico, oggi congelato. Era legato all&apos;inflazione,
                ora è un importo fisso per livello.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Scatti di Anzianità</h4>
              <p>
                Aumenti periodici legati agli anni di servizio in azienda. Ogni CCNL
                prevede importi e cadenze diverse.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Superminimo</h4>
              <p>
                Importo aggiuntivo concordato individualmente o collettivamente.
                Può essere assorbibile (riducibile) o non assorbibile.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Straordinario</h4>
              <p>
                Ore lavorate oltre l&apos;orario normale, con maggiorazione (es. +25%, +50%).
                Verifica che siano conteggiate correttamente.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Indennità Varie</h4>
              <p>
                Trasferta, turno, rischio, cassa, mensa, trasporto. Dipendono dal CCNL
                e dagli accordi aziendali.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Premi</h4>
              <p>
                Premio di produzione, bonus, una tantum. I premi di risultato
                possono avere tassazione agevolata (1% fino a €5.000 nel 2026-2027, se rispettano i requisiti).
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Deductions */}
        <section className="busta-detail">
          <div className="busta-detail-header">
            <span className="busta-detail-num">3</span>
            <h2>Trattenute</h2>
          </div>

          <p className="busta-intro">
            Le trattenute riducono il lordo per arrivare al netto. Sono divise in
            <strong> contributi previdenziali</strong> e <strong>imposte</strong>.
          </p>

          <div className="busta-voices">
            <div className="busta-voice highlight">
              <h4>Contributi INPS (Quota Lavoratore)</h4>
              <p>
                Aliquota standard <strong>9,19%</strong> del lordo (5,84% per apprendisti).
                Dal 2025 il cuneo fiscale non riduce l&apos;INPS ma aggiunge una somma esente o detrazione.
              </p>
              <Link href="/guida-2027" className="busta-voice-link">
                Cuneo fiscale 2027 <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="busta-voice highlight">
              <h4>IRPEF Lorda</h4>
              <p>
                Imposta sul reddito calcolata per scaglioni. Base: imponibile fiscale
                (lordo – contributi INPS).
              </p>
              <Link href="/guida-2027" className="busta-voice-link">
                Scaglioni 2027 <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="busta-voice">
              <h4>Detrazioni Lavoro Dipendente</h4>
              <p>
                Riducono l&apos;IRPEF lorda. L&apos;importo dipende dal reddito: massimo €1.955
                per redditi bassi, poi decresce fino a zero.
              </p>
              <Link href="/detrazioni-lavoro-dipendente" className="busta-voice-link">
                Tabella detrazioni <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="busta-voice">
              <h4>Trattamento Integrativo</h4>
              <p>
                Credito fino a €100/mese per redditi da €8.174 a €15.000. Può essere
                erogato in busta o recuperato in dichiarazione.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Addizionale Regionale IRPEF</h4>
              <p>
                Imposta aggiuntiva della Regione di residenza. Varia da 1,23% a oltre 3%
                a seconda della regione.
              </p>
              <Link href="/addizionali-regionali" className="busta-voice-link">
                Tabella regioni <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="busta-voice">
              <h4>Addizionale Comunale IRPEF</h4>
              <p>
                Imposta aggiuntiva del Comune di residenza. Aliquota da 0% a 0,8%.
                Trattenuta in 11 rate da gennaio a novembre.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Summary */}
        <section className="busta-detail">
          <div className="busta-detail-header">
            <span className="busta-detail-num">4</span>
            <h2>Riepilogo e Progressivi</h2>
          </div>

          <div className="busta-voices">
            <div className="busta-voice highlight">
              <h4>Netto in Busta</h4>
              <p>
                L&apos;importo che ricevi effettivamente. È il lordo meno tutti i contributi
                e le imposte, più eventuali crediti (trattamento integrativo).
              </p>
              <Link href="/calcolatore" className="busta-voice-link">
                Calcola il tuo netto <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="busta-voice">
              <h4>Progressivi Anno</h4>
              <p>
                Totali dall&apos;inizio dell&apos;anno: imponibile previdenziale, imponibile fiscale,
                IRPEF trattenuta, contributi versati.
              </p>
            </div>
            <div className="busta-voice">
              <h4>TFR Maturato</h4>
              <p>
                Quota di TFR accantonata nel mese e totale dall&apos;assunzione.
                Circa 1/13,5 della retribuzione annua.
              </p>
              <Link href="/tfr-netto" className="busta-voice-link">
                Calcola TFR netto <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="busta-voice">
              <h4>Ferie e Permessi</h4>
              <p>
                Ore/giorni maturati, goduti e residui. Le ferie non godute entro
                18 mesi dalla maturazione vanno pagate.
              </p>
            </div>
            <div className="busta-voice">
              <h4>Ratei</h4>
              <p>
                Quote mensili di tredicesima (e quattordicesima se prevista).
                1/12 della retribuzione per ogni mese lavorato.
              </p>
              <Link href="/tredicesima-netta" className="busta-voice-link">
                Calcola tredicesima <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* What to Check */}
        <section className="busta-check-section">
          <div className="busta-check-header">
            <Eye className="w-5 h-5" />
            <h2>Cosa Controllare Ogni Mese</h2>
          </div>

          <div className="busta-check-grid">
            <div className="busta-check-item">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Ore lavorate</h4>
                <p>Confronta con il tuo registro presenze o app timbrature</p>
              </div>
            </div>
            <div className="busta-check-item">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Straordinari</h4>
                <p>Verifica che siano tutti conteggiati con la maggiorazione corretta</p>
              </div>
            </div>
            <div className="busta-check-item">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Ferie e permessi</h4>
                <p>Il saldo deve corrispondere a quanto hai effettivamente goduto</p>
              </div>
            </div>
            <div className="busta-check-item">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Livello e paga base</h4>
                <p>Confronta con le tabelle del tuo CCNL aggiornate</p>
              </div>
            </div>
            <div className="busta-check-item">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Aliquota INPS</h4>
                <p>Deve essere 9,19% (5,84% per apprendisti)</p>
              </div>
            </div>
            <div className="busta-check-item">
              <CheckCircle className="w-5 h-5" />
              <div>
                <h4>Netto calcolato</h4>
                <p>Usa il nostro calcolatore per verificare che sia corretto</p>
              </div>
            </div>
          </div>
        </section>

        {/* Common Errors */}
        <section className="busta-errors-section">
          <div className="busta-errors-header">
            <AlertTriangle className="w-5 h-5" />
            <h2>Errori Comuni da Segnalare</h2>
          </div>

          <div className="busta-errors-grid">
            <div className="busta-error">
              <h4>Livello sbagliato</h4>
              <p>
                Se hai avuto una promozione, verifica che il livello e la paga base
                siano stati aggiornati dal mese corretto.
              </p>
            </div>
            <div className="busta-error">
              <h4>Straordinari mancanti</h4>
              <p>
                Ore extra non conteggiate o con maggiorazione errata. Conserva sempre
                una traccia delle ore lavorate.
              </p>
            </div>
            <div className="busta-error">
              <h4>Detrazioni non applicate</h4>
              <p>
                Se hai familiari a carico e non vedi le detrazioni, potresti dover
                comunicare la situazione all&apos;ufficio personale.
              </p>
            </div>
            <div className="busta-error">
              <h4>Addizionali errate</h4>
              <p>
                Se ti sei trasferito, verifica che regione e comune siano aggiornati.
                Le aliquote cambiano da un luogo all&apos;altro.
              </p>
            </div>
          </div>

          <div className="busta-errors-note">
            <Info className="w-5 h-5" />
            <p>
              Se trovi un errore, segnalalo per iscritto all&apos;ufficio HR/paghe.
              Il datore ha l&apos;obbligo di rettificare e conguagliare le differenze.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="busta-cta-section">
          <h2>Verifica il tuo stipendio</h2>
          <p>
            Confronta la tua busta paga con il nostro calcolatore per controllare
            che tutti i calcoli siano corretti.
          </p>
          <div className="busta-cta-buttons">
            <Link href="/calcolatore" className="busta-main-cta">
              Calcola Stipendio Netto
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/glossario" className="busta-secondary-cta">
              Glossario Termini
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
