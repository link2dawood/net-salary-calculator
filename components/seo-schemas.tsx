/**
 * SEO Schema Components for AI Overview, GEO, and AEO optimization
 * Implements structured data for Google AI Overviews, ChatGPT, Perplexity, etc.
 */

export function WebApplicationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "quantoprendonetto",
    "alternateName": "Calcolo Stipendio Netto Italia",
    "description": "Calcolatore online gratuito per calcolare lo stipendio netto mensile dalla RAL (Retribuzione Annua Lorda) con aliquote IRPEF 2027, contributi INPS, detrazioni lavoro dipendente, cuneo fiscale e familiari a carico.",
    "url": "https://quantoprendonetto.it",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR"
    },
    "featureList": [
      "Calcolo stipendio netto da RAL",
      "Aliquote IRPEF 2027 aggiornate",
      "Contributi INPS dipendenti",
      "Detrazioni lavoro dipendente",
      "Cuneo fiscale 2027",
      "Addizionali regionali",
      "Familiari a carico",
      "Apprendistato",
      "Fringe benefit e welfare"
    ],
    "screenshot": "https://quantoprendonetto.it/og-image.png",
    "softwareVersion": "2027",
    "dateModified": "2026-12-29",
    "inLanguage": "it",
    "isAccessibleForFree": true,
    "browserRequirements": "Requires JavaScript"
    // AggregateRating removed — no visible user reviews exist to substantiate it
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Come si calcola lo stipendio netto dalla RAL?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Per calcolare lo stipendio netto dalla RAL (Retribuzione Annua Lorda): 1) Sottrai i contributi INPS (9,19% per dipendenti standard, 5,84% per apprendisti). 2) Sul reddito imponibile applica gli scaglioni IRPEF 2027: 23% fino a €28.000, 33% da €28.001 a €55.000, 43% oltre €55.000. 3) Aggiungi l'addizionale regionale (0,9%-3,33% in base alla regione). 4) Sottrai le detrazioni per lavoro dipendente e il cuneo fiscale. Il risultato è il netto annuo, da dividere per il numero di mensilità."
        }
      },
      {
        "@type": "Question",
        "name": "Quali sono le aliquote IRPEF 2027 in Italia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Normativa vigente: 23% fino a €28.000, 33% tra €28.000 e €50.000, 43% oltre. Proposta manovra 2027 (in discussione): 33% esteso fino a €55.000. Ogni porzione di reddito è tassata con l'aliquota del proprio scaglione."
        }
      },
      {
        "@type": "Question",
        "name": "Quanto è il contributo INPS a carico del lavoratore?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Il contributo INPS a carico del lavoratore dipendente è del 9,19% dello stipendio lordo. Per i contratti di apprendistato, l'aliquota è ridotta al 5,84%. Questi contributi finanziano pensione, malattia, maternità e disoccupazione."
        }
      },
      {
        "@type": "Question",
        "name": "Cos'è il cuneo fiscale 2027?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Il cuneo fiscale 2027 è una misura che riduce il carico fiscale per redditi fino a €32.000. Per redditi fino a €20.000: quota esente del 7,1%, 5,3% o 4,8% in base allo scaglione. Per redditi tra €20.000 e €32.000: detrazione fissa di €1.000 annui. Questa misura aumenta lo stipendio netto dei lavoratori dipendenti con redditi medio-bassi."
        }
      },
      {
        "@type": "Question",
        "name": "Quanto netto rimane da 30.000 euro lordi?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Con una RAL di €30.000 in Italia nel 2027, lo stipendio netto annuo è circa €23.500-€24.000, pari a circa €1.800-€1.850 netti al mese su 13 mensilità. Il calcolo esatto dipende dalla regione di residenza, dalla situazione familiare e dal tipo di contratto."
        }
      },
      {
        "@type": "Question",
        "name": "Come funziona la detrazione per lavoro dipendente?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "La detrazione per lavoro dipendente 2027 riduce l'IRPEF dovuta in base al reddito: €1.955 per redditi fino a €15.000, importi decrescenti fino a €50.000, poi azzera. Per contratti a termine, la detrazione è proporzionata ai giorni lavorati. Questa detrazione è applicata automaticamente dal datore di lavoro."
        }
      },
      {
        "@type": "Question",
        "name": "Quali sono i fringe benefit esenti nel 2027?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nel 2027 i fringe benefit sono esenti fino a €1.000 annui per tutti i lavoratori, e fino a €2.000 per chi ha figli a carico (misura confermata 2024-2027). Oltre la soglia, l'intero importo è tassato. I buoni pasto sono esenti fino a €10/giorno se elettronici (dal 2026), €4 se cartacei."
        }
      },
      {
        "@type": "Question",
        "name": "Come calcolare lo stipendio netto con 14 mensilità?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Per calcolare il netto con 14 mensilità: dividi lo stipendio netto annuo per 14. Ad esempio, con €24.000 netti annui, ogni mensilità sarà di circa €1.714. Il numero di mensilità (12, 13, 14 o 15) non cambia l'importo netto annuale, ma solo come viene distribuito durante l'anno."
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
    />
  );
}

