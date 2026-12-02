import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Guida stipendio netto 2026",
  description: "Soglie, scaglioni IRPEF, cuneo fiscale, welfare e benefit per il calcolo dello stipendio netto 2026.",
  alternates: { canonical: "/guida-2026" },
};
const topics=[
 ["IRPEF","23% · 33% · 43%","Tre scaglioni: fino a 28.000 €, da 28.000 a 50.000 €, e oltre 50.000 €."],
 ["Cuneo fiscale","fino a 1.000 €","Una somma esente sotto 20.000 €; una detrazione aggiuntiva fra 20.000 e 40.000 €."],
 ["Buoni pasto","8 € al giorno","Soglia esente per i buoni elettronici; per quelli cartacei il limite è 4 €."],
 ["Fringe benefit","1.000–2.000 €","La soglia più alta riguarda i lavoratori con figli fiscalmente a carico."],
 ["Apprendistato","5,84% INPS","Contribuzione agevolata a carico del lavoratore rispetto all’aliquota ordinaria."],
 ["Famiglia","Detrazioni mirate","Coniuge, figli tra 21 e 30 anni e altri familiari possono ridurre l’imposta."],
];
export default function Guide2026(){return <><PageHeader/><main className="standalone-page"><section className="shell"><div className="standalone-hero"><p className="eyebrow">Anno fiscale 2026</p><h1>Le regole che contano davvero.</h1><p>Una guida pratica alle soglie che modificano il netto, pensata per leggere un’offerta di lavoro o capire meglio la busta paga.</p></div><div className="topic-grid">{topics.map((t)=><article key={t[0]}><span>{t[0]}</span><h2>{t[1]}</h2><p>{t[2]}</p></article>)}</div><div className="guide-warning"><div><p>Una stima, non una busta paga</p><h2>Il tuo CCNL e il tuo comune possono cambiare il risultato.</h2></div><Link href="/come-si-calcola">Leggi l’approfondimento tecnico</Link></div><div className="related-links"><p>Vai oltre</p><div><Link href="/calcolatore">Calcola il tuo netto</Link><Link href="/come-funziona">Come funziona</Link><Link href="/come-si-calcola">Dettaglio completo</Link></div></div></section></main><SiteFooter/></>}
