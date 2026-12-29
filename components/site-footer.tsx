import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo light />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/50">
            Calcolatore gratuito dello stipendio netto dalla RAL, aggiornato alle regole fiscali 2027.
          </p>
        </div>
        <div>
          <h3 className="footer-title">Strumenti</h3>
          <div className="footer-links">
            <Link href="/calcolatore">Calcolatore Stipendio</Link>
            <Link href="/calcolatore-inverso">Calcolo Inverso</Link>
            <Link href="/confronta-offerte">Confronta Offerte</Link>
            <Link href="/tfr-netto">Calcolo TFR</Link>
            <Link href="/tredicesima-netta">Tredicesima Netta</Link>
            <Link href="/flusso-di-cassa">Flusso di Cassa</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Approfondimenti</h3>
          <div className="footer-links">
            <Link href="/guida-2027">Guida 2027</Link>
            <Link href="/detrazioni-lavoro-dipendente">Detrazioni</Link>
            <Link href="/addizionali-regionali">Addizionali Regionali</Link>
            <Link href="/esempi-ral">Esempi RAL</Link>
            <Link href="/ccnl">CCNL</Link>
            <Link href="/come-leggere-busta-paga">Leggere Busta Paga</Link>
            <Link href="/glossario">Glossario</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Info</h3>
          <div className="footer-links">
            <Link href="/chi-siamo">Chi siamo</Link>
            <Link href="/contatti">Contatti</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
            <Link href="/termini-e-condizioni">Termini e Condizioni</Link>
          </div>
        </div>
      </div>
      <div className="shell border-t border-white/10 py-6 text-xs text-white/40">
        © 2027 quantoprendonetto. Le stime non sostituiscono una consulenza fiscale o del lavoro.
      </div>
    </footer>
  );
}
