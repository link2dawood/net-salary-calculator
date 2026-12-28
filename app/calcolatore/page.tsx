import Link from "next/link";
import { SalaryCalculator } from "@/components/salary-calculator";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema, FinancialCalculatorSchema } from "@/components/seo-schemas";

export const metadata = {
  title: "Calcolatore stipendio netto 2027 dalla RAL",
  description: "Usa il calcolatore gratuito 2027: RAL, regione, mensilità e familiari a carico per stimare netto mensile e annuo con dettaglio di INPS, IRPEF e detrazioni.",
  alternates: { canonical: "/calcolatore" },
  openGraph: {
    title: "Calcolatore stipendio netto 2027 dalla RAL | Quanto Prendo Netto",
    description: "Usa il calcolatore gratuito 2027: RAL, regione, mensilità e familiari a carico per stimare netto mensile e annuo con dettaglio di INPS, IRPEF e detrazioni.",
  },
};
export default function CalculatorPage(){return <><PageHeader/><BreadcrumbSchema items={[{ name: "Home", url: "https://quantoprendonetto.it" },{ name: "Calcolatore", url: "https://quantoprendonetto.it/calcolatore" }]} /><FinancialCalculatorSchema /><main className="standalone-page"><section className="shell"><div className="standalone-hero"><p className="eyebrow">Calcolatore gratuito</p><h1>Calcolatore stipendio netto 2027</h1><p>Inserisci RAL, regione, mensilità e familiari a carico. Il risultato si aggiorna in tempo reale con INPS, IRPEF, detrazioni e cuneo fiscale.</p></div><SalaryCalculator/><div className="page-note-grid"><article><b>Come usarlo</b><p>Inserisci la RAL indicata nel contratto, scegli regione e mensilità, poi completa solo le informazioni che riguardano la tua situazione.</p></article><article><b>Cosa include</b><p>INPS, IRPEF 2027, detrazione da lavoro dipendente, cuneo fiscale, familiari, addizionale regionale e welfare.</p></article><article><b>Limiti della stima</b><p>CCNL, comune, altri redditi e detrazioni personali possono modificare il netto effettivo in busta paga.</p></article></div><div className="related-links"><p>Approfondisci</p><div><Link href="/come-funziona">Come funziona il calcolo</Link><Link href="/guida-2027">Guida fiscale 2027</Link><Link href="/come-si-calcola">Dettaglio completo</Link></div></div></section></main><SiteFooter/></>}