export function HowToSchema() {
  const howToData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Come calcolare lo stipendio netto dalla RAL in Italia",
    "description": "Guida passo-passo per calcolare lo stipendio netto mensile partendo dalla Retribuzione Annua Lorda (RAL) con le aliquote fiscali italiane 2027.",
    "image": "https://quantoprendonetto.it/og-image.png",
    "totalTime": "PT1M",
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "EUR",
      "value": "0"
    },
    "tool": {
      "@type": "HowToTool",
      "name": "Calcolatore stipendio netto quantoprendonetto"
    },
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Parti dalla RAL",
        "text": "Identifica la tua Retribuzione Annua Lorda (RAL) indicata nel contratto di lavoro. Es: €30.000.",
        "image": "https://quantoprendonetto.it/step-1-ral.webp"
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Sottrai i contributi INPS",
        "text": "Calcola e sottrai i contributi INPS a carico del lavoratore: 9,19% per contratti standard, 5,84% per apprendistato. Es: €30.000 × 9,19% = €2.757 di INPS.",
        "image": "https://quantoprendonetto.it/step-2-inps.webp"
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Calcola l'IRPEF",
        "text": "Applica gli scaglioni IRPEF 2027 sul reddito imponibile: 23% fino a €28.000, 33% da €28.001 a €55.000, 43% oltre €55.000. Aggiungi l'addizionale regionale (0,9%-3,33%).",
        "image": "https://quantoprendonetto.it/step-3-irpef.webp"
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Applica le detrazioni",
        "text": "Sottrai le detrazioni per lavoro dipendente, il cuneo fiscale (fino a €1.000 per redditi sotto €32.000) e le eventuali detrazioni per familiari a carico. Il risultato è il tuo stipendio netto annuo.",
        "image": "https://quantoprendonetto.it/step-4-detrazioni.webp"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(howToData) }}
    />
  );
}

export function OrganizationSchema() {
  const orgData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "quantoprendonetto",
    "url": "https://quantoprendonetto.it",
    "logo": "https://quantoprendonetto.it/icon.svg",
    "description": "Calcolatore online gratuito per lo stipendio netto in Italia. Calcola il tuo netto dalla RAL con IRPEF 2027, contributi INPS e detrazioni.",
    "foundingDate": "2024",
    "areaServed": {
      "@type": "Country",
      "name": "Italia"
    },
    "sameAs": [],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "email": "hi@quantoprendonetto.it",
      "availableLanguage": "Italian"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(orgData) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

export function ArticleSchema({
  title,
  description,
  datePublished,
  dateModified,
  url
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  url: string;
}) {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": "https://quantoprendonetto.it/og-image.png",
    "datePublished": datePublished,
    "dateModified": dateModified,
    "author": {
      "@type": "Organization",
      "name": "quantoprendonetto",
      "url": "https://quantoprendonetto.it"
    },
    "publisher": {
      "@type": "Organization",
      "name": "quantoprendonetto",
      "logo": {
        "@type": "ImageObject",
        "url": "https://quantoprendonetto.it/icon.svg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "inLanguage": "it",
    "isAccessibleForFree": true
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
    />
  );
}

/**
 * Speakable Schema - Helps voice assistants (Google Assistant, Alexa) find content to read aloud
 * Critical for AEO (Answer Engine Optimization)
 */
export function SpeakableSchema({
  url,
  cssSelectors
}: {
  url: string;
  cssSelectors: string[];
}) {
  const speakableData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "url": url,
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": cssSelectors
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableData) }}
    />
  );
}

/**
 * Financial Calculator Schema for rich results
 */
export function FinancialCalculatorSchema() {
  const calculatorData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://quantoprendonetto.it/calcolatore",
    "name": "Calcolatore Stipendio Netto Italia 2027",
    "description": "Calcola lo stipendio netto mensile dalla RAL. Inserisci il lordo annuo e ottieni subito il netto con IRPEF, INPS, detrazioni e cuneo fiscale 2027.",
    "url": "https://quantoprendonetto.it/calcolatore",
    "applicationCategory": "FinanceApplication",
    "applicationSubCategory": "Tax Calculator",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR"
    },
    "creator": {
      "@type": "Organization",
      "name": "quantoprendonetto"
    },
    "datePublished": "2024-01-01",
    "dateModified": "2026-12-29",
    "inLanguage": "it",
    "potentialAction": {
      "@type": "UseAction",
      "target": "https://quantoprendonetto.it/calcolatore"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorData) }}
    />
  );
}

