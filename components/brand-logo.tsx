import Link from "next/link";

export function BrandLogo({light=false}:{light?:boolean}){
  return <Link href="/" className={`brand-logo ${light?"brand-logo-light":"brand-logo-dark"}`} aria-label="quantoprendonetto — Homepage">
    <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true">
      <rect x="1" y="1" width="42" height="42" rx="13" className="brand-mark-bg"/>
      <circle cx="20.5" cy="20.5" r="9.5" fill="none" className="brand-mark-ring" strokeWidth="5"/>
      <path d="M27 27l7.5 7.5" className="brand-mark-tail" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="35" cy="35" r="4" className="brand-mark-dot"/>
    </svg>
    <span className="brand-wordmark"><span>Quanto</span><strong>Prendo</strong><span>Netto</span></span>
  </Link>
}
