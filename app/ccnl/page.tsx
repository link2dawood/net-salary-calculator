import { Metadata } from "next";
import { FileText, ArrowRight, Users, Building2, ShoppingBag, Utensils, Factory, Stethoscope } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "CCNL Italiani 2027 - Contratti Collettivi Nazionali | quantoprendonetto",
  description: "Guida ai principali CCNL italiani: Metalmeccanico, Commercio, Turismo, Chimico e altri. Confronta mensilità, ferie, indennità e calcola lo stipendio netto.",
  keywords: [
    "ccnl",
    "contratto collettivo nazionale",
    "ccnl metalmeccanico",
    "ccnl commercio",
    "ccnl turismo",
    "stipendio ccnl",
    "mensilità ccnl",
  ],
  openGraph: {
    title: "CCNL Italiani 2027 - Contratti Collettivi Nazionali",
    description: "Guida ai principali contratti collettivi italiani con confronto mensilità e benefit.",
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
      name: "CCNL",
      item: "https://quantoprendonetto.it/ccnl",
    },
  ],
};

interface CCNLInfo {
  name: string;
  slug: string;
  icon: React.ReactNode;
  mensilita: number;
  oreLavoro: number;
  ferie: number;
  welfare: string;
  description: string;
  settori: string[];
}

const ccnlList: CCNLInfo[] = [
  {
    name: "Metalmeccanico Industria",
    slug: "metalmeccanico",
    icon: <Factory className="w-6 h-6" />,
    mensilita: 13,
    oreLavoro: 40,
    ferie: 4,
    welfare: "€200/anno obbligatorio",
    description: "Il contratto più diffuso in Italia, applicato a oltre 1,5 milioni di lavoratori nel settore industriale manifatturiero.",
    settori: ["Automotive", "Elettronica", "Meccanica", "Siderurgia"],
  },
  {
    name: "Commercio e Terziario",
    slug: "commercio",
    icon: <ShoppingBag className="w-6 h-6" />,
    mensilita: 14,
    oreLavoro: 40,
    ferie: 4,
    welfare: "Variabile",
    description: "Secondo contratto per diffusione, copre retail, GDO, servizi e terziario avanzato.",
    settori: ["Retail", "GDO", "E-commerce", "Servizi"],
  },
  {
    name: "Turismo e Pubblici Esercizi",
    slug: "turismo",
    icon: <Utensils className="w-6 h-6" />,
    mensilita: 14,
    oreLavoro: 40,
    ferie: 4,
    welfare: "Variabile",
    description: "Copre hotel, ristoranti, bar, catering e tutto il settore dell'ospitalità.",
    settori: ["Hotel", "Ristorazione", "Bar", "Catering"],
  },
  {
    name: "Chimico-Farmaceutico",
    slug: "chimico",
    icon: <Stethoscope className="w-6 h-6" />,
    mensilita: 13,
    oreLavoro: 37.5,
    ferie: 4,
    welfare: "€200/anno",
    description: "Contratto del settore chimico e farmaceutico, noto per i buoni livelli retributivi.",
    settori: ["Farmaceutico", "Chimica", "Cosmetica", "Plastica"],
  },
  {
    name: "Edilizia Industria",
    slug: "edilizia",
    icon: <Building2 className="w-6 h-6" />,
    mensilita: 13,
    oreLavoro: 40,
    ferie: 4,
    welfare: "Cassa Edile",
    description: "Contratto delle costruzioni con sistema particolare di casse edili per ferie e malattia.",
    settori: ["Costruzioni", "Infrastrutture", "Restauro"],
  },
  {
    name: "Cooperative Sociali",
    slug: "cooperative",
    icon: <Users className="w-6 h-6" />,
    mensilita: 13,
    oreLavoro: 38,
    ferie: 4,
    welfare: "Variabile",
    description: "Contratto del terzo settore per cooperative che operano nei servizi socio-sanitari.",
    settori: ["Sociale", "Sanitario", "Educativo"],
  },
];

