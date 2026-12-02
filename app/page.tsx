import Link from "next/link";
import Image from "next/image";
import { BadgeEuro, BriefcaseBusiness, Gift, GraduationCap, HelpCircle, MinusCircle, Percent, ReceiptText, ShieldCheck, Utensils } from "lucide-react";
import { SalaryCalculator } from "@/components/salary-calculator";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema, SpeakableSchema, TaxFactsTable, FinancialCalculatorSchema } from "@/components/seo-schemas";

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

    {/* Hidden semantic content for AI extraction - TaxFactsTable contains key data */}
    <TaxFactsTable />

    <PageHeader dark />
    <section id="top" className="hero hero-original"><div className="shell grid min-h-[680px] items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.1fr_.9fr]">
      <div className="hero-copy"><p className="hero-kicker">Aliquote IRPEF 2026 aggiornate</p><h1>Dal lordo al netto, in un minuto.</h1><p className="hero-intro">Inserisci la tua RAL e scopri quanto ricevi davvero ogni mese: contributi INPS, IRPEF, addizionali e detrazioni calcolati per te.</p><div className="hero-actions"><Link className="hero-primary" href="/calcolatore">Calcola il tuo netto</Link><Link className="hero-secondary" href="/come-funziona">Come si calcola</Link></div><div className="hero-benefits"><div><strong>Preciso</strong><span>Regole fiscali 2026</span></div><div><strong>Veloce</strong><span>Risultato immediato</span></div><div><strong>Completo</strong><span>Famiglia e benefit</span></div><div><strong>Gratuito</strong><span>Nessuna registrazione</span></div></div></div>
      <div className="hero-payslip-wrap"><div className="hero-payslip-image"><Image src="/hero-calculator.png" alt="Esempio calcolo stipendio netto: da €30.000 RAL a €1.814 netti al mese con IRPEF, INPS e addizionali 2026" width={1080} height={1080} priority sizes="(max-width: 1024px) 80vw, 560px" /></div></div>
    </div></section>
    <section id="calcolatore" className="section bg-surface"><div className="shell"><div className="section-head"><p className="eyebrow">Simulatore stipendio</p><h2>Quanto guadagni davvero?</h2><p>Inserisci i dati della tua situazione: il risultato si aggiorna mentre compili.</p></div><SalaryCalculator /></div></section>
    <section id="come-funziona" className="method-section"><div className="shell method-panel"><div className="method-heading"><div><p>In 4 passaggi</p><h2>Come si calcola il netto</h2></div><Link href="/calcolatore">Prova il calcolatore</Link></div><div className="method-grid">{[
      {n:"01",icon:ReceiptText,title:"Parti dalla RAL",text:"La retribuzione annua lorda indicata nel contratto.",tag:"es. € 30.000"},
      {n:"02",icon:ShieldCheck,title:"Togli i contributi",text:"INPS a carico del lavoratore, 5,84% in apprendistato.",tag:"− 9,19%"},
      {n:"03",icon:Percent,title:"Calcola l’IRPEF",text:"Tre scaglioni sul reddito imponibile, più le addizionali regionali.",tag:"23% · 33% · 43%"},
      {n:"04",icon:MinusCircle,title:"Sottrai le detrazioni",text:"Lavoro dipendente, cuneo fiscale e familiari riducono l’imposta.",tag:"= il tuo netto"},
    ].map((x)=><article className="method-card" key={x.n}><div className="method-card-top"><span className="method-icon"><x.icon/></span><b>{x.n}</b></div><h3>{x.title}</h3><p>{x.text}</p><small>{x.tag}</small></article>)}</div></div></section>
    <section id="guida" className="knowledge-section"><div className="shell"><div className="knowledge-heading"><div><p>Da sapere</p><h2>Guida al calcolo 2026</h2></div><Link href="/guida-2026" className="knowledge-link">Leggi la guida completa →</Link></div><div className="knowledge-grid">{[
      {icon:BadgeEuro,value:"fino a 1.000 €",title:"Cuneo fiscale",text:"Fino a 20.000 € una quota esente del 7,1%, 5,3% o 4,8%; fra 20.000 e 32.000 € una detrazione di 1.000 €.",badge:"Novità 2026"},
      {icon:Utensils,value:"8 €",suffix:"/ giorno",title:"Buoni pasto",text:"Esenti fino a 8 € se elettronici e 4 € se cartacei; l’eccedenza è tassata."},
      {icon:Gift,value:"1.000–2.000 €",title:"Fringe benefit",text:"Esentasse fino a 1.000 € l’anno, 2.000 € con figli a carico (2024–2027)."},
      {icon:BriefcaseBusiness,value:"0% tasse",title:"Welfare aziendale",text:"Beni e servizi esenti, offerti a tutti i dipendenti o a intere categorie."},
      {icon:ReceiptText,value:"Stesso calcolo",title:"Part time",text:"Identico al full time: inserisci il lordo annuo che ricevi davvero."},
      {icon:GraduationCap,value:"5,84%",suffix:" INPS",title:"Apprendistato",text:"Si applica il contributo agevolato a carico del lavoratore."},
    ].map((x)=><article className="knowledge-card" key={x.title}><div className="knowledge-card-top"><span><x.icon/></span>{x.badge&&<b>{x.badge}</b>}</div><h3>{x.value}<small>{x.suffix}</small></h3><h4>{x.title}</h4><p>{x.text}</p></article>)}</div></div></section>
    <section className="bg-coral py-16 text-white"><div className="shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="text-sm font-bold uppercase tracking-[.14em] text-white/65">Hai una proposta di lavoro?</p><h2 className="mt-2 font-heading text-4xl md:text-5xl">Scopri quanto vale davvero.</h2></div><Link className="inline-flex h-13 items-center rounded-full bg-white px-7 text-base font-semibold text-ink" href="/calcolatore">Calcola la tua RAL</Link></div></section>

    {/* AI/AEO Optimized FAQ Section - Direct answers for AI extraction */}
    <section id="domande-frequenti" className="faq-section section bg-surface" itemScope itemType="https://schema.org/FAQPage">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Domande frequenti</p>
          <h2>Come calcolare lo stipendio netto</h2>
          <p>Risposte dirette alle domande più cercate sul calcolo del netto in Italia.</p>
        </div>
        <div className="faq-grid grid gap-4 md:grid-cols-2">
          {[
            {
              q: "Quanto netto rimane da 30.000 euro lordi?",
              a: "Con una RAL di €30.000, lo stipendio netto annuo è circa €23.500-€24.000 (dipende dalla regione). Mensilmente sono circa €1.800-€1.850 netti su 13 mensilità. Il calcolo: €30.000 − €2.757 INPS − €4.300 circa di IRPEF e addizionali + detrazioni."
            },
            {
              q: "Quali sono le aliquote IRPEF 2026?",
              a: "Le aliquote IRPEF 2026 sono: 23% per redditi fino a €28.000, 33% da €28.001 a €50.000, 43% oltre €50.000. Si applicano a scaglioni: ogni porzione di reddito è tassata con la sua aliquota."
            },
            {
              q: "Quanto è il contributo INPS dipendente?",
              a: "Il contributo INPS a carico del lavoratore dipendente è del 9,19% dello stipendio lordo. Per gli apprendisti è ridotto al 5,84%. Questi contributi finanziano pensione, malattia e disoccupazione."
            },
            {
              q: "Cos'è il cuneo fiscale 2026?",
              a: "Il cuneo fiscale 2026 riduce le tasse per redditi fino a €32.000: quota esente del 7,1%-4,8% per redditi fino a €20.000, detrazione fissa di €1.000 per redditi €20.000-€32.000. Aumenta il netto in busta."
            },
            {
              q: "Come si calcola lo stipendio netto dalla RAL?",
              a: "Formula: RAL − INPS (9,19%) = imponibile. Su questo applichi IRPEF (23%-33%-43%) + addizionale regionale. Sottrai le detrazioni (lavoro dipendente, cuneo fiscale, familiari). Il risultato è il netto annuo."
            },
            {
              q: "Quanto è la detrazione lavoro dipendente?",
              a: "La detrazione 2026 è di €1.955 per redditi fino a €15.000, poi decresce fino ad azzerarsi a €55.000. Per contratti a termine, è proporzionata ai giorni lavorati. Riduce l'IRPEF da pagare."
            }
          ].map((faq, i) => (
            <article key={i} className="faq-card rounded-2xl border border-ink/5 bg-white p-5 shadow-sm" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
              <h3 className="mb-3 flex items-start gap-3 font-heading text-lg text-ink" itemProp="name">
                <HelpCircle className="mt-0.5 size-5 shrink-0 text-coral" />
                {faq.q}
              </h3>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p className="faq-answer text-[15px] leading-relaxed text-ink/70" itemProp="text">{faq.a}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Quick Answer Box - Optimized for Google AI Overview extraction */}
    <section className="section bg-white" aria-label="Risposta rapida">
      <div className="shell">
        <div className="quick-answer mx-auto max-w-3xl rounded-2xl border-2 border-coral/20 bg-coral/5 p-6 md:p-8" itemScope itemType="https://schema.org/HowTo">
          <meta itemProp="name" content="Come calcolare lo stipendio netto in Italia" />
          <h2 className="mb-4 font-heading text-2xl text-ink">Formula rapida: da lordo a netto</h2>
          <div className="space-y-3 text-[15px] leading-relaxed text-ink/80" itemProp="description">
            <p><strong>Stipendio netto</strong> = RAL − INPS (9,19%) − IRPEF − Addizionale regionale + Detrazioni</p>
            <p><strong>Esempio con €30.000 RAL:</strong></p>
            <ol className="ml-5 list-decimal space-y-1">
              <li itemProp="step">€30.000 − €2.757 (INPS 9,19%) = €27.243 imponibile</li>
              <li itemProp="step">IRPEF: €6.266 (23% su €27.243) + addizionale regionale ~€400</li>
              <li itemProp="step">Detrazioni lavoro dipendente: ~€1.600 + cuneo fiscale: ~€1.000</li>
              <li itemProp="step">Netto annuo: ~€23.700 → <strong>€1.823/mese su 13 mensilità</strong></li>
            </ol>
          </div>
          <Link href="/calcolatore" className="mt-5 inline-flex items-center gap-2 font-semibold text-coral hover:underline">
            Calcola il tuo netto esatto →
          </Link>
        </div>
      </div>
    </section>

    <SiteFooter />
  </main>;
}

