import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { BreadcrumbSchema } from "@/components/seo-schemas";
import { calculateSalary, euro, type SalaryInputs } from "@/lib/salary";
import { Calculator, AlertCircle, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Esempi RAL e netto mensile 2027",
  description: "Tabella di esempi da RAL a netto mensile e annuo per le fasce più cercate, con ipotesi dichiarate, regione di riferimento e link al calcolatore.",
  alternates: { canonical: "/esempi-ral" },
  openGraph: {
    title: "Esempi RAL e netto mensile 2027 | Quanto Prendo Netto",
    description: "Tabella di esempi da RAL a netto mensile e annuo per le fasce più cercate, con ipotesi dichiarate e link al calcolatore.",
  },
};

// RAL values commonly searched
const ralBands = [20000, 25000, 28000, 30000, 32000, 35000, 40000, 45000, 50000, 55000, 60000, 70000, 80000];

// Calculate for each RAL band
function calculateExample(ral: number) {
  const baseInputs: SalaryInputs = {
    ral,
    region: "Lombardia",
    months: 13,
    apprentice: false,
    permanent: true,
    days: 365,
    children: 0,
    childShare: 1,
    spouse: false,
    relatives: 0,
    includeBonus: true,
    welfare: 0,
  };

  const r12 = calculateSalary({ ...baseInputs, months: 12 });
  const r13 = calculateSalary({ ...baseInputs, months: 13 });
  const r14 = calculateSalary({ ...baseInputs, months: 14 });

  return {
    ral,
    nettoAnnuo: r13.annualNet,
    mensile12: r12.monthlyNet,
    mensile13: r13.monthlyNet,
    mensile14: r14.monthlyNet,
    percentuale: (r13.annualNet / ral * 100).toFixed(1),
    inps: r13.inps,
    irpef: r13.netIrpef,
    detrazioni: r13.deductions,
  };
}

const examples = ralBands.map(calculateExample);

export default function EsempiRalPage() {
  return (
    <>
      <PageHeader />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://quantoprendonetto.it" },
        { name: "Esempi RAL", url: "https://quantoprendonetto.it/esempi-ral" }
      ]} />
      <main className="standalone-page">
        <section className="shell">
          <div className="standalone-hero">
            <p className="eyebrow">Tabella di riferimento</p>
            <h1>Esempi: dalla RAL al netto</h1>
            <p className="quick-answer">
              Quanto netto rimane da 30.000 € di RAL? Circa 1.814 € al mese su 13 mensilità (Lombardia).
              Consulta la tabella per le fasce più cercate e usa il calcolatore per il tuo caso esatto.
            </p>
          </div>

          {/* Ipotesi dichiarate */}
          <div className="esempi-assumptions">
            <h2>Ipotesi di calcolo</h2>
            <div className="esempi-assumptions-grid">
              <div><strong>Regione:</strong> Lombardia (addizionale 1,59%)</div>
              <div><strong>Contratto:</strong> Tempo indeterminato, intero anno</div>
              <div><strong>Familiari:</strong> Nessuno a carico</div>
              <div><strong>Welfare:</strong> Non incluso</div>
              <div><strong>Comunale:</strong> Non modellata (il netto reale sarà leggermente inferiore)</div>
              <div><strong>IRPEF:</strong> Proposta manovra 2027 (33% fino a 55.000 €)</div>
            </div>
          </div>

          {/* Main table */}
          <div className="esempi-table-section">
            <h2>Da RAL a netto mensile</h2>
            <div className="esempi-table-wrap">
              <table className="esempi-table">
                <thead>
                  <tr>
                    <th>RAL</th>
                    <th>Netto annuo</th>
                    <th>12 mensilità</th>
                    <th>13 mensilità</th>
                    <th>14 mensilità</th>
                    <th>% netto</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {examples.map((ex) => (
                    <tr key={ex.ral}>
                      <td className="ral-cell">{euro(ex.ral)}</td>
                      <td><strong>{euro(ex.nettoAnnuo)}</strong></td>
                      <td>{euro(ex.mensile12)}</td>
                      <td className="highlight-cell">{euro(ex.mensile13)}</td>
                      <td>{euro(ex.mensile14)}</td>
                      <td>{ex.percentuale}%</td>
                      <td>
                        <Link
                          href={`/calcolatore?ral=${ex.ral}`}
                          className="esempi-calc-link"
                          title={`Calcola netto per ${euro(ex.ral)} RAL`}
                        >
                          <Calculator className="size-4" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Perché il netto non cresce proporzionalmente */}
          <div className="esempi-info-section">
            <div className="esempi-info-header">
              <TrendingUp className="size-6 text-coral" />
              <h2>Perché il netto non cresce in proporzione?</h2>
            </div>
            <p>
              All&apos;aumentare della RAL, l&apos;aliquota marginale IRPEF cresce (da 23% a 33% a 43%)
              mentre le detrazioni si riducono fino ad azzerarsi. Un aumento di 1.000 € lordi produce
              quindi meno di 1.000 € netti, e la differenza è maggiore per RAL alte.
            </p>
            <div className="esempi-marginal-grid">
              <div className="esempi-marginal-card">
                <span>Fino a 28.000 €</span>
                <strong>~77% resta a te</strong>
                <p>Aliquota 23% + detrazioni piene</p>
              </div>
              <div className="esempi-marginal-card">
                <span>28.000 – 50.000 €</span>
                <strong>~62% resta a te</strong>
                <p>Aliquota 33% + detrazioni decrescenti</p>
              </div>
              <div className="esempi-marginal-card">
                <span>Oltre 55.000 €</span>
                <strong>~55% resta a te</strong>
                <p>Aliquota 43% + zero detrazioni</p>
              </div>
            </div>
          </div>

          {/* Nota importante */}
          <div className="metodologia-alert metodologia-alert-warning">
            <div className="metodologia-alert-icon">
              <AlertCircle className="size-5" />
            </div>
            <div className="metodologia-alert-content">
              <h2>Stima indicativa</h2>
              <p>
                Questi valori sono stime basate sulle ipotesi dichiarate. Il tuo netto reale
                dipende da regione, comune, CCNL, familiari a carico e altre voci.
                Usa il <Link href="/calcolatore">calcolatore</Link> con i tuoi dati per una stima personalizzata.
              </p>
            </div>
          </div>

          <div className="guide-warning">
            <div>
              <p>Calcola il tuo caso esatto</p>
              <h2>Inserisci la tua RAL e personalizza ogni voce.</h2>
            </div>
            <Link href="/calcolatore">Calcola ora</Link>
          </div>

          <div className="related-links">
            <p>Pagine correlate</p>
            <div>
              <Link href="/calcolatore">Calcolatore</Link>
              <Link href="/detrazioni-lavoro-dipendente">Detrazioni 2027</Link>
              <Link href="/guida-2027">Guida 2027</Link>
              <Link href="/domande-frequenti#categoria-1">FAQ RAL e netto</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
