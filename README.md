# Netto — Calcolatore Stipendio Netto

Italian gross-to-net salary calculator for employees, tax year **2027**. Enter a gross salary (RAL) and instantly see the estimated monthly and annual net pay, with a transparent breakdown of every deduction — built for workers comparing job offers or trying to understand their payslip.

> ⚠️ Estimates only. This tool is not professional tax advice; always verify figures against your payslip or a qualified consultant (*commercialista*).

## Features

- **Live calculation** — results recalculate as you type, no submit button
- **Full deduction breakdown** — INPS contributions, IRPEF, regional surcharge, municipal surcharge, and tax deductions shown line by line
- **Monthly + annual net** always shown together
- **Contract types** — permanent and fixed-term, including apprentice INPS rate
- **Family deductions** — spouse, children (with share %), and other dependants
- **Regional rates** — effective regional surcharge estimates for all 21 Italian regions
- **Municipal surcharge** — user-entered rate (0–0.8%)
- **URL sharing** — share button copies link with current calculator state
- **PDF export** — print dialog for saving results
- **Italian UI** with `it-IT` currency/number formatting, keyboard-accessible inputs, fully responsive

### Additional calculators

- **Inverse calculator** — find the RAL needed for a target net salary
- **Tredicesima calculator** — see why the 13th month has lower net pay
- **TFR calculator** — estimate severance pay with *rivalutazione* and *tassazione separata*
- **Job offer comparison** — compare offers including RAL, buoni pasto, welfare, bonus, smart working
- **Cashflow visualization** — month-by-month view for 12/13/14 mensilità

## Tax model (2027)

| Item | Value |
|---|---|
| INPS (employee) | 9.19% standard · 5.84% apprentice |
| IRPEF brackets | 23% up to €28,000 · 33% up to €55,000 · 43% above |
| Deductions | Employment, fiscal wedge (*cuneo fiscale*), spouse, child, other relatives |
| Regional surcharge | Effective-rate estimates for all 21 regions |
| Municipal surcharge | User-entered rate (0–0.8%) |

**Note:** The €55k bracket is from the 2027 *manovra* proposal (approved by Camera 22 Dec 2026, awaiting Senate). The calculator clearly labels this as *proposta* until published in Gazzetta Ufficiale.

The tax engine lives in [`lib/salary.ts`](lib/salary.ts) — all yearly constants belong there, not in UI components. Material constants must be verified against Agenzia delle Entrate / INPS before production launch.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4 with shadcn / Base UI primitives (`components/ui`)
- Deployed on Cloudflare via [OpenNext](https://opennext.js.org/cloudflare) + Wrangler
- GitHub Actions workflow regenerates `public/sitemap.xml` on push
- 26 Vitest unit tests for tax boundary conditions

Pages are server-rendered; the interactive calculator is isolated in the client component `components/salary-calculator.tsx`.

## Routes

### Calculators

| Route | Page |
|---|---|
| `/calcolatore` | Main salary calculator |
| `/calcolatore-inverso` | Reverse calculator (net → RAL) |
| `/tredicesima-netta` | 13th month net calculator |
| `/tfr-netto` | Severance pay (TFR) calculator |
| `/confronta-offerte` | Job offer comparison tool |
| `/flusso-di-cassa` | Month-by-month cashflow |

### Guides & reference

| Route | Page |
|---|---|
| `/` | Home |
| `/guida-2027` | 2027 tax guide |
| `/come-funziona` | How it works |
| `/come-si-calcola` | How net pay is calculated |
| `/come-leggere-busta-paga` | How to read a payslip |
| `/detrazioni-lavoro-dipendente` | Employment deductions |
| `/addizionali-regionali` | Regional surcharge rates |
| `/esempi-ral` | RAL-to-net examples |
| `/ccnl` | Collective contracts overview |
| `/glossario` | Payroll/tax glossary (50+ terms) |
| `/domande-frequenti` | FAQ (60+ questions) |

### Legal & info

| Route | Page |
|---|---|
| `/chi-siamo` | About us |
| `/metodologia-e-fonti` | Methodology & sources |
| `/privacy` | Privacy policy |
| `/cookie-policy` | Cookie policy |
| `/termini-di-utilizzo` | Terms of use |
| `/contatti` | Contact |

## Getting started

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> When `package.json` changes, run `npm install` and commit `package-lock.json` in the same commit — CI uses `npm ci`, which fails if the lockfile is out of sync.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests |
| `npm run preview` | Build and preview on Cloudflare locally |
| `npm run deploy` | Build and deploy to Cloudflare |
| `npm run upload` | Build and upload a new Worker version |
| `npm run cf-typegen` | Generate Cloudflare env types |

Before handoff, run `npm run build` and `npm run lint`.

## Project structure

```
app/                  Routes, layout, favicon (icon.svg)
components/           UI components; salary-calculator.tsx is the main client component
components/ui/        shadcn / Base UI primitives
lib/salary.ts         Tax engine (source of truth for calculations)
lib/salary.test.ts    Unit tests for tax boundary conditions
public/sitemap.xml    Generated by CI — do not edit by hand
.github/workflows/    Sitemap build/update workflow
```

## Roadmap

- Verify official 2027 regional tables, including progressive regional brackets
- Replace placeholder contact email in Privacy, Contatti, and Termini pages
- Add a compliant cookie-consent manager when analytics/ads are introduced
- When 2027 manovra is published in Gazzetta Ufficiale: update calculator accordingly and remove *proposta* labels
