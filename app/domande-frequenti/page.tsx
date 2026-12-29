import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema, FAQSchema } from "@/components/seo-schemas";
import { Calculator, HelpCircle, Landmark, Percent, PiggyBank, TrendingDown, Users, Wallet, Briefcase, Home, Gift, FileText } from "lucide-react";

export const metadata = {
  title: "Domande frequenti stipendio netto 2027",
  description: "120 risposte chiare sullo stipendio netto 2027: RAL, IRPEF, INPS, detrazioni, cuneo fiscale e tredicesima. Trova la tua risposta e prova il calcolatore.",
  alternates: { canonical: "/domande-frequenti" },
  openGraph: {
    title: "Domande frequenti stipendio netto 2027 | Quanto Prendo Netto",
    description: "120 risposte chiare sullo stipendio netto 2027: RAL, IRPEF, INPS, detrazioni, cuneo fiscale e tredicesima.",
  },
};

const categories = [
  {
    id: "categoria-1",
    icon: Wallet,
    title: "1. Basi: RAL, lordo e netto",
    faqs: [
      { q: "Che cos'è la RAL?", a: "La RAL è la Retribuzione Annua Lorda: lo stipendio annuo prima di contributi INPS, IRPEF e addizionali. Comprende le mensilità previste dal contratto, quindi tredicesima ed eventuale quattordicesima." },
      { q: "Che differenza c'è tra stipendio lordo e netto?", a: "Il lordo è l'importo contrattuale prima delle trattenute. Il netto è ciò che ricevi in busta paga dopo contributi INPS, IRPEF al netto delle detrazioni e addizionali locali." },
      { q: "Come si calcola lo stipendio netto dalla RAL?", a: "Si parte dalla RAL, si sottraggono i contributi INPS (9,19%), si calcola l'IRPEF sull'imponibile, si applicano detrazioni e cuneo fiscale, si aggiungono le addizionali e si divide per le mensilità." },
      { q: "Stessa RAL, netto diverso: perché succede?", a: "Contano regione e comune di residenza, tipo di contratto, giorni lavorati, familiari a carico, altre entrate e voci accessorie come premi o welfare." },
      { q: "Il netto annuo diviso per 13 è uguale a ogni busta paga?", a: "No. È una media: tredicesima e quattordicesima hanno regole proprie, le addizionali sono trattenute a rate e a dicembre arriva il conguaglio." },
      { q: "Che cos'è l'imponibile fiscale?", a: "È la base su cui si calcola l'IRPEF. Per un dipendente è la RAL meno i contributi INPS deducibili. Non coincide con la RAL." },
      { q: "Quanto prendo netto con 30.000 € di RAL?", a: "Dipende da regione e situazione familiare. Con 13 mensilità e senza familiari il netto mensile si colloca intorno ai 1.800 €, ma usa il calcolatore con i tuoi dati." },
      { q: "Perché il netto non cresce in proporzione alla RAL?", a: "Perché all'aumentare del reddito crescono aliquota marginale e addizionali, mentre detrazioni e cuneo fiscale si riducono fino ad azzerarsi." },
    ],
    link: { href: "/calcolatore", text: "Calcola il tuo stipendio netto →" },
  },
  {
    id: "categoria-2",
    icon: Percent,
    title: "2. IRPEF e scaglioni",
    faqs: [
      { q: "Quali sono le aliquote IRPEF 2027?", a: "Normativa vigente: 23% fino a 28.000 €, 33% tra 28.000 e 50.000 €, 43% oltre. Proposta manovra 2027: 33% fino a 55.000 € (in attesa di approvazione definitiva)." },
      { q: "Le aliquote IRPEF si applicano a tutto il reddito?", a: "No, sono marginali: ogni aliquota colpisce solo la fetta di reddito dentro il suo scaglione. Superare uno scaglione non fa crollare il netto." },
      { q: "Che cos'è l'aliquota marginale?", a: "È la percentuale di trattenute che colpisce l'ultimo euro guadagnato. Include IRPEF, addizionali e la riduzione di detrazioni. È il valore giusto da guardare per un aumento." },
      { q: "Che differenza c'è tra IRPEF lorda e netta?", a: "L'IRPEF lorda è calcolata con gli scaglioni. L'IRPEF netta è ciò che resta dopo le detrazioni. Se le detrazioni superano l'imposta lorda, l'IRPEF netta si azzera." },
      { q: "Quando non si paga IRPEF da dipendente?", a: "Intorno a 8.500 € di reddito annuo la detrazione da 1.955 € può azzerare l'IRPEF lorda. Restano però contributi INPS e addizionali locali." },
      { q: "Cosa cambia tra 2026 e 2027?", a: "Se la manovra 2027 viene approvata, il 33% si estende fino a 55.000 € solo per il 2027: risparmio fino a 500 €/anno per chi supera 50.000 € di imponibile." },
    ],
    link: { href: "/guida-2027", text: "Guida alle aliquote IRPEF 2027 →" },
  },
  {
    id: "categoria-3",
    icon: Landmark,
    title: "3. Detrazioni per lavoro dipendente",
    faqs: [
      { q: "Che cos'è la detrazione per lavoro dipendente?", a: "È uno sconto sull'IRPEF lorda riservato ai redditi da lavoro dipendente. Riduce l'imposta e il suo importo dipende dal reddito complessivo e dai giorni lavorati." },
      { q: "Quanto vale la detrazione nel 2027?", a: "Fino a 15.000 € vale 1.955 € annui. Tra 15.000 e 28.000 € parte da valori più alti e si riduce; tra 28.000 e 50.000 € cala fino a zero. Oltre 50.000 € non spetta." },
      { q: "Le detrazioni si applicano sulla tredicesima?", a: "Le detrazioni annue sono ripartite sulle mensilità ordinarie; tredicesima e quattordicesima sono tassate senza detrazioni, quindi il loro netto è più basso." },
      { q: "Che differenza c'è tra deduzione e detrazione?", a: "La deduzione riduce l'imponibile prima del calcolo (come i contributi INPS). La detrazione riduce direttamente l'IRPEF già calcolata." },
    ],
    link: { href: "/metodologia-e-fonti", text: "Metodologia e fonti →" },
  },
  {
    id: "categoria-4",
    icon: TrendingDown,
    title: "4. Cuneo fiscale e trattamento integrativo",
    faqs: [
      { q: "Che cos'è il taglio del cuneo fiscale?", a: "È l'insieme di misure che riduce la differenza tra costo del lavoro e netto. Dal 2025 è una somma esente per redditi bassi e una detrazione per redditi medi." },
      { q: "Come funziona la somma aggiuntiva del cuneo?", a: "Se il reddito non supera 20.000 €, il datore paga una somma esente: 7,1% fino a 8.500 €, 5,3% fino a 15.000 €, 4,8% fino a 20.000 €, massimo 960 €/anno." },
      { q: "Come funziona l'ulteriore detrazione?", a: "Per redditi tra 20.000 e 32.000 € spetta una detrazione di 1.000 € annui che si riduce progressivamente fino a 40.000 € dove si azzera." },
      { q: "Trattamento integrativo: quanto vale?", a: "Fino a 1.200 €/anno (~100 €/mese) per dipendenti con reddito fino a 15.000 € e imposta lorda sufficiente. Non è tassato." },
    ],
    link: { href: "/guida-2027", text: "Guida al cuneo fiscale 2027 →" },
  },
  {
    id: "categoria-5",
    icon: PiggyBank,
    title: "5. Contributi INPS",
    faqs: [
      { q: "Quanto è il contributo INPS dipendente?", a: "Il contributo a carico del lavoratore dipendente è del 9,19% dello stipendio lordo. Per gli apprendisti è ridotto al 5,84%." },
      { q: "A cosa servono i contributi INPS?", a: "Finanziano pensione, malattia, maternità e disoccupazione (NASpI). Sono deducibili dal reddito, quindi riducono l'imponibile IRPEF." },
      { q: "Il contributo dell'1% aggiuntivo cos'è?", a: "Si applica sulla parte di retribuzione che supera la prima fascia di retribuzione pensionabile (circa 55.000 €/anno). È già incluso nel nostro calcolo." },
    ],
    link: { href: "/come-si-calcola", text: "Come calcoliamo i contributi →" },
  },
  {
    id: "categoria-6",
    icon: Home,
    title: "6. Addizionali regionali e comunali",
    faqs: [
      { q: "Che cos'è l'addizionale regionale IRPEF?", a: "È un'imposta aggiuntiva sull'imponibile IRPEF, con aliquote diverse per regione (da ~1,2% a ~3,3%). Riduce il netto rispetto ai soli scaglioni nazionali." },
      { q: "Il calcolatore include l'addizionale comunale?", a: "No, non ancora. L'addizionale comunale (fino a 0,8%) richiede il comune di residenza. È il principale limite attuale della stima." },
      { q: "Come vengono trattenute le addizionali?", a: "L'addizionale regionale è trattenuta a rate da gennaio a novembre dell'anno successivo. Quella comunale si paga in parte in acconto e in parte a saldo." },
    ],
    link: { href: "/metodologia-e-fonti", text: "Fonti per le aliquote regionali →" },
  },
  {
    id: "categoria-7",
    icon: Calculator,
    title: "7. Mensilità, tredicesima e quattordicesima",
    faqs: [
      { q: "La tredicesima è tassata di più?", a: "No, ma è tassata senza detrazioni perché queste sono già distribuite sulle 12 mensilità ordinarie. Per questo il netto sembra proporzionalmente più basso." },
      { q: "Come si calcola la tredicesima netta?", a: "Si prende 1/13 della RAL, si sottraggono INPS e IRPEF (senza detrazioni), si aggiunge la quota di addizionali. Il risultato è il netto in busta a dicembre." },
      { q: "Con 14 mensilità il netto annuo cambia?", a: "No, il netto annuo resta uguale: cambiano solo le quote mensili. Con 14 mensilità ogni busta è più leggera, ma ne ricevi una in più." },
    ],
    link: { href: "/calcolatore", text: "Calcola con la tua mensilità →" },
  },
  {
    id: "categoria-8",
    icon: Briefcase,
    title: "8. Contratti, part-time e apprendistato",
    faqs: [
      { q: "Part-time: il calcolo è diverso?", a: "No. Inserisci la RAL effettiva che ricevi (proporzionata alle ore) e il calcolo funziona allo stesso modo di un full-time." },
      { q: "Apprendistato: perché il netto è più alto?", a: "Perché i contributi INPS a carico del lavoratore sono ridotti al 5,84% invece del 9,19%. L'imponibile resta più alto e le imposte sono le stesse." },
      { q: "Contratto a termine: cambiano le detrazioni?", a: "Le detrazioni sono rapportate ai giorni lavorati nell'anno. Esiste anche un importo minimo più alto (1.380 € invece di 690 €) per i contratti brevi." },
    ],
    link: { href: "/calcolatore", text: "Seleziona il tuo tipo di contratto →" },
  },
  {
    id: "categoria-9",
    icon: Users,
    title: "9. Famiglia, figli e Assegno Unico",
    faqs: [
      { q: "Le detrazioni per figli esistono ancora?", a: "Sì, ma solo per figli tra 21 e 30 anni. Per i figli sotto i 21 anni le detrazioni sono state sostituite dall'Assegno Unico, pagato da INPS." },
      { q: "Il calcolatore include l'Assegno Unico?", a: "No. L'Assegno Unico non transita in busta paga: viene pagato direttamente da INPS sul conto e va richiesto a parte." },
      { q: "Le detrazioni per coniuge come funzionano?", a: "Se il coniuge è fiscalmente a carico (reddito ≤2.840,51 €/anno), spetta una detrazione che varia da 800 € a 0 € in base al tuo reddito." },
    ],
    link: { href: "/calcolatore", text: "Aggiungi i familiari a carico →" },
  },
  {
    id: "categoria-10",
    icon: FileText,
    title: "10. Busta paga, conguaglio e differenze",
    faqs: [
      { q: "Perché la busta paga è diversa dal calcolatore?", a: "CCNL, straordinari, premi, addizionale comunale, rate di addizionali anni precedenti e conguaglio possono far variare il netto reale rispetto alla stima." },
      { q: "Che cos'è il conguaglio di dicembre?", a: "È il ricalcolo annuale: se le trattenute mensili erano troppo basse o alte rispetto all'imposta dovuta, a dicembre il datore corregge la differenza." },
      { q: "Le addizionali si vedono ogni mese?", a: "No, le addizionali regionali e comunali vengono trattenute a rate nei mesi successivi all'anno di riferimento. Per questo la busta paga può sembrare diversa dalla stima." },
    ],
    link: { href: "/metodologia-e-fonti", text: "Limiti del calcolo →" },
  },
  {
    id: "categoria-11",
    icon: Gift,
    title: "11. TFR, welfare e fringe benefit",
    faqs: [
      { q: "Il TFR è incluso nel netto?", a: "No. Il TFR viene accantonato (o versato a un fondo pensione) e non arriva in busta paga mensile. Lo ricevi alla fine del rapporto di lavoro." },
      { q: "Quanto è la quota annua di TFR?", a: "Circa il 7,4% della RAL (formula: retribuzione/13,5 − 0,50%). Viene rivalutato ogni anno e tassato separatamente alla liquidazione." },
      { q: "I fringe benefit sono tassati?", a: "Sono esenti fino a 1.000 €/anno (2.000 € con figli a carico, 2024–2027). Oltre la soglia, l'intero importo viene tassato." },
      { q: "I buoni pasto quanto incidono?", a: "Sono esenti fino a 10 €/giorno se elettronici (dal 2026), 4 € se cartacei. L'eccedenza concorre al reddito imponibile." },
    ],
    link: { href: "/guida-2027", text: "Guida a welfare e benefit →" },
  },
  {
    id: "categoria-12",
    icon: HelpCircle,
    title: "12. Uso del calcolatore",
    faqs: [
      { q: "Il calcolatore salva i miei dati?", a: "No. Il calcolo avviene nel tuo browser e nessun dato viene inviato ai nostri server. Puoi usarlo in modo completamente anonimo." },
      { q: "Posso calcolare da netto a RAL?", a: "Non ancora. Il calcolatore inverso è in programma: ti permetterà di inserire il netto desiderato e ottenere la RAL necessaria." },
      { q: "Quanto è affidabile la stima?", a: "È una stima indicativa basata sulle regole 2027 dichiarate nella metodologia. Per il netto esatto, confronta con la busta paga o consulta un professionista." },
      { q: "Ho trovato un errore, come lo segnalo?", a: "Scrivici dalla pagina Contatti con RAL, regione e dettagli: correggiamo le segnalazioni verificate e aggiorniamo la metodologia." },
    ],
    link: { href: "/contatti", text: "Segnala un errore →" },
  },
];

