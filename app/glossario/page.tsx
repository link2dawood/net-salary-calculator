import { Metadata } from "next";
import { Book, ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Glossario Busta Paga e Tasse 2027 | quantoprendonetto",
  description: "Dizionario completo dei termini usati in busta paga, tasse e contributi. IRPEF, INPS, RAL, TFR, detrazioni e molto altro spiegati in modo semplice.",
  keywords: [
    "glossario busta paga",
    "termini busta paga",
    "dizionario tasse",
    "significato irpef",
    "cosa significa ral",
    "termini fiscali",
    "glossario fiscale",
  ],
  openGraph: {
    title: "Glossario Busta Paga e Tasse 2027",
    description: "Dizionario completo dei termini usati in busta paga, tasse e contributi.",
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
      name: "Glossario",
      item: "https://quantoprendonetto.it/glossario",
    },
  ],
};

interface GlossaryTerm {
  term: string;
  definition: string;
  relatedPage?: string;
  relatedLabel?: string;
}

const glossaryTerms: GlossaryTerm[] = [
  // A
  {
    term: "Addizionale Comunale",
    definition: "Imposta aggiuntiva sull'IRPEF stabilita dal Comune di residenza. L'aliquota varia da 0% a 0,8% a seconda del Comune.",
  },
  {
    term: "Addizionale Regionale",
    definition: "Imposta aggiuntiva sull'IRPEF stabilita dalla Regione di residenza. L'aliquota varia da 1,23% a 3,33% a seconda della Regione.",
    relatedPage: "/addizionali-regionali",
    relatedLabel: "Tabella addizionali",
  },
  {
    term: "Aliquota",
    definition: "Percentuale applicata a una base imponibile per calcolare l'imposta dovuta. L'IRPEF usa aliquote progressive per scaglioni di reddito.",
  },
  {
    term: "ANF (Assegno Nucleo Familiare)",
    definition: "Sostegno economico erogato dall'INPS ai lavoratori dipendenti con famiglia a carico. Dal 2022 sostituito dall'Assegno Unico per i figli.",
  },
  {
    term: "Assegno Unico",
    definition: "Contributo mensile per ogni figlio a carico fino a 21 anni, erogato dall'INPS. Ha sostituito ANF, detrazioni figli e bonus vari dal marzo 2022.",
  },
  // B
  {
    term: "Base Imponibile",
    definition: "L'importo su cui vengono calcolate le imposte. Per l'IRPEF è il reddito complessivo al netto dei contributi previdenziali.",
  },
  {
    term: "Bonus IRPEF (ex Bonus Renzi)",
    definition: "Credito fino a 100€/mese per redditi tra 8.174€ e 28.000€. Ora sostituito dal trattamento integrativo.",
    relatedPage: "/detrazioni-lavoro-dipendente",
    relatedLabel: "Trattamento integrativo",
  },
  {
    term: "Busta Paga",
    definition: "Documento che riporta retribuzione, contributi, imposte e netto spettante al lavoratore. Il datore è obbligato a consegnarla mensilmente.",
  },
  // C
  {
    term: "CCNL",
    definition: "Contratto Collettivo Nazionale di Lavoro. Regola retribuzioni, orari, ferie e diritti per i lavoratori di un settore (es. Metalmeccanico, Commercio).",
  },
  {
    term: "CIG (Cassa Integrazione Guadagni)",
    definition: "Ammortizzatore sociale che integra lo stipendio quando l'azienda riduce o sospende l'attività lavorativa.",
  },
  {
    term: "Codice Fiscale",
    definition: "Codice alfanumerico di 16 caratteri che identifica ogni persona ai fini fiscali in Italia.",
  },
  {
    term: "Conguaglio",
    definition: "Calcolo finale di imposte e contributi fatto a fine anno (o a cessazione) per compensare le differenze tra ritenute applicate e imposte dovute.",
  },
  {
    term: "Contributi Previdenziali",
    definition: "Versamenti obbligatori all'INPS per finanziare pensioni e prestazioni sociali. Per i dipendenti: 9,19% a carico del lavoratore.",
    relatedPage: "/come-si-calcola",
    relatedLabel: "Calcolo contributi",
  },
  {
    term: "Cuneo Fiscale",
    definition: "Dal 2025: somma esente (7,1%-4,8%) per redditi fino a 20.000€, oppure detrazione aggiuntiva fino a 1.000€ per redditi 20.000-40.000€. Sostituisce la decontribuzione 2023-2024.",
    relatedPage: "/guida-2027",
    relatedLabel: "Guida cuneo 2027",
  },
  // D
  {
    term: "Decontribuzione",
    definition: "Riduzione temporanea dei contributi a carico del lavoratore applicata nel 2023-2024. Dal 2025 sostituita dal nuovo cuneo fiscale (somma esente + detrazione).",
  },
  {
    term: "Detrazione",
    definition: "Importo che riduce direttamente l'imposta dovuta. Diversa dalla deduzione che riduce il reddito imponibile.",
    relatedPage: "/detrazioni-lavoro-dipendente",
    relatedLabel: "Tutte le detrazioni",
  },
  {
    term: "Detrazione Lavoro Dipendente",
    definition: "Riduzione dell'IRPEF riconosciuta ai lavoratori dipendenti. L'importo decresce al crescere del reddito, da 1.955€ a 0€.",
    relatedPage: "/detrazioni-lavoro-dipendente",
    relatedLabel: "Formula e tabelle",
  },
  // E
  {
    term: "ENPALS",
    definition: "Ex ente previdenziale dei lavoratori dello spettacolo, ora confluito nell'INPS.",
  },
  // F
  {
    term: "Familiari a Carico",
    definition: "Familiari con reddito annuo inferiore a 2.840,51€ (4.000€ per figli under 24). Danno diritto a detrazioni o assegni.",
  },
  {
    term: "Ferie",
    definition: "Periodo di riposo retribuito spettante al lavoratore. Minimo legale: 4 settimane all'anno per i dipendenti full-time.",
  },
  {
    term: "FIRR",
    definition: "Fondo Indennità Risoluzione Rapporto. Accantonamento per agenti di commercio, equivalente del TFR.",
  },
  {
    term: "Fondo Pensione",
    definition: "Forma di previdenza complementare. I contributi sono deducibili fino a 5.164,57€/anno e il TFR può essere destinato al fondo.",
  },
  // G
  {
    term: "Gestione Separata INPS",
    definition: "Fondo previdenziale per collaboratori, professionisti senza cassa e altri lavoratori atipici. Aliquota contributiva diversa dai dipendenti.",
  },
  // I
  {
    term: "Imponibile Fiscale",
    definition: "Reddito su cui si calcola l'IRPEF: RAL meno contributi previdenziali a carico del lavoratore.",
  },
  {
    term: "Imponibile Previdenziale",
    definition: "Base di calcolo dei contributi INPS. Generalmente coincide con la retribuzione lorda.",
  },
  {
    term: "INAIL",
    definition: "Istituto Nazionale Assicurazione Infortuni sul Lavoro. Gestisce l'assicurazione obbligatoria contro infortuni e malattie professionali.",
  },
  {
    term: "Indennità di Malattia",
    definition: "Compenso spettante al lavoratore durante l'assenza per malattia. Primi 3 giorni: spesso a carico azienda; dal 4° giorno: INPS.",
  },
  {
    term: "INPS",
    definition: "Istituto Nazionale della Previdenza Sociale. Gestisce pensioni, ammortizzatori sociali, maternità, malattia e altri contributi.",
  },
  {
    term: "IRPEF",
    definition: "Imposta sul Reddito delle Persone Fisiche. Imposta progressiva con aliquote dal 23% al 43% applicate a scaglioni di reddito.",
    relatedPage: "/guida-2027",
    relatedLabel: "Scaglioni 2027",
  },
  {
    term: "ISEE",
    definition: "Indicatore della Situazione Economica Equivalente. Misura la ricchezza delle famiglie per accedere a prestazioni agevolate.",
  },
  // L
  {
    term: "Lavoro Dipendente",
    definition: "Rapporto di lavoro subordinato con vincolo di orario e direzione. I contributi sono versati dal datore, le imposte trattenute in busta.",
  },
  {
    term: "Lordo",
    definition: "Importo prima della sottrazione di contributi e imposte. La RAL è lo stipendio lordo annuo.",
  },
  // M
  {
    term: "Maternità",
    definition: "Periodo di astensione obbligatoria dal lavoro (2 mesi prima e 3 dopo il parto). Indennità INPS all'80% della retribuzione.",
  },
  {
    term: "Mensilità",
    definition: "Numero di stipendi annui. In Italia: 12, 13 (con tredicesima) o 14 (con tredicesima e quattordicesima) a seconda del CCNL.",
    relatedPage: "/tredicesima-netta",
    relatedLabel: "Calcolo tredicesima",
  },
  {
    term: "Minimo Tabellare",
    definition: "Retribuzione base prevista dal CCNL per ogni livello. A questo si aggiungono scatti di anzianità e superminimi.",
  },
  // N
  {
    term: "NASpI",
    definition: "Nuova Assicurazione Sociale per l'Impiego. Indennità di disoccupazione per chi perde involontariamente il lavoro.",
  },
  {
    term: "Netto",
    definition: "Importo che il lavoratore riceve effettivamente dopo contributi e imposte. È la cifra accreditata in busta paga.",
    relatedPage: "/calcolatore",
    relatedLabel: "Calcola il tuo netto",
  },
  {
    term: "No Tax Area",
    definition: "Soglia di reddito sotto la quale non si paga IRPEF grazie alle detrazioni. Per dipendenti: circa 8.500€ annui.",
  },
  // P
  {
    term: "Paga Base",
    definition: "Elemento retributivo fisso mensile determinato dal CCNL per ogni livello di inquadramento.",
  },
  {
    term: "Part-Time",
    definition: "Contratto con orario ridotto rispetto al full-time. Può essere orizzontale, verticale o misto. Contributi e imposte proporzionati.",
  },
  {
    term: "Pensione",
    definition: "Prestazione economica erogata dall'INPS al termine della vita lavorativa. Requisiti: età anagrafica e anni di contributi.",
  },
  {
    term: "Premio di Produzione",
    definition: "Compenso aggiuntivo legato ai risultati aziendali. Se rispetta certi requisiti può essere tassato all'1% fino a €5.000 (2026-2027) anziché aliquota ordinaria.",
  },
  // Q
  {
    term: "Quattordicesima",
    definition: "Mensilità aggiuntiva erogata a luglio in alcuni CCNL (es. Commercio, Turismo). Ha la stessa tassazione della mensilità ordinaria.",
  },
  // R
  {
    term: "RAL",
    definition: "Retribuzione Annua Lorda. Somma di tutti gli stipendi lordi annui, escluso TFR. È il riferimento per confrontare offerte di lavoro.",
    relatedPage: "/esempi-ral",
    relatedLabel: "Esempi per RAL",
  },
  {
    term: "Reddito Complessivo",
    definition: "Somma di tutti i redditi percepiti nell'anno: lavoro dipendente, autonomo, fabbricati, capitali, ecc.",
  },
  {
    term: "Ritenuta d'Acconto",
    definition: "Anticipo dell'imposta trattenuto dal sostituto d'imposta (datore di lavoro) e versato all'Erario per conto del contribuente.",
  },
  // S
  {
    term: "Scaglioni IRPEF",
    definition: "Fasce di reddito a cui si applicano aliquote crescenti. 2027 (proposta): 23% fino 28k, 33% fino 55k, 43% oltre.",
    relatedPage: "/guida-2027",
    relatedLabel: "Scaglioni 2027",
  },
  {
    term: "Sostituto d'Imposta",
    definition: "Chi è obbligato a trattenere e versare le imposte per conto di altri. Per i dipendenti è il datore di lavoro.",
  },
  {
    term: "Straordinario",
    definition: "Lavoro oltre l'orario normale. Deve essere retribuito con maggiorazione (es. +25% per le prime 8 ore settimanali).",
  },
  {
    term: "Superminimo",
    definition: "Elemento retributivo aggiuntivo rispetto al minimo tabellare, concordato individualmente o collettivamente.",
  },
  // T
  {
    term: "Tassazione Separata",
    definition: "Regime fiscale per redditi straordinari (TFR, arretrati, indennità). Non si cumulano con gli altri redditi dell'anno.",
    relatedPage: "/tfr-netto",
    relatedLabel: "Calcolo TFR",
  },
  {
    term: "TFR",
    definition: "Trattamento di Fine Rapporto. Quota accantonata ogni anno (RAL/13,5) e liquidata a fine rapporto. Può andare in azienda o fondo pensione.",
    relatedPage: "/tfr-netto",
    relatedLabel: "Calcola TFR netto",
  },
  {
    term: "Trattamento Integrativo",
    definition: "Credito fino a 100€/mese per redditi da 8.174€ a 15.000€. Sostituisce il bonus Renzi dal 2021.",
    relatedPage: "/detrazioni-lavoro-dipendente",
    relatedLabel: "Requisiti e importi",
  },
  {
    term: "Tredicesima",
    definition: "Mensilità aggiuntiva pagata a dicembre. Matura in 12 ratei mensili. Tassazione piena senza trattamento integrativo.",
    relatedPage: "/tredicesima-netta",
    relatedLabel: "Perché è più bassa",
  },
  // U
  {
    term: "Unilav",
    definition: "Comunicazione telematica obbligatoria per assunzioni, cessazioni e trasformazioni di rapporti di lavoro.",
  },
];

