import Link from "next/link";

export function BrandLogo({light=false}:{light?:boolean}){
  return <Link href="/" className={`brand-logo ${light?"brand-logo-light":"brand-logo-dark"}`} aria-label="quantoprendonetto — Homepage">
    <svg className="brand-mark" viewBox="0 0 180 180" aria-hidden="true">
      <rect x="31" y="18" width="86" height="112" rx="13" fill={light ? "#FFFFFF" : "#FFFFFF"}/>
      <path d="M91 18v17a10 10 0 0 0 10 10h16" fill="none" stroke={light ? "#DCE2EF" : "#DCE2EF"} strokeWidth="5" strokeLinejoin="round"/>
      <rect x="44" y="34" width="45" height="6" rx="3" fill="#68718C" opacity=".55"/>
      <rect x="44" y="47" width="32" height="5" rx="2.5" fill="#DCE2EF"/>
      <text x="73" y="99" textAnchor="middle" fontFamily="Inter, Arial, Helvetica, sans-serif" fontSize="48" fontWeight="700" fill="#080B2E">€</text>
      <rect x="67" y="76" width="83" height="91" rx="15" fill="#FFFFFF"/>
      <rect x="78" y="87" width="61" height="17" rx="5" fill="#080B2E"/>
      <g fill="#DCE2EF">
        <rect x="79" y="113" width="14" height="12" rx="4"/><rect x="101" y="113" width="14" height="12" rx="4"/><rect x="123" y="113" width="14" height="12" rx="4"/>
        <rect x="79" y="132" width="14" height="12" rx="4"/><rect x="101" y="132" width="14" height="12" rx="4"/>
      </g>
      <rect x="123" y="132" width="14" height="24" rx="4" fill="#E64B5D"/>
    </svg>
    <span className="brand-wordmark"><span>Quanto</span><strong>Prendo</strong><span>Netto</span></span>
  </Link>
}
