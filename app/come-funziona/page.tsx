import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/seo-schemas";

export const metadata = {
  title: "Come funziona il calcolo del netto",
  description: "Scopri in 4 passi come dalla RAL si arriva allo stipendio netto 2027: contributi INPS, IRPEF, detrazioni e addizionali, con un esempio completo da 30.000 €.",
  alternates: { canonical: "/come-funziona" },
  openGraph: {
    title: "Come funziona il calcolo del netto | Quanto Prendo Netto",
    description: "Scopri in 4 passi come dalla RAL si arriva allo stipendio netto 2027: contributi INPS, IRPEF, detrazioni e addizionali.",
  },
};
const steps=[
  ["01","RAL: il punto di partenza","È la retribuzione annua lorda concordata. Include tutte le mensilità previste, ma non coincide con quanto arriva sul conto."],
  ["02","Contributi previdenziali","La quota INPS del lavoratore viene sottratta per determinare il reddito imponibile fiscale. Il modello usa il 9,19%, o 5,84% per l’apprendistato."],
  ["03","IRPEF e addizionali","L’imponibile attraversa gli scaglioni del 23%, 33% e 43%. A questo importo si aggiunge la componente regionale."],
  ["04","Detrazioni e netto","Detrazione da lavoro, cuneo fiscale e familiari riducono l’imposta. Welfare e bonus spettanti completano il netto annuo."],
];
export default function HowPage(){return <><PageHeader/><BreadcrumbSchema items={[{ name: "Home", url: "https://quantoprendonetto.it" },{ name: "Come funziona", url: "https://quantoprendonetto.it/come-funziona" }]} /><main className="standalone-page"><section className="shell"><div className="standalone-hero"><p className="eyebrow">In 4 passaggi</p><h1>Come funziona il calcolo</h1><p>Una spiegazione visuale delle quattro trasformazioni che portano dalla RAL contrattuale al bonifico mensile.</p></div><div className="process-list">{steps.map((s)=><article key={s[0]}><span>{s[0]}</span><div><h2>{s[1]}</h2><p>{s[2]}</p></div></article>)}</div><div className="worked-example"><p>Esempio semplice</p><h2>Con una RAL di 30.000 €</h2><div><span>RAL<strong>30.000 €</strong></span><span>INPS<strong>− 2.757 €</strong></span><span>Imposte stimate<strong>− 3.655 €</strong></span><span>Netto annuo<strong>≈ 23.588 €</strong></span></div><Link href="/calcolatore">Prova con i tuoi dati</Link></div><div className="related-links"><p>Continua a leggere</p><div><Link href="/guida-2027">Guida fiscale 2027</Link><Link href="/come-si-calcola">Approfondimento tecnico</Link><Link href="/calcolatore">Vai al calcolatore</Link></div></div></section></main><SiteFooter/></>}