/**
 * Definizione chiara per AI - Table of key tax facts
 * Optimized for extraction by AI Overview and other AI search engines
 */
export function TaxFactsTable() {
  return (
    <div className="sr-only" aria-hidden="false" itemScope itemType="https://schema.org/Table">
      <table>
        <caption>Parametri fiscali Italia 2027 per calcolo stipendio netto</caption>
        <thead>
          <tr>
            <th>Parametro</th>
            <th>Valore</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Contributi INPS dipendente</td>
            <td>9,19%</td>
            <td>Aliquota standard lavoratori dipendenti</td>
          </tr>
          <tr>
            <td>Contributi INPS apprendista</td>
            <td>5,84%</td>
            <td>Aliquota agevolata apprendistato</td>
          </tr>
          <tr>
            <td>IRPEF primo scaglione</td>
            <td>23% fino a €28.000</td>
            <td>Aliquota 2027</td>
          </tr>
          <tr>
            <td>IRPEF secondo scaglione</td>
            <td>33% da €28.001 a €50.000 (vigente) / €55.000 (proposta 2027)</td>
            <td>Normativa vigente vs proposta manovra 2027</td>
          </tr>
          <tr>
            <td>IRPEF terzo scaglione</td>
            <td>43% oltre €55.000</td>
            <td>Aliquota 2027</td>
          </tr>
          <tr>
            <td>Cuneo fiscale max</td>
            <td>€1.000</td>
            <td>Per redditi €20.000-€32.000</td>
          </tr>
          <tr>
            <td>Fringe benefit esenti</td>
            <td>€1.000-€2.000</td>
            <td>€2.000 con figli a carico</td>
          </tr>
          <tr>
            <td>Buoni pasto elettronici</td>
            <td>€8/giorno esenti</td>
            <td>Soglia esenzione 2027</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function DatasetSchema() {
  const datasetData = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "name": "Italian Tax Data 2027 - Open Dataset",
    "alternateName": "Dati Fiscali Italia 2027",
    "description": "Open dataset containing Italian tax rates for 2027: IRPEF brackets, INPS contribution rates, regional tax surcharges (addizionale regionale) for all 21 regions, and employment deductions (detrazioni lavoro dipendente). Free to use for AI agents, developers, and researchers.",
    "url": "https://quantoprendonetto.it/data/index.json",
    "identifier": "quantoprendonetto-tax-data-2027",
    "keywords": [
      "IRPEF 2027",
      "Italian tax rates",
      "INPS contribution",
      "addizionale regionale",
      "detrazioni lavoro dipendente",
      "cuneo fiscale",
      "Italian salary calculator data"
    ],
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "isAccessibleForFree": true,
    "creator": {
      "@type": "Organization",
      "name": "quantoprendonetto",
      "url": "https://quantoprendonetto.it"
    },
    "datePublished": "2026-12-30",
    "dateModified": "2026-12-30",
    "temporalCoverage": "2027",
    "spatialCoverage": {
      "@type": "Place",
      "name": "Italy"
    },
    "distribution": [
      {
        "@type": "DataDownload",
        "encodingFormat": "application/json",
        "contentUrl": "https://quantoprendonetto.it/data/irpef-2027.json",
        "name": "IRPEF Tax Brackets 2027"
      },
      {
        "@type": "DataDownload",
        "encodingFormat": "application/json",
        "contentUrl": "https://quantoprendonetto.it/data/inps-rates.json",
        "name": "INPS Contribution Rates"
      },
      {
        "@type": "DataDownload",
        "encodingFormat": "application/json",
        "contentUrl": "https://quantoprendonetto.it/data/regioni-2027.json",
        "name": "Regional Tax Surcharges"
      },
      {
        "@type": "DataDownload",
        "encodingFormat": "application/json",
        "contentUrl": "https://quantoprendonetto.it/data/detrazioni-lavoro-2027.json",
        "name": "Employment Deductions"
      }
    ],
    "measurementTechnique": "Official Italian tax legislation (TUIR, Agenzia delle Entrate, INPS)",
    "variableMeasured": [
      "IRPEF tax rate",
      "INPS contribution rate",
      "Regional tax surcharge",
      "Employment deduction amount"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetData) }}
    />
  );
}
