import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeEuro, BriefcaseBusiness, Calculator, CircleDollarSign, Gift, GraduationCap, HelpCircle, Landmark, MinusCircle, Percent, PiggyBank, ReceiptText, ShieldCheck, TrendingDown, Utensils, Wallet } from "lucide-react";
import { SalaryCalculator } from "@/components/salary-calculator";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema, SpeakableSchema, TaxFactsTable, FinancialCalculatorSchema, FAQSchema, DatasetSchema } from "@/components/seo-schemas";

export default function Home() {
  return <main itemScope itemType="https://schema.org/WebPage">
    {/* Structured Data for AI crawlers */}
    <BreadcrumbSchema items={[
      { name: "Home", url: "https://quantoprendonetto.it" },
      { name: "Calcolatore Stipendio Netto", url: "https://quantoprendonetto.it/calcolatore" }
    ]} />
    <SpeakableSchema
      url="https://quantoprendonetto.it"
      cssSelectors={[".hero-intro", ".quick-answer", ".faq-answer"]}
    />
    <FinancialCalculatorSchema />
    <FAQSchema />
    <DatasetSchema />

    {/* Hidden semantic content for AI extraction - TaxFactsTable contains key data */}
    <TaxFactsTable />

    <PageHeader dark />
    <section id="top" className="hero hero-original"><div className="shell grid min-h-[680px] items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.1fr_.9fr]">
      <div className="hero-copy"><p className="hero-kicker">Aliquote IRPEF 2027 aggiornate</p><h1>Dal lordo al netto, in un minuto.</h1><p className="hero-intro">Inserisci la RAL e calcola il tuo stipendio netto mensile con INPS, IRPEF, addizionali e detrazioni.</p><div className="hero-actions"><Link className="hero-primary" href="/calcolatore">Calcola il tuo netto</Link><Link className="hero-secondary" href="/come-funziona">Come si calcola</Link></div><div className="hero-benefits"><div><strong>Preciso</strong><span>Regole fiscali 2027</span></div><div><strong>Veloce</strong><span>Risultato immediato</span></div><div><strong>Completo</strong><span>Famiglia e benefit</span></div><div><strong>Gratuito</strong><span>Nessuna registrazione</span></div></div></div>
      <div className="hero-payslip-wrap"><div className="hero-payslip-image"><Image src="/hero-calculator.png" alt="Esempio calcolo stipendio netto: da €30.000 RAL a €1.814 netti al mese con IRPEF, INPS e addizionali 2027" width={1280} height={1280} priority sizes="(max-width: 1024px) 80vw, 560px" /></div></div>
    </div></section>
    <section id="calcolatore" className="section bg-surface"><div className="shell"><div className="section-head"><p className="eyebrow">Simulatore stipendio</p><h2>Quanto guadagni davvero?</h2><p>Inserisci i dati della tua situazione: il risultato si aggiorna mentre compili.</p></div><SalaryCalculator /></div></section>
    <section id="come-funziona" className="method-section"><div className="shell method-panel"><div className="method-heading"><div><p>In 4 passaggi</p><h2>Come si calcola il netto</h2></div><Link href="/calcolatore">Prova il calcolatore</Link></div><div className="method-grid">{[
      {n:"01",icon:ReceiptText,title:"Parti dalla RAL",text:"La retribuzione annua lorda indicata nel contratto.",tag:"es. € 30.000"},
      {n:"02",icon:ShieldCheck,title:"Togli i contributi",text:"INPS a carico del lavoratore, 5,84% in apprendistato.",tag:"− 9,19%"},
      {n:"03",icon:Percent,title:"Calcola l’IRPEF",text:"Tre scaglioni sul reddito imponibile, più le addizionali regionali.",tag:"23% · 33% · 43%"},
      {n:"04",icon:MinusCircle,title:"Sottrai le detrazioni",text:"Lavoro dipendente, cuneo fiscale e familiari riducono l’imposta.",tag:"= il tuo netto"},
    ].map((x)=><article className="method-card" key={x.n}><div className="method-card-top"><span className="method-icon"><x.icon/></span><b>{x.n}</b></div><h3>{x.title}</h3><p>{x.text}</p><small>{x.tag}</small></article>)}</div></div></section>
    <section id="guida" className="knowledge-section"><div className="shell"><div className="knowledge-heading"><div><p>Da sapere</p><h2>Guida al calcolo 2027</h2></div><Link href="/guida-2027" className="knowledge-link">Leggi la guida completa →</Link></div><div className="knowledge-grid">{[
      {icon:BadgeEuro,value:"fino a 1.000 €",title:"Cuneo fiscale",text:"Fino a 20.000 € una quota esente del 7,1%, 5,3% o 4,8%; fra 20.000 e 32.000 € una detrazione di 1.000 €.",badge:"Novità 2027"},
      {icon:Utensils,value:"10 €",suffix:"/ giorno",title:"Buoni pasto",text:"Esenti fino a 10 € se elettronici e 4 € se cartacei; l’eccedenza è tassata (dal 2026)."},
      {icon:Gift,value:"1.000–2.000 €",title:"Fringe benefit",text:"Esentasse fino a 1.000 € l’anno, 2.000 € con figli a carico (2024–2027)."},
      {icon:BriefcaseBusiness,value:"0% tasse",title:"Welfare aziendale",text:"Beni e servizi esenti, offerti a tutti i dipendenti o a intere categorie."},
      {icon:ReceiptText,value:"Stesso calcolo",title:"Part time",text:"Identico al full time: inserisci il lordo annuo che ricevi davvero."},
      {icon:GraduationCap,value:"5,84%",suffix:" INPS",title:"Apprendistato",text:"Si applica il contributo agevolato a carico del lavoratore."},
    ].map((x)=><article className="knowledge-card" key={x.title}><div className="knowledge-card-top"><span><x.icon/></span>{x.badge&&<b>{x.badge}</b>}</div><h3>{x.value}<small>{x.suffix}</small></h3><h4>{x.title}</h4><p>{x.text}</p></article>)}</div></div></section>
    <section className="bg-coral py-16 text-white"><div className="shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="text-sm font-bold uppercase tracking-[.14em] text-white/65">Hai una proposta di lavoro?</p><h2 className="mt-2 font-heading text-4xl md:text-5xl">Scopri quanto vale davvero.</h2></div><Link className="inline-flex h-13 items-center rounded-full bg-white px-7 text-base font-semibold text-ink" href="/calcolatore">Calcola la tua RAL</Link></div></section>

    {/* AI/AEO Optimized FAQ Section - Direct answers for AI extraction */}
    <section id="domande-frequenti" className="faq-section-new" itemScope itemType="https://schema.org/FAQPage">
      <div className="shell">
        <div className="faq-header">
          <div className="faq-header-content">
            <span className="faq-badge"><HelpCircle className="size-4" /> FAQ</span>
            <h2>Domande frequenti</h2>
            <p>Risposte dirette alle domande più cercate sul calcolo del netto in Italia.</p>
          </div>
        </div>
        <div className="faq-grid-new">
          {[
            {
              icon: Wallet,
              q: "Quanto netto rimane da 30.000 euro lordi?",
              a: "Con una RAL di €30.000, lo stipendio netto annuo è circa €23.500-€24.000 (dipende dalla regione). Mensilmente sono circa €1.800-€1.850 netti su 13 mensilità. Il calcolo: €30.000 − €2.757 INPS − €3.200 circa di IRPEF netta e addizionali.",
              highlight: "~€1.814/mese"
            },
            {
              icon: Percent,
              q: "Quali sono le aliquote IRPEF 2027?",
              a: "Le aliquote IRPEF 2027 sono: 23% per redditi fino a €28.000, 33% da €28.001 a €55.000, 43% oltre €55.000. Si applicano a scaglioni: ogni porzione di reddito è tassata con la sua aliquota.",
              highlight: "23% · 33% · 43%"
            },
            {
              icon: PiggyBank,
              q: "Quanto è il contributo INPS dipendente?",
              a: "Il contributo INPS a carico del lavoratore dipendente è del 9,19% dello stipendio lordo. Per gli apprendisti è ridotto al 5,84%. Questi contributi finanziano pensione, malattia e disoccupazione.",
              highlight: "9,19%"
            },
            {
              icon: TrendingDown,
              q: "Cos'è il cuneo fiscale 2027?",
              a: "Il cuneo fiscale 2027 riduce le tasse per redditi fino a €32.000: quota esente del 7,1%-4,8% per redditi fino a €20.000, detrazione fissa di €1.000 per redditi €20.000-€32.000. Aumenta il netto in busta.",
              highlight: "fino a €1.000"
            },
            {
              icon: Calculator,
              q: "Come si calcola lo stipendio netto dalla RAL?",
              a: "Formula: RAL − INPS (9,19%) = imponibile. Su questo applichi IRPEF (23%-33%-43%) + addizionale regionale. Sottrai le detrazioni (lavoro dipendente, cuneo fiscale, familiari). Il risultato è il netto annuo.",
              highlight: "RAL → Netto"
            },
            {
              icon: Landmark,
              q: "Quanto è la detrazione lavoro dipendente?",
              a: "La detrazione 2027 è di €1.955 per redditi fino a €15.000, poi decresce fino ad azzerarsi a €50.000. Per contratti a termine, è proporzionata ai giorni lavorati. Riduce l'IRPEF da pagare.",
              highlight: "fino a €1.955"
            }
          ].map((faq, i) => (
            <article key={i} className="faq-card-new" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <div className="faq-card-icon">
                <faq.icon className="size-5" />
              </div>
              <div className="faq-card-content">
                <div className="faq-card-header">
                  <h3 itemProp="name">{faq.q}</h3>
                  <span className="faq-highlight">{faq.highlight}</span>
                </div>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p className="faq-answer" itemProp="text">{faq.a}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Quick Answer Box - Optimized for Google AI Overview extraction */}
    <section className="formula-section" aria-label="Risposta rapida">
      <div className="shell">
        <div className="formula-container" itemScope itemType="https://schema.org/HowTo">
          <meta itemProp="name" content="Come calcolare lo stipendio netto in Italia" />

          <div className="formula-header">
            <div className="formula-icon">
              <Calculator className="size-6" />
            </div>
            <div>
              <span className="formula-badge">Formula 2027</span>
              <h2>Da lordo a netto</h2>
            </div>
          </div>

          <div className="formula-main" itemProp="description">
            <div className="formula-equation">
              <span className="formula-var">RAL</span>
              <span className="formula-op">−</span>
              <span className="formula-var">INPS <small>9,19%</small></span>
              <span className="formula-op">−</span>
              <span className="formula-var">IRPEF</span>
              <span className="formula-op">−</span>
              <span className="formula-var">Addiz.</span>
              <span className="formula-op">+</span>
              <span className="formula-var">Detraz.</span>
              <span className="formula-op">=</span>
              <span className="formula-result">Netto</span>
            </div>
          </div>

          <div className="formula-example">
            <div className="formula-example-header">
              <CircleDollarSign className="size-5" />
              <span>Esempio con €30.000 RAL</span>
            </div>
            <div className="formula-steps">
              <div className="formula-step" itemProp="step">
                <span className="step-num">1</span>
                <div className="step-content">
                  <span className="step-label">Contributi INPS</span>
                  <span className="step-calc">€30.000 − €2.757 (9,19%)</span>
                  <span className="step-result">= €27.243 imponibile</span>
                </div>
              </div>
              <div className="formula-step" itemProp="step">
                <span className="step-num">2</span>
                <div className="step-content">
                  <span className="step-label">IRPEF + Addizionali</span>
                  <span className="step-calc">€6.266 (23%) + ~€400 regionale</span>
                  <span className="step-result">= €6.666 imposte</span>
                </div>
              </div>
              <div className="formula-step" itemProp="step">
                <span className="step-num">3</span>
                <div className="step-content">
                  <span className="step-label">Detrazioni</span>
                  <span className="step-calc">€1.600 lavoro + €1.000 cuneo</span>
                  <span className="step-result">= €2.600 risparmio</span>
                </div>
              </div>
              <div className="formula-step formula-step-final" itemProp="step">
                <span className="step-num"><Wallet className="size-4" /></span>
                <div className="step-content">
                  <span className="step-label">Stipendio netto</span>
                  <span className="step-final-value">€23.588/anno</span>
                  <span className="step-monthly">€1.814/mese su 13 mensilità</span>
                </div>
              </div>
            </div>
          </div>

          <Link href="/calcolatore" className="formula-cta">
            <span>Calcola il tuo netto esatto</span>
            <ArrowRight className="size-5" />
          </Link>
        </div>
      </div>
    </section>

    <SiteFooter />
  </main>;
}

