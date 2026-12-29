import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/seo-schemas";

export const metadata = {
  title: "Guida stipendio netto 2027: regole e novità",
  description: "Guida chiara allo stipendio netto 2027: scaglioni IRPEF, cuneo fiscale, detrazioni, addizionali e tredicesima, con esempi pratici e fonti ufficiali.",
  alternates: { canonical: "/guida-2027" },
  openGraph: {
    title: "Guida stipendio netto 2027: regole e novità | Quanto Prendo Netto",
    description: "Guida chiara allo stipendio netto 2027: scaglioni IRPEF, cuneo fiscale, detrazioni, addizionali e tredicesima, con esempi pratici e fonti ufficiali.",
  },
};
const topics=[
 ["IRPEF","23% · 33% · 43%","Tre scaglioni: fino a 28.000 €, da 28.000 a 55.000 €, e oltre 55.000 €."],
 ["Cuneo fiscale","fino a 1.000 €","Una somma esente sotto 20.000 €; una detrazione aggiuntiva fra 20.000 e 40.000 €."],
 ["Buoni pasto","10 € al giorno","Soglia esente per i buoni elettronici dal 2026; per quelli cartacei il limite è 4 €."],
 ["Fringe benefit","1.000–2.000 €","La soglia più alta riguarda i lavoratori con figli fiscalmente a carico."],
 ["Apprendistato","5,84% INPS","Contribuzione agevolata a carico del lavoratore rispetto all’aliquota ordinaria."],
 ["Famiglia","Detrazioni mirate","Coniuge, figli tra 21 e 30 anni e altri familiari possono ridurre l’imposta."],
];
export default function Guide2027(){return <><PageHeader/><BreadcrumbSchema items={[{ name: "Home", url: "https://quantoprendonetto.it" },{ name: "Guida 2027", url: "https://quantoprendonetto.it/guida-2027" }]} /><main className="standalone-page"><section className="shell"><div className="standalone-hero"><p className="eyebrow">Anno fiscale 2027</p><h1>Guida allo stipendio netto 2027</h1><p className="quick-answer">Lo stipendio netto 2027 si calcola dalla RAL sottraendo contributi INPS (9,19%), IRPEF (23% fino a 28.000 €, 33% fino a 55.000 € secondo la proposta manovra 2027, 43% oltre), detrazioni e addizionali locali.</p><p>Una guida pratica alle soglie che modificano il netto, pensata per leggere un’offerta di lavoro o capire meglio la busta paga.</p></div><div className="topic-grid">{topics.map((t)=><article key={t[0]}><span>{t[0]}</span><h2>{t[1]}</h2><p>{t[2]}</p></article>)}</div><div className="guide-warning"><div><p>Una stima, non una busta paga</p><h2>Il tuo CCNL e il tuo comune possono cambiare il risultato.</h2></div><Link href="/come-si-calcola">Leggi l’approfondimento tecnico</Link></div><div className="related-links"><p>Vai oltre</p><div><Link href="/calcolatore">Calcola il tuo netto</Link><Link href="/esempi-ral">Esempi RAL e netto</Link><Link href="/detrazioni-lavoro-dipendente">Detrazioni 2027</Link><Link href="/come-si-calcola">Dettaglio completo</Link></div></div></section></main><SiteFooter/></>}
