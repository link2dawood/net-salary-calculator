import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { Cookie, Shield, BarChart3, Settings, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Cookie policy",
  description: "Informativa completa sull'uso dei cookie su Quanto Prendo Netto: tipologie, finalità, durata e come gestire le tue preferenze.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    title: "Cookie policy | Quanto Prendo Netto",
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

          <div className="privacy-grid" style={{ marginTop: "2rem" }}>
            <article className="privacy-card">
              <span><Shield className="size-5" /></span>
              <h2>Cookie tecnici necessari</h2>
              <p>
                Essenziali per il funzionamento del sito. Permettono la navigazione,
                l&apos;accesso alle aree sicure e il corretto caricamento delle pagine.
                Non possono essere disattivati.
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
            </article>

            <article className="privacy-card">
              <span><BarChart3 className="size-5" /></span>
              <h2>Cookie analitici</h2>
              <p>
                Ci aiutano a capire come i visitatori interagiscono con il sito,
                raccogliendo informazioni in forma anonima e aggregata per migliorare
                contenuti e funzionalità.
              </p>
              <div className="cookie-table">
                <div className="cookie-row">
                  <span className="cookie-name">_ga</span>
                  <span className="cookie-provider">Google Analytics</span>
                  <span className="cookie-duration">2 anni</span>
                </div>
                <div className="cookie-row">
                  <span className="cookie-name">_ga_*</span>
                  <span className="cookie-provider">Google Analytics</span>
                  <span className="cookie-duration">2 anni</span>
                </div>
              </div>
            </article>

            <article className="privacy-card">
              <span><Cookie className="size-5" /></span>
              <h2>Cookie di preferenza</h2>
              <p>
                Permettono al sito di ricordare le tue scelte (come la regione selezionata
                nel calcolatore) per offrirti un&apos;esperienza più personalizzata
                nelle visite successive.
              </p>
              <div className="cookie-table">
                <div className="cookie-row">
                  <span className="cookie-name">calculator_prefs</span>
                  <span className="cookie-provider">quantoprendonetto.it</span>
                  <span className="cookie-duration">1 anno</span>
                </div>
              </div>
            </article>

            <article className="privacy-card">
              <span><Settings className="size-5" /></span>
              <h2>Gestione delle preferenze</h2>
              <p>
                Puoi modificare le tue preferenze sui cookie in qualsiasi momento.
                I cookie tecnici necessari non possono essere disattivati in quanto
                essenziali per il funzionamento del sito.
              </p>
              <button className="cookie-settings-btn" type="button">
                Gestisci preferenze cookie
              </button>
            </article>
          </div>

          <div className="prose-section">
            <h2>2. Base giuridica</h2>
            <p>
              I cookie tecnici necessari sono installati sulla base del nostro legittimo
              interesse a garantire il funzionamento e la sicurezza del sito (art. 6.1.f GDPR).
            </p>
            <p>
              Per i cookie analitici e di preferenza, la base giuridica è il tuo consenso
              (art. 6.1.a GDPR), che puoi revocare in qualsiasi momento tramite il pannello
              di gestione delle preferenze.
            </p>

            <h2>3. Come disabilitare i cookie dal browser</h2>
            <p>
              Oltre al pannello di gestione, puoi controllare e cancellare i cookie
              direttamente dalle impostazioni del tuo browser. Tieni presente che
              disabilitare i cookie tecnici potrebbe compromettere alcune funzionalità del sito.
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

            <h2>4. Trasferimento dati extra-UE</h2>
            <p>
              Alcuni cookie di terze parti (come Google Analytics) potrebbero comportare
              il trasferimento di dati verso server situati negli Stati Uniti. Google LLC
              aderisce al Data Privacy Framework UE-USA, garantendo un livello di protezione
              adeguato ai sensi della decisione di adeguatezza della Commissione Europea.
            </p>

            <h2>5. Diritti dell&apos;interessato</h2>
            <p>
              Ai sensi degli artt. 15-22 del GDPR, hai diritto di accesso, rettifica,
              cancellazione, limitazione del trattamento, portabilità dei dati e opposizione.
              Per esercitare questi diritti, contattaci all&apos;indirizzo indicato di seguito.
            </p>

            <h2>6. Aggiornamenti</h2>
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
            <a href="mailto:quantoprendonetti@gmail.com">quantoprendonetti@gmail.com</a>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/privacy">Privacy policy</Link>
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