export default function CCNLPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader />

      <main className="ccnl-page">
        {/* Hero Section */}
        <section className="ccnl-hero">
          <div className="ccnl-hero-content">
            <div className="ccnl-hero-badge">
              <FileText className="w-4 h-4" />
              Contratti Collettivi 2027
            </div>
            <h1>CCNL Italiani</h1>
            <p>
              I Contratti Collettivi Nazionali di Lavoro regolano stipendi, orari, ferie
              e diritti per milioni di lavoratori. Scopri le differenze tra i principali CCNL.
            </p>
          </div>
        </section>

        {/* Quick Compare */}
        <section className="ccnl-compare">
          <h2>Confronto Rapido</h2>
          <div className="ccnl-compare-table">
            <div className="ccnl-compare-header">
              <span>CCNL</span>
              <span>Mensilità</span>
              <span>Ore/sett</span>
              <span>Ferie</span>
              <span>Welfare</span>
            </div>
            {ccnlList.map((ccnl) => (
              <div key={ccnl.slug} className="ccnl-compare-row">
                <span className="ccnl-compare-name">{ccnl.name}</span>
                <span className={ccnl.mensilita === 14 ? "highlight" : ""}>{ccnl.mensilita}</span>
                <span>{ccnl.oreLavoro}h</span>
                <span>{ccnl.ferie} sett</span>
                <span>{ccnl.welfare}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CCNL Cards */}
        <section className="ccnl-list">
          <h2>Dettaglio per Contratto</h2>
          <div className="ccnl-cards">
            {ccnlList.map((ccnl) => (
              <div key={ccnl.slug} className="ccnl-card">
                <div className="ccnl-card-header">
                  <div className="ccnl-card-icon">{ccnl.icon}</div>
                  <div>
                    <h3>{ccnl.name}</h3>
                    <div className="ccnl-card-tags">
                      <span className="ccnl-tag">{ccnl.mensilita} mensilità</span>
                      <span className="ccnl-tag">{ccnl.oreLavoro}h/sett</span>
                    </div>
                  </div>
                </div>
                <p>{ccnl.description}</p>
                <div className="ccnl-card-sectors">
                  <span className="ccnl-sectors-label">Settori:</span>
                  {ccnl.settori.map((s, i) => (
                    <span key={i} className="ccnl-sector">{s}</span>
                  ))}
                </div>
                <div className="ccnl-card-details">
                  <div className="ccnl-detail">
                    <span>Ferie annue</span>
                    <strong>{ccnl.ferie} settimane</strong>
                  </div>
                  <div className="ccnl-detail">
                    <span>Welfare</span>
                    <strong>{ccnl.welfare}</strong>
                  </div>
                </div>
                <Link
                  href={`/calcolatore?months=${ccnl.mensilita}`}
                  className="ccnl-card-cta"
                >
                  Calcola netto con {ccnl.mensilita} mensilità
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* What is CCNL */}
        <section className="ccnl-info-section">
          <h2>Cos&apos;è il CCNL?</h2>
          <div className="ccnl-info-content">
            <p>
              Il <strong>Contratto Collettivo Nazionale di Lavoro</strong> (CCNL) è un accordo
              stipulato tra le organizzazioni sindacali dei lavoratori e le associazioni
              dei datori di lavoro che regola:
            </p>
            <ul>
              <li><strong>Retribuzione minima</strong> per ogni livello di inquadramento</li>
              <li><strong>Orario di lavoro</strong> settimanale e straordinari</li>
              <li><strong>Ferie e permessi</strong> retribuiti</li>
              <li><strong>Mensilità</strong> (12, 13 o 14)</li>
              <li><strong>Malattia e maternità</strong> integrazioni</li>
              <li><strong>Preavviso e TFR</strong></li>
              <li><strong>Welfare aziendale</strong> obbligatorio</li>
            </ul>
          </div>
        </section>

        {/* Impact on Net Salary */}
        <section className="ccnl-impact">
          <h2>Impatto sullo Stipendio Netto</h2>
          <p>
            Il CCNL influisce sul netto principalmente attraverso il numero di mensilità.
            A parità di RAL:
          </p>
          <div className="ccnl-impact-cards">
            <div className="ccnl-impact-card">
              <h4>12 mensilità</h4>
              <p>Stipendio mensile più alto, nessuna mensilità extra</p>
              <span className="ccnl-impact-example">€30.000 RAL = ~€1.950/mese</span>
            </div>
            <div className="ccnl-impact-card">
              <h4>13 mensilità</h4>
              <p>Stipendio mensile standard + tredicesima a dicembre</p>
              <span className="ccnl-impact-example">€30.000 RAL = ~€1.800/mese + tredicesima</span>
            </div>
            <div className="ccnl-impact-card highlight">
              <h4>14 mensilità</h4>
              <p>Stipendio mensile più basso + tredicesima + quattordicesima</p>
              <span className="ccnl-impact-example">€30.000 RAL = ~€1.670/mese + 2 extra</span>
            </div>
          </div>
          <Link href="/flusso-di-cassa" className="ccnl-link">
            Visualizza il flusso di cassa mensile <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* CTA Section */}
        <section className="ccnl-cta-section">
          <h2>Calcola il tuo stipendio netto</h2>
          <p>
            Inserisci la tua RAL e il numero di mensilità del tuo CCNL
            per calcolare lo stipendio netto mensile.
          </p>
          <Link href="/calcolatore" className="ccnl-main-cta">
            Vai al Calcolatore
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
