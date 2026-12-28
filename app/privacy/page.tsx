import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { Shield, Calculator, FileText, Mail, Users, AlertCircle, Server } from "lucide-react";

export const metadata = {
  title: "Privacy policy",
  description: "Come Quanto Prendo Netto tratta i tuoi dati: calcolo nel browser, nessuna registrazione, nessun Analytics o AdSense attivi. Leggi diritti e contatti privacy.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy policy | Quanto Prendo Netto",
    description: "Come Quanto Prendo Netto tratta i tuoi dati: calcolo nel browser, nessuna registrazione.",
  },
};

const sections = [
  {
    icon: Mail,
    title: "1. Contatto privacy",
    content: "Per qualsiasi domanda su questa informativa o sui tuoi dati personali puoi scrivere a quantoprendonetti@gmail.com."
  },
  {
    icon: Calculator,
    title: "2. Dati del calcolatore",
    content: "Il calcolatore di stipendio netto funziona nel browser dell'utente. I valori inseriti (RAL, regione, mensilità, familiari a carico e altre opzioni) non vengono inviati ai nostri server, non richiedono registrazione e non vengono salvati da noi."
  },
  {
    icon: Server,
    title: "3. Dati di navigazione e log tecnici",
    content: "Come ogni sito web, l'infrastruttura di hosting e di rete può generare log tecnici (per esempio indirizzo IP, data e ora della richiesta, pagina richiesta, browser) necessari per sicurezza, funzionamento e prevenzione degli abusi. Base giuridica: legittimo interesse alla sicurezza e al funzionamento del sito."
  },
  {
    icon: Shield,
    title: "4. Cookie e tracciamento — situazione attuale",
    content: "Attualmente il sito non utilizza Google Analytics, Google AdSense né altri strumenti di profilazione pubblicitaria. Sono utilizzati solo eventuali cookie o tecnologie strettamente tecniche, descritti nella Cookie policy.",
    highlight: true
  },
  {
    icon: FileText,
    title: "5. Modulo di contatto e email",
    content: "Se ci scrivi tramite il modulo di contatto o via email, trattiamo nome, indirizzo email, oggetto e contenuto del messaggio solo per leggere e rispondere alla tua richiesta. Base giuridica: esecuzione di misure richieste dall'interessato. Non usiamo i dati per marketing e non li cediamo a terzi per finalità commerciali."
  },
  {
    icon: Users,
    title: "6. I tuoi diritti",
    content: "Puoi esercitare i diritti previsti dagli articoli 15-22 GDPR: accesso, rettifica, cancellazione, limitazione, opposizione e portabilità, scrivendo a quantoprendonetti@gmail.com. Puoi inoltre proporre reclamo al Garante per la protezione dei dati personali."
  },
];

export default function Privacy() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Privacy policy", url: "https://quantoprendonetto.it/privacy" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Ultimo aggiornamento: dicembre 2026</p>
            <h1>Privacy policy</h1>
            <p>
              Questa informativa descrive come quantoprendonetto.it tratta i dati
              personali dei suoi utenti, ai sensi del Regolamento (UE) 2016/679 (GDPR)
              e della normativa italiana applicabile.
            </p>
          </div>

          <div className="privacy-grid">
            {sections.map((s) => (
              <article key={s.title} className={`privacy-card ${s.highlight ? "privacy-card-highlight" : ""}`}>
                <span><s.icon className="size-5" /></span>
                <h2>{s.title}</h2>
                <p>{s.content}</p>
                {s.title.includes("Cookie") && (
                  <p className="mt-2">
                    <Link href="/cookie-policy" className="text-coral hover:underline">
                      Consulta la cookie policy →
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="metodologia-section" style={{ marginTop: "2rem" }}>
            <h2>7. Minori</h2>
            <p>
              Il sito non è rivolto a minori di 14 anni e non raccogliamo
              consapevolmente loro dati personali tramite modulo o email.
            </p>
          </div>

          <div className="metodologia-section">
            <h2>8. Modifiche</h2>
            <p>
              Aggiorneremo questa informativa quando cambieranno strumenti o trattamenti.
              La data in testa alla pagina indica l&apos;ultima versione.
            </p>
          </div>

          {/* Nota per futuro Analytics/AdSense */}
          <div className="metodologia-alert metodologia-alert-info" style={{ marginTop: "2rem" }}>
            <div className="metodologia-alert-icon">
              <AlertCircle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Nota per futuri aggiornamenti</h2>
              <p>
                Prima di attivare Google Analytics e/o Google AdSense aggiorneremo
                questa informativa indicando i dati raccolti, le finalità, la base giuridica
                (consenso per cookie non tecnici) e i tempi di conservazione. Installeremo
                un banner di consenso conforme e bloccheremo gli strumenti finché l&apos;utente
                non acconsente.
              </p>
            </div>
          </div>

          <div className="guide-warning">
            <div>
              <p>Hai domande sulla privacy?</p>
              <h2>Contattaci per qualsiasi chiarimento.</h2>
            </div>
            <a href="mailto:quantoprendonetti@gmail.com">quantoprendonetti@gmail.com</a>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/cookie-policy">Cookie policy</Link>
              <Link href="/contatti">Contatti</Link>
              <Link href="/termini-di-utilizzo">Termini di utilizzo</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
