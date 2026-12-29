import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { Shield, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Cookie Policy",
  description: "Informativa completa sull'uso dei cookie su Quanto Prendo Netto: tipologie, finalità, durata e come gestire le tue preferenze.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    title: "Cookie Policy | Quanto Prendo Netto",
    description: "Informativa completa sull'uso dei cookie su Quanto Prendo Netto: tipologie, finalità, durata e come gestire le tue preferenze.",
  },
};

export default function CookiePolicy() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Cookie policy", url: "https://quantoprendonetto.it/cookie-policy" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Ultimo aggiornamento: dicembre 2026</p>
            <h1>Cookie policy</h1>
            <p>
              Questa informativa descrive quali cookie e tecnologie di tracciamento
              utilizza quantoprendonetto.it, le loro finalità e come puoi gestire
              le tue preferenze.
            </p>
          </div>

          <div className="prose-section">
            <h2>1. Cosa sono i cookie</h2>
            <p>
              I cookie sono piccoli file di testo che i siti web salvano sul tuo dispositivo
              (computer, smartphone, tablet) quando li visiti. Vengono utilizzati per far
              funzionare i siti in modo efficiente, migliorare l&apos;esperienza utente,
              ricordare le tue preferenze e raccogliere informazioni statistiche anonime.
            </p>
            <p>
              I cookie possono essere &quot;di sessione&quot; (cancellati alla chiusura del browser)
              o &quot;persistenti&quot; (rimangono sul dispositivo per un periodo definito).
              Possono essere impostati dal sito che visiti (&quot;cookie di prima parte&quot;)
              o da altri siti (&quot;cookie di terze parti&quot;).
            </p>
          </div>

          <div className="privacy-grid" style={{ marginTop: "2rem", gridTemplateColumns: "1fr" }}>
            <article className="privacy-card">
              <span><Shield className="size-5" /></span>
              <h2>Cookie tecnici necessari</h2>
              <p>
                Questo sito utilizza esclusivamente cookie tecnici essenziali per il
                funzionamento. Permettono la navigazione, la protezione da attacchi
                automatizzati e il corretto caricamento delle pagine. Non raccolgono
                dati personali e non possono essere disattivati.
              </p>
              <div className="cookie-table">
                <div className="cookie-row">
                  <span className="cookie-name">__cf_bm</span>
                  <span className="cookie-provider">Cloudflare</span>
                  <span className="cookie-duration">30 min</span>
                </div>
                <div className="cookie-row">
                  <span className="cookie-name">_cfuvid</span>
                  <span className="cookie-provider">Cloudflare</span>
                  <span className="cookie-duration">Sessione</span>
                </div>
              </div>
              <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#66677b" }}>
                Non utilizziamo cookie analitici, di profilazione o di terze parti
                per finalità pubblicitarie.
              </p>
            </article>
          </div>

          <div className="prose-section">
            <h2>2. Base giuridica</h2>
            <p>
              I cookie tecnici necessari sono installati sulla base del nostro legittimo
              interesse a garantire il funzionamento e la sicurezza del sito (art. 6.1.f GDPR).
              Non è richiesto il consenso per questi cookie in quanto strettamente necessari
              per l&apos;erogazione del servizio.
            </p>

            <h2>3. Come gestire i cookie dal browser</h2>
            <p>
              Puoi controllare e cancellare i cookie direttamente dalle impostazioni
              del tuo browser. Tieni presente che disabilitare i cookie tecnici potrebbe
              compromettere alcune funzionalità del sito.
            </p>
            <ul className="browser-links">
              <li>
                <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">
                  Google Chrome <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a href="https://support.mozilla.org/it/kb/protezione-antitracciamento-avanzata-firefox-desktop" target="_blank" rel="noopener noreferrer">
                  Mozilla Firefox <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a href="https://support.apple.com/it-it/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">
                  Safari <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a href="https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">
                  Microsoft Edge <ExternalLink className="size-3" />
                </a>
              </li>
            </ul>

            <h2>4. Diritti dell&apos;interessato</h2>
            <p>
              Ai sensi degli artt. 15-22 del GDPR, hai diritto di accesso, rettifica,
              cancellazione, limitazione del trattamento, portabilità dei dati e opposizione.
              Per esercitare questi diritti, contattaci all&apos;indirizzo indicato di seguito.
            </p>

            <h2>5. Aggiornamenti</h2>
            <p>
              Questa cookie policy può essere aggiornata periodicamente. La data dell&apos;ultimo
              aggiornamento è indicata in cima alla pagina. Ti invitiamo a consultarla
              regolarmente.
            </p>
          </div>

          <div className="guide-warning">
            <div>
              <p>Hai domande sui cookie?</p>
              <h2>Contattaci per qualsiasi chiarimento.</h2>
            </div>
            <a href="mailto:hi@quantoprendonetto.it">hi@quantoprendonetto.it</a>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/privacy-policy">Privacy policy</Link>
              <Link href="/contatti">Contatti</Link>
              <Link href="/termini-e-condizioni">Termini di utilizzo</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
