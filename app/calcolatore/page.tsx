import Link from "next/link";
import { SalaryCalculator } from "@/components/salary-calculator";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Calcolatore stipendio netto 2026",
  description: "Calcola il netto mensile dalla RAL con contributi, IRPEF, detrazioni, familiari e welfare.",
  alternates: { canonical: "/calcolatore" },
};
export default function CalculatorPage(){return <><PageHeader/><main className="standalone-page"><section className="shell"><div className="standalone-hero"><p className="eyebrow">Calcolatore 2026</p><h1>La tua RAL, finalmente chiara.</h1><p>Personalizza ogni voce e osserva in tempo reale come contributi, imposte, famiglia e benefit influenzano il tuo stipendio.</p></div><SalaryCalculator/><div className="page-note-grid"><article><b>Come usarlo</b><p>Inserisci la RAL indicata nel contratto, scegli regione e mensilità, poi completa solo le informazioni che riguardano la tua situazione.</p></article><article><b>Cosa include</b><p>INPS, IRPEF 2026, detrazione da lavoro dipendente, cuneo fiscale, familiari, addizionale regionale e welfare.</p></article><article><b>Limiti della stima</b><p>CCNL, comune, altri redditi e detrazioni personali possono modificare il netto effettivo in busta paga.</p></article></div><div className="related-links"><p>Approfondisci</p><div><Link href="/come-funziona">Come funziona il calcolo</Link><Link href="/guida-2026">Guida fiscale 2026</Link><Link href="/come-si-calcola">Dettaglio completo</Link></div></div></section></main><SiteFooter/></>}
