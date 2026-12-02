# Netto — Project Memory

## Product
- Italian gross-to-net salary calculator for employees, tax year 2026.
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
- Routes: `/`, `/calcolatore`, `/come-funziona`, `/guida-2026`, `/come-si-calcola`, `/privacy`.

## Tax model
- INPS: standard 9.19%; apprentice 5.84%.
- 2026 IRPEF brackets: 23% to €28k, 33% to €50k, 43% above.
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
- Verify official 2026 regional tables and handle progressive regional brackets.
- Add municipality/addizionale comunale support.
- Replace placeholder legal owner/contact details.
- Add a compliant cookie-consent manager only when analytics/ads are introduced.
- Consider URL-shareable inputs, PDF export, reverse net-to-gross calculator, and tests for tax boundaries.
