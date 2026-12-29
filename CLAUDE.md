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
- INPS: standard 9.19%; apprentice 5.84%.
- **Normativa vigente:** 23% to €28k, 33% to €50k, 43% above (L. 199/2025).
- **Proposta manovra 2027:** 33% extended to €55k (approved by Camera 22 Dec 2026, awaiting Senate).
- Calculator currently uses €55k scenario with clear labelling in UI and metodologia page.
- Once published in Gazzetta Ufficiale, remove "proposta" label; if not approved, revert to €50k.
- Includes employment, fiscal-wedge, spouse, child, and other-relative deductions.
- Regional rates are currently effective estimates, not complete official bracket tables.
- Municipal surcharge is not modelled because no municipality field exists.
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

## Pending production work
- Verify official 2027 regional tables and handle progressive regional brackets.
- Replace placeholder contact email in Privacy, Contatti, and Termini pages.
- Add a compliant cookie-consent manager only when analytics/ads are introduced.
- When 2027 manovra is published in Gazzetta Ufficiale: update calculator to use €55k or €50k accordingly and remove "proposta" labels.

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
