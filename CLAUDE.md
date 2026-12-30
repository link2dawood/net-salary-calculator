# Netto — Project Memory

## Product
- Italian gross-to-net salary calculator for employees, tax year 2027.
- Primary audience: workers comparing offers or trying to understand a payslip.
- Brand: `quantoprendonetto`; editorial financial design using ink navy, coral red, warm off-white, Fraunces headings and DM Sans UI text. The adaptive geometric wordmark is implemented in `components/brand-logo.tsx`; favicon is `app/icon.svg`.
- Main benchmark: calcolastipendionetto.it. Our advantages are clarity, live feedback, explicit breakdowns, modern responsive UI, and less intrusive monetisation.

## Source of truth
- Product teardown: `../calcolastipendionetto.it – Full Functional Report.md`.
- Visual reference: `../Net Salary Calculator – Site Design.html`.
- Tax engine: `lib/salary.ts`.
- Never present the calculator as professional tax advice.

## Architecture
- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.
- Shadcn/Base UI primitives live in `components/ui`.
- Main interactive client component: `components/salary-calculator.tsx`.
- Keep pages server-rendered; isolate stateful UI in client components.
- Routes: `/`, `/calcolatore`, `/come-funziona`, `/guida-2027`, `/come-si-calcola`, `/chi-siamo`, `/privacy-policy`, `/cookie-policy`, `/termini-e-condizioni`, `/metodologia-e-fonti`, `/contatti`, `/domande-frequenti`, `/detrazioni-lavoro-dipendente`, `/esempi-ral`, `/addizionali-regionali`, `/tredicesima-netta`, `/calcolatore-inverso`, `/tfr-netto`, `/glossario`, `/come-leggere-busta-paga`, `/confronta-offerte`, `/flusso-di-cassa`, `/ccnl`.

## Tax model
- INPS: standard 9.19%; apprentice 5.84%. +1% above prima fascia (€56,224 in 2026; 2027 value to verify) is now implemented.
- **Normativa vigente:** 23% to €28k, 33% to €50k, 43% above (L. 199/2025).
- **Legge di Bilancio 2027:** 33% extended to €55k — approved by Senate 29 Dec 2026, awaiting Gazzetta Ufficiale publication.
- Calculator uses €55k IRPEF scenario with labelling in UI and metodologia page.
- Once published in Gazzetta Ufficiale, update labels with law number/date; if not approved, revert to €50k.
- Employment deduction (_detrazione lavoro dipendente_) correctly tapers to €50k (fixed 29 Dec 2026).
- Includes employment, fiscal-wedge, spouse, child, and other-relative deductions.
- Fringe benefit cliff (€1k/€2k with children threshold) now implemented — amounts above threshold become fully taxable.
- Regional rates are currently effective estimates, not complete official bracket tables.
- Municipal surcharge uses flat user-entered rate (0–0.8%); no bracket/exemption logic.
- Every material tax constant must be verified against Agenzia delle Entrate/INPS before production launch.
- Put future yearly constants/configuration in the tax module, not UI components.

## UX conventions
- Calculator recalculates immediately; no submit is required.
- Inputs must remain keyboard accessible and labels must be explicit.
- Permanent contracts disable days worked; zero children disables child-share controls.
- Results always include both monthly and annual net plus transparent deductions.
- Italian UI copy; decimal/currency formatting uses `it-IT`.
- Minimum body size is 16px; small text is only for secondary notes.

## Context and memory management
- Read this file before modifying product behavior.
- Keep this file current when architecture, tax assumptions, routes, naming, or major UX behavior changes.
- Record durable decisions here; do not add transient debugging notes or task logs.
- Before handoff, run `npm run build` and `npm run lint` and note any unresolved limitation.

## Pending production work (from QA audit 29 Dec 2026)

### P0 — Critical
- Fix intermittent 500/Cloudflare 1102 errors on first load; add uptime/5xx alerting.

### P1 — High priority
- ~~**Fix deduction taper** to €50k~~ ✓ Fixed 29 Dec 2026 in `lib/salary.ts` and all text references.
- ~~**Fix Italian number parsing**~~ ✓ Added `parseItalianNumber()` in `lib/salary.ts`. Accepts Italian formats, rejects negatives with error, clamps extreme values.
- ~~**Implement fringe benefit cliff**~~ ✓ Above €1k (€2k with children) entire amount becomes taxable. UI shows warning.
- ~~**Fix TFR calculator**~~ ✓ Fixed quota formula (`RAL/13.5 × 0.995`), fixed separate-tax base (excludes revaluation).
- ~~**Fix cash-flow tool**~~ ✓ Annual total now equals main calculator's annualNet.
- ~~**Fix reverse calculator**~~ ✓ Validate on blur instead of per-keystroke. Added regional surcharge + bonus to breakdown.
- ~~**Fix comparison tool**~~ ✓ Proper tie handling; bonus now taxed (~50%); smart working shown separately from cash value.
- Add `www` DNS record + redirect (currently NXDOMAIN).
- ~~Replace email~~ ✓ Already `hi@quantoprendonetto.it` in all pages.
- ~~Fix cookie policy contradiction~~ ✓ Removed GA (not configured), removed fake consent button, updated policy to list only Cloudflare technical cookies.
- ~~Add /privacy redirect~~ ✓ Added /privacy → /privacy-policy and other policy aliases in next.config.ts.

