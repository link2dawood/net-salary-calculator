import Link from "next/link";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

const links = [
  ["Calcolatore", "/calcolatore"],
  ["Confronta Offerte", "/confronta-offerte"],
  ["Guida 2027", "/guida-2027"],
  ["FAQ", "/domande-frequenti"],
  ["Contatti", "/contatti"],
] as const;

export function PageHeader({ dark = false }: { dark?: boolean }) {
  return (
    <header className={`site-header ${dark ? "home-header" : ""}`}>
      <div className="shell flex h-18 items-center justify-between">
        <BrandLogo light={dark} />
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="hidden rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white md:inline-flex"
          href="/calcolatore"
        >
          Calcola ora
        </Link>
        <details className="mobile-menu md:hidden">
          <summary aria-label="Apri il menu">
            <Menu />
          </summary>
          <nav>
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