export default function FAQ() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Domande frequenti", url: "https://quantoprendonetto.it/domande-frequenti" }
      ]} />
      <FAQSchema />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">FAQ · 60+ risposte</p>
            <h1>Domande frequenti sullo stipendio netto 2027</h1>
            <p>
              Risposte chiare alle domande più cercate sul calcolo del netto in Italia.
              Ogni risposta inizia con la risposta diretta, poi il dettaglio.
            </p>
          </div>

          {/* Category index */}
          <nav className="faq-index">
            {categories.map((cat) => (
              <a key={cat.id} href={`#${cat.id}`} className="faq-index-item">
                <cat.icon className="size-4" />
                <span>{cat.title.split(". ")[1]}</span>
              </a>
            ))}
          </nav>

          {/* FAQ categories */}
          <div className="faq-categories">
            {categories.map((cat) => (
              <section key={cat.id} id={cat.id} className="faq-category">
                <div className="faq-category-header">
                  <div className="faq-category-icon">
                    <cat.icon className="size-5" />
                  </div>
                  <h2>{cat.title}</h2>
                </div>
                <div className="faq-category-list">
                  {cat.faqs.map((faq, i) => (
                    <article key={i} className="faq-item" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                      <h3 itemProp="name">{faq.q}</h3>
                      <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                        <p itemProp="text">{faq.a}</p>
                      </div>
                    </article>
                  ))}
                </div>
                <Link href={cat.link.href} className="faq-category-link">
                  {cat.link.text}
                </Link>
              </section>
            ))}
          </div>

          <div className="guide-warning">
            <div>
              <p>Non trovi la risposta?</p>
              <h2>Contattaci con la tua domanda.</h2>
            </div>
            <Link href="/contatti">Scrivici</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/guida-2027">Guida 2027</Link>
              <Link href="/metodologia-e-fonti">Metodologia</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