### P2 — Medium priority
- ~~Implement official regional brackets/exemptions~~ ✓ Full 21-region bracket system with cliffs (Lazio €35k, Friuli €15k, Trento €30k, Umbria €28k, Valle d'Aosta €15k), detrazioni (Bolzano €700/€300, Umbria €150), marginal rates. 14 confirmed-2027, 7 carry-over (labelled).
- ~~Implement +1% INPS above prima fascia~~ ✓ Applied above €56,224 (2026 threshold).
- ~~Pro-rate cuneo for part-year contracts~~ ✓ taxWedgeDeduction and taxWedgeExempt now multiplied by dayFactor.
- ~~Add somma aggiuntiva line to breakdown at low incomes~~ ✓ Shows "Somma cuneo fiscale" when taxWedgeExempt > 0.
- ~~Share link to encode all inputs~~ ✓ Added share button that encodes all state parameters.
- ~~Fix content contradictions~~ ✓ Updated homepage/esempi examples to match calculator (€1,814, €23,588).
- ~~Update outdated law~~ ✓ Meal vouchers €10 (was €8), premi 1% (was 10%), removed obsolete decontribuzione 7.19/6.19%.
- ~~Unique FAQs per page~~ ✓ Moved FAQSchema from layout to homepage + /domande-frequenti only. Fixed dateModified 2027-01-01 → 2026-12-29.
- Verify official 2027 regional tables.
- When 2027 law is in Gazzetta Ufficiale: update labels with law number/date.

### P3 — Polish
- ~~Add reset button to calculator~~ ✓ 3-column layout with Condividi, PDF, Reset buttons.
- ~~Icon button aria-labels~~ ✓ Added to Share, PDF, Reset buttons.
- ~~Radiogroup semantics~~ ✓ Toggle component now uses role="radiogroup"/role="radio" with aria-checked and aria-label.
- ~~Error text announcements~~ ✓ RAL error and fringe benefit warning use role="alert" for screen readers.
- ~~Responsive nav breakpoint~~ ✓ Mobile menu now triggers at lg (1024px) instead of md (768px), fixing 919px cramped state.
- ~~Consistent Italian number formatting~~ ✓ Added pct() helper; all percentages now use Italian locale (comma decimal).
- Performance audit (Lighthouse/PSI not yet measured).

## Recently completed (Dec 2026)
- Removed fake AggregateRating 4.8/5 from structured data (Google policy risk).
- Created `/metodologia-e-fonti` with official sources, changelog, and vigente vs proposta labelling.
- Created `/cookie-policy`, `/termini-e-condizioni`, `/contatti` pages.
- Updated `/privacy-policy` and `/chi-siamo` with comprehensive content.
- Created `/domande-frequenti` with 60+ categorised FAQs.
- Updated sitemap with real lastModified dates (not crawl time).
- Updated header nav (Calcolatore, Guida 2027, FAQ, Metodologia) and footer with all trust pages.
- Added unique title/meta/H1 for all pages per SEO requirements.
- Added 2027 accuracy labelling (vigente vs proposta) throughout UI and schemas.
- Added BreadcrumbList schema to all pages for technical SEO.
- Created `/detrazioni-lavoro-dipendente` with tables, formulas, examples, and official sources.
- Created `/esempi-ral` with RAL-to-netto table for common bands (20k-80k), linked to calculator.
- Updated footer with 4-column layout: Strumenti, Approfondimenti, Info.
- Created `/addizionali-regionali` with 21 regions, rates, impact comparison.
- Created `/tredicesima-netta` with mini-calculator explaining lower net on 13th month.
- Created `/calcolatore-inverso` with binary search inverse calculator (netto→RAL).
- Created `/tfr-netto` with TFR calculator (severance pay with rivalutazione and tassazione separata).
- Created `/glossario` with 50+ payroll/tax terms with links to relevant pages.
- Created `/come-leggere-busta-paga` with comprehensive guide to reading Italian payslips.
- Created `/confronta-offerte` with job offer comparison tool (RAL, buoni pasto, welfare, bonus, smart working).
- Created `/flusso-di-cassa` with month-by-month cashflow visualization (12/13/14 mensilità).
- Created `/ccnl` with overview of main Italian collective contracts (Metalmeccanico, Commercio, etc.).
- Updated footer with all new tools (6 calculators) and approfondimenti (7 guides).
- Added URL-shareable calculator inputs (share button copies link with current state).
- Added PDF export via print dialog for calculator results.
- Added 26 Vitest unit tests for tax boundary conditions in `lib/salary.test.ts`.
- Added addizionale comunale input (user-entered 0–0.8% rate) to calculator and tax engine.
- Updated header nav to include Confronta Offerte.