// Group terms by first letter
const groupedTerms = glossaryTerms.reduce((acc, term) => {
  const letter = term.term[0].toUpperCase();
  if (!acc[letter]) {
    acc[letter] = [];
  }
  acc[letter].push(term);
  return acc;
}, {} as Record<string, GlossaryTerm[]>);

const letters = Object.keys(groupedTerms).sort();

export default function GlossarioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader />

      <main className="glossario-page">
        {/* Hero Section */}
        <section className="glossario-hero">
          <div className="glossario-hero-content">
            <div className="glossario-hero-badge">
              <Book className="w-4 h-4" />
              Dizionario fiscale
            </div>
            <h1>Glossario Busta Paga e Tasse</h1>
            <p>
              Tutti i termini che trovi in busta paga e nella dichiarazione dei redditi,
              spiegati in modo semplice e chiaro.
            </p>
          </div>
        </section>

        {/* Quick navigation */}
        <section className="glossario-nav">
          <div className="glossario-nav-letters">
            {letters.map(letter => (
              <a key={letter} href={`#letter-${letter}`} className="glossario-letter">
                {letter}
              </a>
            ))}
          </div>
        </section>

        {/* Terms by letter */}
        <section className="glossario-content">
          {letters.map(letter => (
            <div key={letter} id={`letter-${letter}`} className="glossario-section">
              <h2 className="glossario-section-letter">{letter}</h2>
              <div className="glossario-terms">
                {groupedTerms[letter].map((item, idx) => (
                  <div key={idx} className="glossario-term">
                    <h3>{item.term}</h3>
                    <p>{item.definition}</p>
                    {item.relatedPage && (
                      <Link href={item.relatedPage} className="glossario-link">
                        {item.relatedLabel}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* CTA Section */}
        <section className="glossario-cta-section">
          <h2>Calcola il tuo stipendio netto</h2>
          <p>
            Ora che conosci i termini, scopri quanto ti rimane in tasca
            con il nostro calcolatore gratuito.
          </p>
          <Link href="/calcolatore" className="glossario-main-cta">
            Vai al Calcolatore
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
