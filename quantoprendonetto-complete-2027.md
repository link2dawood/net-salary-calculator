# Quanto Prendo Netto — Complete Pack 2027 (single file)

Site: https://quantoprendonetto.it/ · Date: 28 December 2026 · Status: audit fixes + ready drafts. Nothing changed on the live site.
Target: rank for **2027** search intent (stipendio netto 2027, calcolo netto 2027, IRPEF 2027) with unique Italian content.
Only contact detail to add: `[PLACEHOLDER: contact email — add here]` (find-and-replace). No owner name/address anywhere in this pack.
Note (one line): GDPR/AdSense may later ask for a data-controller identity — handle that only if/when they ask; it is not built into these drafts.

## Stato regole 2027 (checked 28 Dec 2026, official sources)

| Scenario | IRPEF brackets | Status |
|---|---|---|
| **Normativa vigente** | 23% fino a 28.000 € · **33% tra 28.000 e 50.000 €** · 43% oltre | Law in force (Legge di Bilancio 2026, L. 199/2025). MEF: https://www.mef.gov.it/focus/Principali-misure-della-legge-di-bilancio-2026 |
| **Proposta in discussione (manovra 2027)** | 23% fino a 28.000 € · **33% tra 28.000 e 55.000 €, solo per il 2027** · 43% oltre 55.000 € | Approved by Camera 22 Dec 2026, awaiting Senate final vote expected 29 Dec 2026, then Gazzetta Ufficiale. Max saving 500 €/year, only above 50.000 € imponibile. MEF: https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/ |

Rule for the site: use 2027 in titles/meta/headings (that is what people search), but inside the content always label **normativa vigente** vs **proposta in discussione** until Gazzetta Ufficiale publication. On publication day: remove the "proposta" label, switch calculator to 33% up to 55.000 € for 2027, update verified date + changelog on Metodologia. If not approved: keep vigente brackets. Never present the proposal as law before then — that is the one thing that can hurt a tax site with Google.

## 1. Summary — what is wrong today (verified 28 Dec 2026)

- 7 pages in sitemap: `/`, `/calcolatore`, `/guida-2027`, `/come-funziona`, `/come-si-calcola`, `/chi-siamo`, `/privacy`. Missing: Cookie, Termini/Disclaimer, Contatti + form, Metodologia e fonti, separate FAQ page.
- Same 8 FAQs + identical meta description repeated on all 7 pages; thin guides (`/guida-2027` ~120 unique words); no official sources cited anywhere.
- AggregateRating 4.8/5 (1,250 ratings) appears on every page with no visible reviews — remove or substantiate; self-declared ratings are a Google policy/trust risk.
- Calculator: RAL, regione, mensilità, contratto, familiari, welfare/fringe — but **no comune input**, so addizionale comunale is not modelled (site admits it). Internal inconsistencies (cuneo ceiling €32k vs €40k; example totals mismatch) must be fixed.
- Privacy page contradicts itself on tracking and has no contact email. Confirmed by you: **no Google Analytics, no AdSense now**; planned later — drafts say this accurately, with a marked update-before-enabling section.
- Robots contradicts itself on AI crawlers; sitemap lastmod is fake-fresh (crawl time). PageSpeed scores could not be measured in the audit (Google API rate limit) — no numbers invented; checklist in §7.

## 2. Complete priority order (do top to bottom)

1. **2027 accuracy labelling** — keep 2027 branding/titles, add vigente-vs-proposta labels everywhere (calculator, guida, FAQ, metodologia); fix cuneo/example inconsistencies. Why first: YMYL trust; wrong/future-as-law tax rules are the biggest ranking risk. Effort: low–med.
2. **Remove AggregateRating 4.8/5 (1,250)** unless real visible reviews exist; remove duplicated FAQ schema. Why: Google policy risk. Effort: low.
3. **Publish Metodologia e fonti** (§5.5) with official sources, verified date, inclusions/exclusions, changelog. Why: E-E-A-T; every strong competitor shows sources, this site cites none. Effort: low.
4. **Publish Privacy (§5.2) + Cookie (§5.3)** — email placeholder only, no GA/AdSense now, contact-form section ready. Why: legal + trust; current privacy is contradictory. Effort: low.
5. **Publish Termini + Disclaimer fiscale** (§5.4). Why: only a one-line estimate note exists today. Effort: low.
6. **Rewrite Chi siamo** (§5.1) — project story, method, independence; no owner info, no unverifiable claims. Effort: low.
7. **Add Contatti page + web form** (§5.6): nome/email/oggetto/messaggio, privacy checkbox, honeypot anti-spam, no tracking CAPTCHA. Why: trust + error reports. Effort: med.
8. **Unique title/meta/H1 on every page** (table §4). Why: identical meta on all 7 pages wastes every search snippet. Effort: low.
9. **One separate FAQ page with 120 unique FAQs** (§6); remove the same 8 FAQs from every other page. FAQ schema only if valid/visible — expect no rich result (Google limits FAQ rich results mainly to gov/health since 2023). Effort: med.
10. **Performance sprint to PageSpeed 90+** mobile + desktop on every page, assets included (checklist §7). Do before AdSense makes it harder. Effort: med–high.
11. **Technical SEO**: canonical per page, `lang="it"`/hreflang it, real sitemap lastmod, clean robots, truthful WebApplication + BreadcrumbList schema, 404 page, single HTTPS/www version. Effort: low–med.
12. **Proper internal linking (full map §3.3)**: hub-and-spoke around homepage/calculator; header Calcolatore · Guida 2027 · FAQ · Metodologia; footer Chi siamo · Contatti · Privacy · Cookie · Termini · Metodologia; every page in the §3.3 table gets its IN/OUT links with natural varied Italian anchors; FAQ categories link to the matching ranking page + calculator; no orphan pages, max ~3 clicks from homepage. Effort: low.
13. **Merge/differentiate thin guides**: keep `/come-si-calcola` as deep guide; make `/guida-2027` and `/come-funziona` genuinely unique or merge. Effort: med.
14. **Add addizionale comunale input** (comune lookup or manual % + exemption). Biggest calculator gap vs Il Mio Stipendio Netto (7,897 comuni) and QuantoNetto. Effort: high.
15. **Inverse calculator netto→RAL** + increase simulator with cliff warnings (ranking page R5, §3.2). Table stakes for negotiation intent. Effort: med.
16. **Esempi RAL→netto 2027 — ONE strong page** (R1): table of searched RAL bands with declared assumptions + prefilled calculator links. Not thin per-€100 permutations. Effort: med.
17. **Detrazioni lavoro dipendente 2027 page** (R2): amounts/formulas table, cuneo + trattamento integrativo explained with examples. Effort: low–med.
18. **Addizionali regionali e comunali 2027 tables** (R3) with official Dipartimento delle Finanze sources and update dates; feeds the comune input (14). Effort: med.
19. **Tredicesima e quattordicesima netta** tool + guide (R4). Adjacent intent competitors capture. Effort: med.
20. **TFR netto** tool + guide (R6). Effort: med.
21. **Come leggere la busta paga** guide (R7): voce-by-voce with a worked example payslip table. Effort: med.
22. **Confronto offerte di lavoro** tool (R8): two RALs + welfare/fringe/buoni, marginal keep-rate. Differentiation no competitor combines fully. Effort: med–high.
23. **Glossario stipendio e busta paga** (R9, one anchored page). Effort: low–med.
24. **Persona/CCNL pages only if unique data** (R10): part-time, apprendistato first; CCNL only with dated official minimi and worked examples — otherwise skip. Effort: med each.
25. **Month-by-month cash-flow view** (ordinary months, 13ª/14ª, addizionali instalments, December conguaglio). Strongest unique-data differentiator; competitors only warn about averages. Effort: high.
26. **Only then GA/AdSense**: consent banner, blocked until consent, lazy-loaded ads, updated privacy/cookie first, re-measure PageSpeed. Effort: med.

## 3. Competitor analysis vs THIS calculator

Italian queries checked 28 Dec 2026: "calcolo stipendio netto", "calcolatore RAL netto", "stipendio netto 2026/2027", "da RAL a netto". Core calculation is commoditised; differentiation = comune-level addizionali, inverse/increase tools, satellite tools, dated official-source methodology.

| Competitor | What they have that this calculator lacks | Their limits |
|---|---|---|
| Calcolalo (calcolalo.com) | 3 directions incl. inverse, regional table, law-vs-proposal 2027 section, sources, dated update | No familiari/fringe; comunale manual |
| RalToNetto (raltonetto.it) | Inverse + increase simulator, familiari, TFR/tredicesima/costo azienda links, long FAQ | Regional rates "representative", comunale 0.40% average |
| CalcoloPronto (calcolopronto.com) | Inverse to the euro + cliff warnings, familiari, custom INPS, named author, legal sources | Excludes fringe/premi/public sector |
| Il Mio Stipendio Netto (ilmiostipendionetto.it) | Comune-level addizionale (7,897 comuni), apprendisti 5.84%, 11 curated RAL pages, 9 busta-paga guides, verified test cases | No familiari a carico |
| AppDigital (appdigital.it) | Inverse, regional table, marginal/cliff analysis, official sources | Comunale/INPS manual % |
| ChiaroENetto (chiaroenetto.it) | Splits ordinary month vs tredicesima net, "why payslip differs" | Narrower calculator |
| Imposta.net | Marginal-rate explainer, many linked guides, legal citations | Default addizionali, least localised |
| Fiscopedia (fiscopedia.it) | Tables by RAL/profession/CCNL, costo azienda, welfare-vs-RAL maths | Table-first, Lombardia assumption |
| QuantoNetto.com | Deepest model: comune brackets, impatriati, fringe/premi, checksummed official data | Different brand — do not confuse with Quanto Prendo Netto |
| Quaestio (quaestio.app) | Marginal hump/cliff analysis, free embeddable widget | Comunale manual |

**Top 5 gaps to close, in order:** (1) comune/addizionale comunale; (2) inverse netto→RAL + increase simulator; (3) tredicesima/TFR tools + offer comparison; (4) sources/verified date/changelog (Metodologia, §5.5 — closes this immediately); (5) month-by-month cash-flow instead of annual average only — best differentiation.


### 3.1 SEO + GEO — getting cited in Google AI Overviews (and ranking)

**How AI Overviews pick sources for Italian salary queries.** There is no separate "AI index" to submit to: AI Overviews are generated from Google's normal Search index and ranking systems, favouring pages that are indexed, helpful, and trustworthy for the exact query — for tax/salary (YMYL) queries that means accurate figures, official sources, a visible update date, and a clear method. Google may fan one query out into related sub-queries (e.g. "stipendio netto 2027" → scaglioni IRPEF, detrazioni, addizionali), so pages that answer the main question **and** its obvious sub-questions in extractable form are cited more often. Inclusion is never guaranteed and citations can change; anyone promising guaranteed AI Overview placement is selling a myth.

**Concrete tactics for this site:**
1. **Direct-answer block (40–60 words) at the top of key pages**, answering the exact query before the calculator/guide body. Example for `/` and `/guida-2027` (update the bracket label on Gazzetta Ufficiale publication):
   > "Lo stipendio netto 2027 si calcola dalla RAL sottraendo contributi INPS (9,19%), IRPEF (23% fino a 28.000 €, 33% fino a 50.000 € con la normativa vigente; proposta manovra 2027: 33% fino a 55.000 €), detrazioni e addizionali locali. Inserisci RAL e regione nel calcolatore gratuito per la tua stima mensile."
2. **Question-form H2s** matching real queries: "Quanto è il netto di 30.000 € di RAL nel 2027?", "Quali sono le aliquote IRPEF 2027?", "La tredicesima è tassata di più?" — each followed by a short direct answer, then detail. The FAQ page (§6) already uses this pattern; mirror the top questions on the guide/calculator pages with unique wording, not copied blocks.
3. **Clean HTML data tables** (never images of tables): IRPEF scaglioni vigente vs proposta, detrazione lavoro dipendente by reddito, cuneo fiscale thresholds, addizionali regionali by region. One fact per cell, clear `<th>` headers, year in the caption — tables are the easiest content for both Google and AI systems to extract and cite correctly.
4. **Entity clarity:** site name "Quanto Prendo Netto", one-line definition repeated consistently ("calcolatore gratuito dello stipendio netto dalla RAL per lavoratori dipendenti in Italia"), same name/description in title, H1, schema and footer. Truthful structured data only: `WebSite` + `WebApplication` (calculator, free), `BreadcrumbList`; no ratings/reviews that don't exist.
5. **Official-source citations with links** next to the figures they support (Agenzia delle Entrate, INPS, MEF, Dipartimento delle Finanze, Gazzetta Ufficiale) — already in Metodologia (§5.5); add inline links on guide/ranking pages too.
6. **Visible "Aggiornato il [data]" + Metodologia page** with verified date, inclusions/exclusions and changelog. Freshness + method is the trust signal competitors show and this site currently lacks.
7. **Consistent facts across every page:** one source of truth for brackets, thresholds and example totals. Contradictions found in the audit (cuneo ceiling €32k vs €40k, mismatched example totals) actively hurt both ranking and AI citation — fix once, reuse everywhere.
8. **Unique data competitors don't have:** month-by-month cash-flow examples (ordinary month vs 13ª/14ª vs conguaglio), dated comune/addizionali tables, worked payslip example, calculator test cases published on Metodologia. Original, checkable numbers are what gets cited instead of a generic competitor paragraph.
9. **Technical basics for AI citation:** page must be indexed and snippet-eligible — no `nosnippet`/`max-snippet:0`, Googlebot not blocked in robots, canonical correct, fast (90+ target, §7), content in server-rendered HTML, not only behind JavaScript interaction.

**GEO myths to avoid:** no special "AI schema" exists; `llms.txt` does not guarantee or materially drive AI Overview inclusion (Google guidance: no special markup/files needed beyond good SEO); keyword stuffing "for AI", fake citations, mass thin pages per query variant, and buying "AI Overview placement" are spam tactics that can hurt the site. GEO for this site = excellent, accurate, extractable SEO.

### 3.2 Recommended ranking pages (prioritised, folded into §2 order)

Only pages justified by competitor/intent evidence. Each must contain the unique element listed — without it, don't publish (thin content hurts more than no page).

**R1 — Esempi RAL→netto 2027** · Priority 16 · Slug `/esempi-ral`
- Target query/intent: "30.000 RAL netto", "40.000 RAL quanto netto al mese", "esempi stipendio netto 2027" (high-volume, negotiation intent; Fiscopedia/Il Mio Stipendio Netto capture it with tables/curated RAL pages).
- Why it can rank: one strong table page with declared assumptions beats thin per-amount pages; direct-answer rows are AI-Overview friendly.
- Must contain: table for searched bands (e.g. 20k–60k RAL) with netto annuo/mensile (12/13/14 mensilità), assumptions stated (regione di riferimento, no familiari, comunale excluded until modelled), vigente-vs-proposta note, each row linking to the calculator prefilled with that RAL.
- Title/meta/H1: see §4 `/esempi-ral`. Links: from homepage + guida; to calculator (prefilled), FAQ cat. 1, detrazioni page.

**R2 — Detrazioni lavoro dipendente 2027** · Priority 17 · Slug `/detrazioni-lavoro-dipendente`
- Target query/intent: "detrazioni lavoro dipendente 2027", "quanto vale la detrazione", "cuneo fiscale 2027", "trattamento integrativo requisiti".
- Why: competitors explain marginal/cliff effects (AppDigital, Imposta.net); this site's figures are currently inconsistent (€32k vs €40k ceiling) — one authoritative page fixes facts sitewide.
- Must contain: amounts/formulas table by reddito complessivo, +€65 band, cuneo somma aggiuntiva vs ulteriore detrazione thresholds, trattamento integrativo conditions, 2–3 worked examples, official TUIR/Agenzia links, "aggiornato il" date.
- Title: `Detrazioni lavoro dipendente 2027 | Quanto Prendo Netto` · Meta: `Quanto valgono le detrazioni per lavoro dipendente nel 2027: importi, formule, cuneo fiscale e trattamento integrativo spiegati con esempi e fonti ufficiali.` · H1: `Detrazioni per lavoro dipendente 2027`
- Links: from calculator results + guida + FAQ cat. 3–4; to calculator, metodologia.

**R3 — Addizionali regionali e comunali 2027** · Priority 18 · Slug `/addizionali-regionali`
- Target query/intent: "addizionale regionale IRPEF 2027 [regione]", "addizionale comunale quanto è", "aliquote addizionali 2027".
- Why: biggest calculator gap (no comune); Il Mio Stipendio Netto (7,897 comuni) and QuantoNetto win on local accuracy. Table page first, comune input (priority 14) reuses the same data.
- Must contain: regional rates table by scaglione with Dipartimento delle Finanze source + verification date, comunale explanation (≤0,8% ordinary, acconto 30%, exemptions), impact example on €30.000 RAL in 3 regions. No per-comune thin pages.
- Title/meta/H1: see §4 `/addizionali-regionali`. Links: from calculator (regione field help), guida, FAQ cat. 6; to calculator, metodologia.

**R4 — Tredicesima e quattordicesima netta** · Priority 19 · Slug `/tredicesima-e-quattordicesima-netta`
- Target query/intent: "calcolo tredicesima netta", "tredicesima quanto prendo", "quattordicesima netta 2027".
- Why: ChiaroENetto/RalToNetto capture adjacent intent; users ask why the 13ª net differs (no detrazioni) — question-form H2 + table is citable.
- Must contain: mini-calculator or worked table by RAL, why detrazioni don't apply, INPS/IRPEF breakdown, 14ª only where CCNL provides it, link back to main calculator with mensilità preset.
- Title: `Tredicesima e quattordicesima netta 2027 | Quanto Prendo Netto` · Meta: `Calcola tredicesima e quattordicesima netta dalla RAL: contributi, IRPEF senza detrazioni e importo stimato in busta paga, con esempi e regole 2027.` · H1: `Tredicesima e quattordicesima netta`
- Links: from calculator + FAQ cat. 7; to calculator, busta paga guide.

**R5 — Netto→RAL inverso** · Priority 15 · Slug `/calcolatore-inverso`
- Target query/intent: "da netto a RAL", "quanto RAL per 2.000 euro netti", "aumento stipendio netto".
- Why: Calcolalo/AppDigital/CalcoloPronto/RalToNetto all have it — table stakes; negotiation intent converts to repeat visits.
- Must contain: inverse calculation to the euro, increase simulator (lordo→netto keep-rate), cliff warnings where detrazioni/cuneo taper, same assumptions/method as main calculator.
- Title/meta/H1: see §4 `/calcolatore-inverso`. Links: header/homepage CTA pair with main calculator; FAQ cat. 12.

**R6 — TFR netto** · Priority 20 · Slug `/tfr-netto`
- Target query/intent: "calcolo TFR netto", "TFR accantonato quanto è", "tassazione TFR".
- Why: satellite tool competitors link; evergreen intent, low update burden.
- Must contain: quota annua formula (retribuzione/13,5 − 0,50%), rivalutazione (1,5% + 75% ISTAT, 17% substitute tax), separate taxation at exit explained, worked example, CC art. 2120 source link.
- Title/meta/H1: see §4 `/tfr-netto`. Links: from calculator + FAQ cat. 11; to glossario.

**R7 — Come leggere la busta paga** · Priority 21 · Slug `/come-leggere-la-busta-paga`
- Target query/intent: "come leggere la busta paga", "voci busta paga spiegate", "perché la busta paga è diversa dal calcolatore".
- Why: Il Mio Stipendio Netto's 9 busta-paga guides and ChiaroENetto's "why payslip differs" show demand; bridges calculator estimate ↔ real payslip (trust).
- Must contain: annotated worked-example payslip table (imponibile INPS/fiscale, trattenute, detrazioni, addizionali a rate, conguaglio), voce-by-voce question H2s, checklist of differences vs calculator. No real personal data in the example.
- Title: `Come leggere la busta paga: voci spiegate | Quanto Prendo Netto` · Meta: `Come leggere la busta paga voce per voce: imponibile, INPS, IRPEF, detrazioni, addizionali e conguaglio, con un esempio completo e spiegazioni semplici.` · H1: `Come leggere la busta paga`
- Links: from calculator results ("perché il netto reale può differire"), FAQ cat. 10; to calculator, glossario, detrazioni.

**R8 — Confronto offerte di lavoro** · Priority 22 · Slug `/confronto-offerte`
- Target query/intent: "confronto offerte di lavoro netto", "RAL o welfare cosa conviene", "due offerte quale scegliere".
- Why: no competitor combines it fully (Fiscopedia has welfare-vs-RAL maths only) — realistic differentiation for a small site.
- Must contain: two-offer comparison (RAL, mensilità, welfare/fringe/buoni, premi), netto annuo stimato side-by-side, marginal keep-rate, same declared assumptions both sides.
- Title/meta/H1: see §4 `/confronto-offerte`. Links: homepage + inverso; FAQ cat. 12.

**R9 — Glossario stipendio e busta paga** · Priority 23 · Slug `/glossario`
- Target query/intent: "che cos'è la RAL", "imponibile fiscale significato", "cuneo fiscale cos'è" (definition intent AI Overviews cite heavily).
- Why: one anchored page with 30–50 short definitions, each linking to the deep page/FAQ — topical depth without thin pages.
- Must contain: 40–60-word definition per term, question-form headings, internal link per term, no copied definitions.
- Title/meta/H1: see §4 `/glossario`. Links: footer + guide/FAQ terms; to calculator.

**R10 — Persona/CCNL pages (conditional)** · Priority 24 · Slugs `/part-time`, `/apprendistato`, then CCNL only with data
- Target query/intent: "stipendio netto part-time", "netto apprendistato", "[CCNL] stipendio netto livello".
- Why/condition: publish part-time/apprendistato first (calculator already models apprendisti 5,84%); CCNL pages **only** with dated official minimi, level tables and worked examples — permutation pages without unique data are exactly the thin-content pattern to avoid (§8).
- Title pattern: `Stipendio netto part-time 2027 | Quanto Prendo Netto` (same pattern per page, unique meta/H1, assumptions stated).
- Links: from calculator contratto options + FAQ cat. 8; to calculator prefilled.

### 3.3 Proper internal linking map — every page (hub-and-spoke)

**Structure.** Homepage `/` + `/calcolatore` are the hub (the money pages for "stipendio netto 2027" / "calcolo netto dalla RAL"). Guides and ranking pages R1–R10 are spokes that answer one intent each and send the reader back to the calculator. The FAQ page is a second hub: each category links out to the matching ranking page and to the calculator, and ranking pages link back to the exact FAQ category anchor. Trust pages (Chi siamo, Privacy, Cookie, Termini, Metodologia, Contatti) sit in the footer on every page, plus in-content links at the exact moment of need (Privacy from the contact form checkbox, Metodologia from calculator results, Contatti from FAQ closing and error-report spots).

```
                 /  (hub)
              /     \
     /calcolatore   /guida-2027
      |   |   |        |    \
   R1 R5 R4  FAQ ---- R2 R3 R7 ...
      \   |   /        /
   /domande-frequenti (category anchors #categoria-1 … #categoria-12)
   Footer (every page): Chi siamo · Contatti · Privacy · Cookie · Termini · Metodologia
```

**Rules (apply to every link added):**
1. **No orphan pages** — every page in the table below has at least 2–3 internal links IN from relevant pages (footer alone is not enough for ranking pages).
2. **Max ~3 clicks from homepage** — homepage → guide/FAQ/ranking page → deep page. If a new page needs a 4th click, add a hub link.
3. **Anchor text natural, varied, descriptive Italian** — describe the destination ("tabella delle addizionali regionali 2027", "come si calcolano le detrazioni"), vary the wording between pages, never repeat the same exact-match anchor everywhere, never "clicca qui" / "leggi di più" alone.
4. **Link only where genuinely useful to the reader** at that point in the text — a link that helps the next question the reader has. No link blocks stuffed with every page, no links inside the Privacy/Cookie legal text except to each other and Contatti.
5. **FAQ category anchors** — keep the existing IDs `#categoria-1` … `#categoria-12` on `/domande-frequenti` (add descriptive alias IDs in code if wanted, e.g. `id="irpef-e-scaglioni"`, without removing the old ones). Ranking pages link to the category anchor, not just to the FAQ top.
6. **Prefill where possible** — links from Esempi RAL, Part-time, Apprendistato and Tredicesima to the calculator carry the RAL/contract/mensilità preset in the URL, so the click lands on a result, not a blank form.
7. **Update on publish** — when a ranking page goes live, add its IN links from the pages listed below in the same release, add it to the sitemap, and check the old guide/FAQ text that mentioned the topic now links to it. Re-check quarterly for broken/redirected internal links.
8. **Breadcrumbs** on guide, FAQ and ranking pages (`Home > Guida 2027 > Detrazioni`) with BreadcrumbList schema; header stays short (Calcolatore · Guida 2027 · FAQ · Metodologia), footer carries trust pages + Glossario.

**Complete map — every page:**

| Page | Links IN from | Links OUT to | Anchor text examples (vary them) | Placement |
|---|---|---|---|---|
| `/` (hub) | Header/logo (every page), guida, FAQ intro, ranking pages (breadcrumb) | `/calcolatore`, `/guida-2027`, `/domande-frequenti`, `/esempi-ral`, `/calcolatore-inverso`, `/metodologia-e-fonti` | "calcola il tuo stipendio netto 2027", "guida alle regole 2027", "domande frequenti sullo stipendio netto" | Hero CTA, direct-answer block, related-pages block |
| `/calcolatore` (hub) | `/`, header, guida, come-si-calcola, FAQ answers, R1–R10 (prefilled), glossario terms | `/metodologia-e-fonti` (from results), `/come-leggere-la-busta-paga` ("perché il netto reale può differire"), `/addizionali-regionali` (regione help), `/detrazioni-lavoro-dipendente`, `/domande-frequenti#categoria-1`, `/contatti` (segnala un errore) | "come calcoliamo il netto: metodologia e fonti", "perché la busta paga può differire dalla stima", "aliquote addizionali della tua regione" | Under results, field help text, related block |
| `/guida-2027` | `/`, header, calcolatore, FAQ cat. 2 | `/calcolatore`, `/detrazioni-lavoro-dipendente`, `/addizionali-regionali`, `/esempi-ral`, `/domande-frequenti#categoria-2`, `/metodologia-e-fonti` | "prova il calcolatore con la tua RAL", "detrazioni e cuneo fiscale nel dettaglio", "esempi di netto per fascia di RAL" | In-content per section, related block |
| `/come-funziona` | `/`, guida, FAQ cat. 1 | `/calcolatore`, `/come-si-calcola`, `/metodologia-e-fonti`, `/domande-frequenti#categoria-1` | "il calcolo passo dopo passo", "fonti ufficiali usate nel calcolo" | In-content, end-of-page CTA |
| `/come-si-calcola` | guida, come-funziona, FAQ cat. 1–2, glossario | `/calcolatore`, `/detrazioni-lavoro-dipendente`, `/addizionali-regionali`, `/metodologia-e-fonti`, `/domande-frequenti#categoria-2` | "quanto valgono le detrazioni nel 2027", "addizionali regionali e comunali" | In-content per formula step |
| `/chi-siamo` | Footer (every page), metodologia, contatti | `/metodologia-e-fonti`, `/contatti`, `/calcolatore` | "il nostro metodo e le fonti ufficiali", "scrivici per segnalare un errore" | In-content, footer |
| `/privacy` | Footer, contatti (form checkbox), cookie page, chi-siamo | `/cookie-policy`, `/contatti` | "cookie utilizzati dal sito", "contattaci per i tuoi diritti privacy" | Footer, form checkbox line; keep legal text clean |
| `/cookie-policy` | Footer, privacy | `/privacy`, `/contatti` | "informativa privacy completa" | Footer, in-content |
| `/termini-di-utilizzo` | Footer, calcolatore (estimate note), metodologia | `/metodologia-e-fonti`, `/contatti`, `/privacy` | "limiti e ipotesi del calcolo", "segnala un dato non aggiornato" | Footer, under calculator results (disclaimer line) |
| `/metodologia-e-fonti` | Header, footer, calcolatore results, guida, FAQ intro + cat. 12, ranking pages | `/calcolatore`, `/guida-2027`, `/contatti`, `/termini-di-utilizzo`, official external sources | "torna al calcolatore", "guida allo stipendio netto 2027", "segnala un'aliquota non aggiornata" | Header/footer, results block, in-content |
| `/contatti` | Footer, chi-siamo, FAQ closing, metodologia, privacy, calcolatore (error report) | `/privacy` (checkbox), `/domande-frequenti`, `/metodologia-e-fonti` | "leggi l'informativa privacy", "controlla prima le domande frequenti" | Footer, form area, FAQ closing |
| `/domande-frequenti` | Header, `/`, guida, calcolatore, ranking pages (category anchors), glossario | Per category: matching ranking page + `/calcolatore` (table below); `/contatti` closing; `/metodologia-e-fonti` intro | "tabella esempi RAL e netto mensile", "detrazioni 2027 nel dettaglio", "calcola il tuo caso" | Category intro/outro line, selected answers `[Link interno: …]` markers in §6, closing |
| R1 `/esempi-ral` | `/`, guida, FAQ cat. 1, calcolatore-inverso | `/calcolatore` (prefilled per row), `/detrazioni-lavoro-dipendente`, `/addizionali-regionali`, `/domande-frequenti#categoria-1` | "calcola il netto esatto per la tua RAL", "perché il netto non cresce in proporzione" | Table rows, assumptions note, related block |
| R2 `/detrazioni-lavoro-dipendente` | Guida, come-si-calcola, calcolatore results, FAQ cat. 3–4 | `/calcolatore`, `/metodologia-e-fonti`, `/esempi-ral`, `/domande-frequenti#categoria-3`, `#categoria-4` | "vedi le detrazioni applicate alla tua RAL", "esempi di netto con detrazioni incluse" | In-content, worked examples, related block |
| R3 `/addizionali-regionali` | Calcolatore (regione help), guida, FAQ cat. 6 | `/calcolatore`, `/metodologia-e-fonti`, `/esempi-ral`, `/domande-frequenti#categoria-6` | "inserisci la tua regione nel calcolatore", "quanto incide il comune sul netto" | Table intro, impact example, related block |
| R4 `/tredicesima-e-quattordicesima-netta` | Calcolatore, FAQ cat. 7, guida | `/calcolatore` (mensilità preset), `/come-leggere-la-busta-paga`, `/domande-frequenti#categoria-7`, `/glossario` | "stima il netto annuo con 13 o 14 mensilità", "la tredicesima in busta paga, voce per voce" | In-content, related block. Note: use ONE slug — align §4 table (`/tredicesima-netta`) to this slug before publishing |
| R5 `/calcolatore-inverso` | `/` (CTA pair), header or homepage block, FAQ cat. 12, confronto-offerte | `/calcolatore`, `/confronto-offerte`, `/esempi-ral`, `/domande-frequenti#categoria-12` | "dal lordo al netto: calcolatore classico", "confronta due offerte di lavoro" | Hero CTA pair, results block |
| R6 `/tfr-netto` | Calcolatore, FAQ cat. 11, glossario | `/calcolatore`, `/glossario`, `/domande-frequenti#categoria-11`, `/confronto-offerte` | "il TFR nel confronto tra due offerte", "che cos'è il TFR: definizione semplice" | In-content, related block |
| R7 `/come-leggere-la-busta-paga` | Calcolatore results, FAQ cat. 10, guida | `/calcolatore`, `/detrazioni-lavoro-dipendente`, `/addizionali-regionali`, `/glossario`, `/domande-frequenti#categoria-10` | "confronta la tua busta paga con la stima", "detrazioni in busta paga spiegate" | Worked-example table, voce-by-voce sections |
| R8 `/confronto-offerte` | `/`, calcolatore-inverso, FAQ cat. 12 | `/calcolatore`, `/calcolatore-inverso`, `/tfr-netto`, `/domande-frequenti#categoria-12` | "quanta RAL serve per il netto che vuoi", "TFR e welfare nel pacchetto totale" | Results block, related block |
| R9 `/glossario` | Footer, guida, FAQ terms, busta-paga guide | Per term: deep page or FAQ category (`/calcolatore`, R2, R3, R6, `#categoria-*`) | Term name as anchor is fine here ("cuneo fiscale", "imponibile fiscale") — definition context makes it descriptive | Per-term link, footer |
| R10 `/part-time`, `/apprendistato` (+ CCNL only with unique data) | Calcolatore (contratto options), FAQ cat. 8, guida | `/calcolatore` (prefilled contract), `/esempi-ral`, `/domande-frequenti#categoria-8` | "calcola il netto part-time con la tua percentuale", "contributi apprendista al 5,84%: l'effetto sul netto" | In-content, related block |

**FAQ category → destination map** (one line at the end of each FAQ category in §6, plus `[Link interno: …]` markers inside selected answers):

| FAQ category | Link OUT to | Anchor example |
|---|---|---|
| 1. Basi RAL/netto `#categoria-1` | `/esempi-ral` + `/calcolatore` | "esempi RAL e netto mensile 2027" |
| 2. IRPEF e scaglioni `#categoria-2` | `/guida-2027` + `/calcolatore` | "guida alle aliquote IRPEF 2027" |
| 3. Detrazioni `#categoria-3` | `/detrazioni-lavoro-dipendente` | "detrazioni lavoro dipendente 2027: importi e formule" |
| 4. Cuneo e trattamento integrativo `#categoria-4` | `/detrazioni-lavoro-dipendente` | "cuneo fiscale e trattamento integrativo nel dettaglio" |
| 5. Contributi INPS `#categoria-5` | `/come-si-calcola` + `/calcolatore` | "come i contributi INPS riducono l'imponibile" |
| 6. Addizionali `#categoria-6` | `/addizionali-regionali` | "tabella addizionali regionali e comunali 2027" |
| 7. Mensilità e tredicesima `#categoria-7` | `/tredicesima-e-quattordicesima-netta` | "calcola tredicesima e quattordicesima netta" |
| 8. Contratti e part-time `#categoria-8` | `/part-time`, `/apprendistato` (when live) + `/calcolatore` | "stipendio netto part-time e apprendistato" |
| 9. Famiglia e Assegno Unico `#categoria-9` | `/calcolatore` (familiari) + `/glossario` | "inserisci i familiari a carico nel calcolatore" |
| 10. Busta paga e conguaglio `#categoria-10` | `/come-leggere-la-busta-paga` | "come leggere la busta paga voce per voce" |
| 11. TFR e welfare `#categoria-11` | `/tfr-netto` + `/confronto-offerte` | "calcolo TFR netto e accantonato" |
| 12. Offerte e calcolatore `#categoria-12` | `/calcolatore-inverso` + `/confronto-offerte` + `/metodologia-e-fonti` | "da netto desiderato a RAL necessaria" |

Until a ranking page is published, its FAQ-category line links to the closest live page (guida or calcolatore) — never to a 404 or a "coming soon" page. Swap the destination in the same release that publishes the page (rule 7).


## 4. Title tag / meta description / H1 — every page (2027 framing)

Unique per page, keyword natural, no stuffing, no false claims. OG title/description = same as title/meta.

| Slug | Title tag | Meta description | H1 |
|---|---|---|---|
| `/` | Calcolo stipendio netto 2027 dalla RAL \| Quanto Prendo Netto | Calcola gratis lo stipendio netto mensile 2027 dalla RAL: IRPEF, INPS, detrazioni e cuneo fiscale. Inserisci RAL e regione e vedi il netto in un minuto. | Dal lordo al netto, in un minuto |
| `/calcolatore` | Calcolatore stipendio netto 2027 dalla RAL \| Quanto Prendo Netto | Usa il calcolatore gratuito 2027: RAL, regione, mensilità e familiari a carico per stimare netto mensile e annuo con dettaglio di INPS, IRPEF e detrazioni. | Calcolatore stipendio netto 2027 |
| `/guida-2027` | Guida stipendio netto 2027: regole e novità \| Quanto Prendo Netto | Guida chiara allo stipendio netto 2027: scaglioni IRPEF, cuneo fiscale, detrazioni, addizionali e tredicesima, con esempi pratici e fonti ufficiali. | Guida allo stipendio netto 2027 |
| `/come-funziona` | Come funziona il calcolo del netto \| Quanto Prendo Netto | Scopri in 4 passi come dalla RAL si arriva allo stipendio netto 2027: contributi INPS, IRPEF, detrazioni e addizionali, con un esempio completo da 30.000 €. | Come funziona il calcolo |
| `/come-si-calcola` | Come si calcola lo stipendio netto \| Quanto Prendo Netto | Come si calcola lo stipendio netto dalla RAL: formula, scaglioni IRPEF 2027, detrazioni, cuneo fiscale e addizionali spiegati con esempi verificabili. | Come si calcola lo stipendio netto |
| `/chi-siamo` | Chi siamo \| Quanto Prendo Netto | Quanto Prendo Netto è un calcolatore gratuito e indipendente per capire lo stipendio netto dalla RAL, con fonti ufficiali e metodo trasparente. | Chi siamo |
| `/privacy` | Privacy policy \| Quanto Prendo Netto | Come Quanto Prendo Netto tratta i tuoi dati: calcolo nel browser, nessuna registrazione, nessun Analytics o AdSense attivi. Leggi diritti e contatti privacy. | Privacy policy |
| `/cookie-policy` | Cookie policy \| Quanto Prendo Netto | Quali cookie usa Quanto Prendo Netto: solo tecnologie tecniche, nessun Analytics o AdSense attivo. Scopri come gestire le preferenze dal browser. | Cookie policy |
| `/termini-di-utilizzo` | Termini di utilizzo e disclaimer \| Quanto Prendo Netto | Termini d'uso del calcolatore di stipendio netto: stime indicative, limiti del calcolo e perché non sostituisce consulenza fiscale o del lavoro. | Termini di utilizzo e disclaimer |
| `/metodologia-e-fonti` | Metodologia e fonti del calcolo \| Quanto Prendo Netto | Come calcoliamo lo stipendio netto 2027: INPS, IRPEF, detrazioni, cuneo fiscale e addizionali, con fonti ufficiali, limiti e data di aggiornamento. | Metodologia e fonti |
| `/contatti` | Contatti \| Quanto Prendo Netto | Contatta Quanto Prendo Netto per segnalare errori, aliquote non aggiornate o domande sul calcolatore di stipendio netto. Rispondiamo via email. | Contatti |
| `/domande-frequenti` | Domande frequenti stipendio netto 2027 \| Quanto Prendo Netto | 120 risposte chiare sullo stipendio netto 2027: RAL, IRPEF, INPS, detrazioni, cuneo fiscale e tredicesima. Trova la tua risposta e prova il calcolatore. | Domande frequenti sullo stipendio netto 2027 |
| `/calcolatore-inverso` (later) | Da netto a RAL: calcolatore inverso 2027 \| Quanto Prendo Netto | Quanto RAL serve per il netto che desideri nel 2027? Calcola gratis la RAL necessaria per il tuo obiettivo mensile, con IRPEF, INPS e detrazioni incluse. | Da netto desiderato a RAL |
| `/tredicesima-netta` (later) | Calcolo tredicesima netta 2027 \| Quanto Prendo Netto | Calcola la tredicesima netta dalla RAL: contributi, IRPEF senza detrazioni e importo stimato in busta paga, spiegato con esempi e regole aggiornate. | Calcolo tredicesima netta |
| `/tfr-netto` (later) | Calcolo TFR netto e accantonato \| Quanto Prendo Netto | Stima quota annua di TFR, rivalutazione e netto alla fine del rapporto, con formula, tassazione separata e limiti del calcolo spiegati in modo chiaro. | Calcolo TFR netto |
| `/confronto-offerte` (later) | Confronto offerte di lavoro: netto a confronto \| QPN | Confronta due offerte di lavoro per RAL, mensilità, welfare e netto annuo stimato, e scopri quale pacchetto vale di più con gli stessi dati di partenza. | Confronto offerte di lavoro |
| `/addizionali-regionali` (later) | Addizionali regionali IRPEF 2027 \| Quanto Prendo Netto | Tabella delle addizionali regionali IRPEF con aliquote per regione, fonti ufficiali e impatto sullo stipendio netto 2027: controlla la tua regione. | Addizionali regionali IRPEF |
| `/glossario` (later) | Glossario stipendio e busta paga \| Quanto Prendo Netto | RAL, imponibile, detrazioni, cuneo fiscale, TFR e altre voci della busta paga spiegate in parole semplici, con link al calcolatore e alle guide. | Glossario dello stipendio |
| `/detrazioni-lavoro-dipendente` (later) | Detrazioni lavoro dipendente 2027 | Quanto Prendo Netto | Quanto valgono le detrazioni per lavoro dipendente nel 2027: importi, formule, cuneo fiscale e trattamento integrativo spiegati con esempi e fonti ufficiali. | Detrazioni per lavoro dipendente 2027 |
| `/come-leggere-la-busta-paga` (later) | Come leggere la busta paga: voci spiegate | Quanto Prendo Netto | Come leggere la busta paga voce per voce: imponibile, INPS, IRPEF, detrazioni, addizionali e conguaglio, con un esempio completo e spiegazioni semplici. | Come leggere la busta paga |
| `/esempi-ral` (later, ONE page) | Esempi RAL e netto mensile 2027 \| Quanto Prendo Netto | Tabella di esempi da RAL a netto mensile e annuo per le fasce più cercate, con ipotesi dichiarate, regione di riferimento e link al calcolatore. | Esempi: dalla RAL al netto |

## 5. Ready Italian page content (publish after email placeholder is filled)


### 5.1 Chi siamo — `/chi-siamo`

# Chi siamo

## Rendiamo semplice capire il tuo stipendio

Quanto Prendo Netto nasce da una domanda che ogni lavoratore si fa almeno una volta: *«Mi hanno offerto questa RAL: quanto prendo davvero ogni mese?»*

Le risposte online sono spesso confuse, piene di pubblicità o basate su regole fiscali vecchie. Abbiamo creato un calcolatore gratuito, senza registrazione, che mostra non solo il risultato ma anche **come** ci arriva: contributi INPS, IRPEF, detrazioni, cuneo fiscale e addizionali locali, voce per voce.

## Un progetto indipendente

Non siamo un CAF, uno studio di consulenza del lavoro né un ente pubblico: siamo un progetto indipendente di informazione. I nostri calcoli sono stime basate sulle regole in vigore e sulle ipotesi dichiarate nella pagina [Metodologia e fonti](/metodologia-e-fonti).

## Come lavoriamo

- **Fonti ufficiali.** Aliquote e regole sono verificate su Agenzia delle Entrate, INPS, Dipartimento delle Finanze e Gazzetta Ufficiale.
- **Anno dichiarato.** Ogni calcolo indica l'anno fiscale di riferimento. Le proposte non ancora approvate non vengono presentate come legge.
- **Trasparenza sui limiti.** Dichiariamo cosa il calcolatore include e cosa esclude, per esempio l'addizionale comunale quando non è modellata.
- **Aggiornamenti.** I parametri sono rivisti a ogni legge di bilancio e quando regioni e comuni pubblicano nuove aliquote. Data di ultimo aggiornamento: 28 dicembre 2026.

## Privacy e indipendenza

Il calcolo avviene nel tuo browser: non chiediamo registrazione e non salviamo i dati che inserisci nel calcolatore. Attualmente il sito **non utilizza Google Analytics né Google AdSense**. Se in futuro introdurremo strumenti di analisi o pubblicità, aggiorneremo prima l'[informativa privacy](/privacy) e la [cookie policy](/cookie-policy) e chiederemo il consenso dove richiesto.

## Contatti e segnalazioni

Hai trovato un errore, un'aliquota non aggiornata o una spiegazione poco chiara? Scrivici dalla pagina [Contatti](/contatti) o a [PLACEHOLDER: contact email — add here]. Le segnalazioni corrette ci aiutano a migliorare il calcolatore per tutti.

*Ultimo aggiornamento di questa pagina: dicembre 2026.*

### 5.2 Privacy policy — `/privacy`

# Privacy policy

*Ultimo aggiornamento: dicembre 2026.*

Questa informativa descrive come quantoprendonetto.it tratta i dati personali dei suoi utenti, ai sensi del Regolamento (UE) 2016/679 (GDPR) e della normativa italiana applicabile.

## 1. Contatto privacy

Per qualsiasi domanda su questa informativa o sui tuoi dati personali puoi scrivere a [PLACEHOLDER: contact email — add here].

## 2. Dati del calcolatore

Il calcolatore di stipendio netto funziona **nel browser dell'utente**. I valori inseriti (RAL, regione, mensilità, familiari a carico e altre opzioni) non vengono inviati ai nostri server, non richiedono registrazione e non vengono salvati da noi.

## 3. Dati di navigazione e log tecnici

Come ogni sito web, l'infrastruttura di hosting e di rete può generare log tecnici (per esempio indirizzo IP, data e ora della richiesta, pagina richiesta, browser) necessari per sicurezza, funzionamento e prevenzione degli abusi.
Fornitore di hosting/CDN: [PLACEHOLDER: hosting/CDN provider — add here]
Base giuridica: legittimo interesse alla sicurezza e al funzionamento del sito.
Conservazione dei log: [PLACEHOLDER: retention period for technical logs — add here].

## 4. Cookie e strumenti di tracciamento — situazione attuale

**Attualmente il sito non utilizza Google Analytics, Google AdSense né altri strumenti di profilazione pubblicitaria.** Sono utilizzati solo eventuali cookie o tecnologie strettamente tecnici, descritti nella [Cookie policy](/cookie-policy).

## 5. Modulo di contatto e email

*Questa sezione si applica da quando il modulo di contatto sarà attivo sul sito.*

Se ci scrivi tramite il modulo di contatto o via email a [PLACEHOLDER: contact email — add here], trattiamo nome, indirizzo email, oggetto e contenuto del messaggio **solo per leggere e rispondere alla tua richiesta** e per gestire eventuali segnalazioni di errori.
Base giuridica: esecuzione di misure richieste dall'interessato e legittimo interesse a rispondere alle comunicazioni ricevute.
Conservazione: [PLACEHOLDER: retention period for contact messages — add here], salvo obblighi di legge o necessità di tutela dei diritti.
Non usiamo i dati del modulo per marketing e non li cediamo a terzi per finalità commerciali. Il fornitore tecnico del modulo/email è: [PLACEHOLDER: form/email provider — add here].

## 6. Destinatari e trasferimenti

I dati possono essere trattati dai fornitori tecnici necessari al funzionamento del sito (hosting/CDN: [PLACEHOLDER: hosting/CDN provider — add here]; email/modulo: [PLACEHOLDER: form/email provider — add here]), nominati responsabili del trattamento ove richiesto. Eventuali trasferimenti fuori dallo Spazio Economico Europeo: [PLACEHOLDER: transfers outside EEA, if any — add here].

## 7. I tuoi diritti

Puoi esercitare i diritti previsti dagli articoli 15-22 GDPR: accesso, rettifica, cancellazione, limitazione, opposizione e portabilità, scrivendo a [PLACEHOLDER: contact email — add here]. Puoi inoltre proporre reclamo al Garante per la protezione dei dati personali.

## 8. Minori

Il sito non è rivolto a minori di 14 anni e non raccogliamo consapevolmente loro dati personali tramite modulo o email.

## 9. Modifiche

Aggiorneremo questa informativa quando cambieranno strumenti o trattamenti. La data in testa alla pagina indica l'ultima versione.

---

## ⚠️ DA AGGIORNARE PRIMA DI ATTIVARE GOOGLE ANALYTICS / ADSENSE — non pubblicare questa sezione finché gli strumenti non sono attivi

Prima di attivare Google Analytics e/o Google AdSense è necessario:
1. Aggiornare le sezioni 4 e 6 indicando fornitore (Google Ireland Ltd.), dati raccolti, finalità (statistiche / pubblicità), base giuridica (**consenso** per cookie non tecnici), tempi di conservazione e trasferimenti extra-SEE.
2. Installare un banner di consenso conforme (accetta/rifiuta con pari evidenza, scelta granulare, revoca facile) e **bloccare** Analytics/AdSense finché l'utente non acconsente.
3. Per AdSense: dichiarare cookie pubblicitari e partner, link alle policy Google, gestione del consenso per annunci personalizzati/non personalizzati.
4. Aggiornare la Cookie policy con elenco puntuale dei cookie (nome, fornitore, durata, finalità).
5. Verificare la necessità di registro dei trattamenti e, se applicabile, valutazione d'impatto.
6. Non dichiarare mai strumenti "già in uso" prima della loro effettiva attivazione.

### 5.3 Cookie policy — `/cookie-policy`

# Cookie policy

*Ultimo aggiornamento: dicembre 2026.*

## Cosa sono i cookie

I cookie sono piccoli file che i siti salvano nel browser. Alcuni sono tecnici e necessari al funzionamento o alla sicurezza; altri servono per statistiche o pubblicità e richiedono il consenso dell'utente.

## Cookie utilizzati attualmente

**Attualmente quantoprendonetto.it non utilizza Google Analytics, Google AdSense né cookie di profilazione o marketing.**

| Nome | Fornitore | Tipo | Durata | Finalità |
|---|---|---|---|---|
| [PLACEHOLDER: technical cookie name, if any — add here] | [PLACEHOLDER: provider — add here] | Tecnico | [PLACEHOLDER: duration — add here] | Sicurezza/funzionamento del sito |

*Se non viene impostato alcun cookie, sostituire la tabella con: «Questo sito non installa cookie propri; possono essere presenti solo tecnologie tecniche dell'infrastruttura di hosting/CDN [PLACEHOLDER: hosting/CDN provider — add here] strettamente necessarie a sicurezza e distribuzione dei contenuti.» Verificare con un controllo tecnico prima della pubblicazione.*

## Come gestire i cookie

Puoi bloccare o cancellare i cookie dalle impostazioni del browser. Bloccare i cookie tecnici potrebbe compromettere sicurezza o funzionamento di alcune pagine.

## ⚠️ Da aggiornare prima di Analytics/AdSense

Prima di attivare Google Analytics o AdSense: installare banner di consenso con rifiuto altrettanto facile dell'accettazione, bloccare gli script fino al consenso, elencare qui ogni cookie (nome, fornitore, durata, finalità), spiegare come revocare il consenso e aggiornare la [Privacy policy](/privacy). Non attivare gli strumenti prima di questi passaggi.

Per domande: [PLACEHOLDER: contact email — add here].

### 5.4 Termini di utilizzo e disclaimer — `/termini-di-utilizzo`

# Termini di utilizzo e disclaimer

*Ultimo aggiornamento: dicembre 2026. Contatto: [PLACEHOLDER: contact email — add here].*

## 1. Oggetto del servizio

Quanto Prendo Netto offre gratuitamente strumenti informativi e un calcolatore che stima lo stipendio netto a partire dalla RAL e da altre opzioni inserite dall'utente. L'uso del sito implica l'accettazione di questi termini.

## 2. Natura indicativa dei calcoli — disclaimer fiscale

**I risultati sono stime indicative, non consulenza fiscale, previdenziale o del lavoro.** Il netto reale dipende da contratto collettivo, voci accessorie, addizionali comunale e regionale, altri redditi, detrazioni personali, rate di addizionali di anni precedenti e conguagli. Prima di prendere decisioni economiche rilevanti, verifica i dati con la busta paga, un CAF, un consulente del lavoro o un commercialista.

## 3. Aggiornamento delle regole

I parametri si riferiscono all'anno fiscale indicato nelle pagine e sono verificati sulle fonti elencate in [Metodologia e fonti](/metodologia-e-fonti). Le proposte normative non ancora approvate non sono presentate come regole in vigore. Non garantiamo che ogni aliquota locale sia aggiornata in tempo reale.

## 4. Limitazione di responsabilità

Nei limiti consentiti dalla legge, Quanto Prendo Netto non risponde di decisioni prese sulla base delle stime del sito né di errori o omissioni nei contenuti, fermo restando l'impegno a correggere tempestivamente le segnalazioni verificate inviate a [PLACEHOLDER: contact email — add here].

## 5. Uso corretto

È vietato usare il sito per attività illecite, tentare di comprometterne la sicurezza o copiare massivamente contenuti e calcolatore per ripubblicarli come propri. I testi sono protetti dal diritto d'autore; è consentita la citazione breve con link alla pagina originale.

## 6. Link esterni

Il sito può linkare fonti ufficiali e siti di terzi. Non controlliamo i contenuti esterni e non ne rispondiamo; i link a fonti ufficiali servono a permettere la verifica dei dati.

## 7. Modifiche e legge applicabile

Possiamo aggiornare questi termini pubblicando la nuova versione su questa pagina. Si applica la legge italiana. Per qualsiasi comunicazione: [PLACEHOLDER: contact email — add here].

### 5.5 Metodologia e fonti — `/metodologia-e-fonti`

# Metodologia e fonti

*Parametri verificati il: 28 dicembre 2026. Anno fiscale di riferimento: 2027 (vedi nota sullo stato delle regole qui sotto). Segnalazioni: [PLACEHOLDER: contact email — add here].*

## Stato delle regole 2027 — leggi prima

> **Normativa vigente:** IRPEF 23% fino a 28.000 euro, **33% tra 28.000 e 50.000 euro**, 43% oltre 50.000 euro (Legge di Bilancio 2026, L. 199/2025).
>
> **Proposta in discussione per il 2027:** la manovra 2027, approvata dalla Camera il 22 dicembre 2026 e in attesa del voto finale del Senato (atteso il 29 dicembre 2026), estende **per il solo 2027** l'aliquota del 33% fino a **55.000 euro** di imponibile, con risparmio massimo di 500 euro l'anno per chi supera i 50.000 euro. Finché il testo non è approvato definitivamente e pubblicato in Gazzetta Ufficiale, questa resta una proposta: il calcolatore deve dichiarare quale scenario sta usando.
>
> **Aggiornamento all'approvazione:** appena la legge è pubblicata in Gazzetta Ufficiale, rimuovere l'etichetta «proposta», applicare il 33% fino a 55.000 euro per il 2027, aggiornare data di verifica e changelog. Se non viene approvata, restano le regole vigenti con il 33% fino a 50.000 euro.

## Come nasce il tuo netto, passo dopo passo

1. **RAL.** Partiamo dalla retribuzione annua lorda inserita, comprensiva delle mensilità contrattuali.
2. **Contributi INPS.** Sottraiamo la quota a carico del lavoratore, in genere 9,19% nel settore privato (5,84% per gli apprendisti), con eventuale 1% aggiuntivo sulla parte oltre la soglia annua prevista.
3. **Imponibile fiscale.** La base IRPEF è la RAL al netto dei contributi deducibili e di eventuali altre deduzioni modellate.
4. **IRPEF lorda 2027.** Applichiamo gli scaglioni dichiarati nella nota qui sopra: normativa vigente 23% fino a 28.000 euro, 33% tra 28.000 e 50.000 euro, 43% oltre; scenario manovra 2027 (proposta in discussione al 28 dicembre 2026) con il 33% esteso fino a 55.000 euro per il solo 2027.
5. **Detrazioni e benefici.** Sottraiamo detrazione per lavoro dipendente, detrazioni per familiari a carico modellate e ulteriore detrazione del cuneo fiscale; aggiungiamo, quando spettano, somma aggiuntiva del cuneo e trattamento integrativo.
6. **Addizionali.** Applichiamo l'addizionale regionale della regione scelta. L'addizionale comunale **non è ancora modellata** dal calcolatore: è la principale voce mancante e va dichiarata finché non viene aggiunta (vedi ordine di priorità).
7. **Netto mensile.** Dividiamo il netto annuo per le mensilità scelte. È una media: tredicesima, quattordicesima, rate di addizionali e conguaglio rendono le singole buste diverse.

## Cosa include e cosa esclude il calcolo

**Include:** INPS dipendente, IRPEF con scenario 2027 dichiarato (vigente o proposta, vedi nota), detrazione lavoro dipendente, cuneo fiscale, trattamento integrativo, familiari a carico nelle opzioni previste, addizionale regionale, welfare/fringe nelle opzioni previste.
**Esclude o semplifica:** addizionale comunale (non ancora modellata), straordinari, premi variabili, altri redditi, spese detraibili in dichiarazione, fondi pensione e voci specifiche del CCNL, particolarità del settore pubblico. L'Assegno Unico non è incluso perché è pagato da INPS e non in busta paga.

## Fonti ufficiali

- Agenzia delle Entrate — aliquote e calcolo IRPEF: https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef-cittadini
- Legge di Bilancio 2026 (L. 199/2025) — secondo scaglione IRPEF al 33% fino a 50.000 euro: https://www.mef.gov.it/focus/Principali-misure-della-legge-di-bilancio-2026
- MEF — Principali misure della manovra 2027 (approvata alla Camera, in attesa del Senato; IRPEF 33% fino a 55.000 euro per il 2027): https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/
- TUIR art. 13 — detrazione lavoro dipendente: https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:1986-12-22;917~art13!vig=2026-12-04
- INPS — aliquote contributive e Assegno Unico: https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html
- Dipartimento delle Finanze — addizionali regionali e comunali: https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-regionale-allIRPEF/disciplina-del-tributo
- Codice Civile art. 2120 — TFR: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2120!vig=2026-10-29

## Processo di aggiornamento

A ogni legge di bilancio verifichiamo scaglioni, detrazioni e benefici; quando regioni e comuni pubblicano nuove aliquote aggiorniamo le tabelle locali. Le proposte non approvate sono segnalate come tali e non entrano nel calcolo finché non diventano legge. Ogni aggiornamento rilevante è registrato qui con data.

- **28 dicembre 2026:** verifica parametri e stato della Legge di Bilancio 2027 (testo approvato dalla Camera, in attesa del voto finale del Senato).

## Limiti e responsabilità

Il risultato è una stima informativa, non consulenza. Vedi [Termini e disclaimer](/termini-di-utilizzo). Errori segnalati a [PLACEHOLDER: contact email — add here] vengono verificati sulle fonti ufficiali e corretti con nota di aggiornamento.

### 5.6 Contatti + modulo web — `/contatti`

# Contatti

Hai una domanda sul calcolatore, hai trovato un errore o un'aliquota non aggiornata? Scrivici: le segnalazioni verificate ci aiutano a correggere e migliorare il sito.

**Email:** [PLACEHOLDER: contact email — add here]

*Non inviare documenti con dati sensibili (busta paga completa, codice fiscale, documenti d'identità): per segnalare un errore bastano RAL, regione, mensilità e voci in discussione, senza dati identificativi. Non forniamo consulenza fiscale personalizzata.*

## Modulo di contatto

- **Nome** *(obbligatorio)* — campo di testo, massimo 100 caratteri.
- **Email** *(obbligatoria)* — campo email con validazione del formato; la usiamo solo per risponderti.
- **Oggetto / motivo** *(obbligatorio)* — menu a tendina: Segnalazione errore di calcolo · Aliquota o regola non aggiornata · Domanda sul calcolatore · Privacy · Altro.
- **Messaggio** *(obbligatorio)* — area di testo, minimo 20 e massimo 100 caratteri.
- **Checkbox privacy** *(obbligatoria, non preselezionata)*: «Ho letto l'[informativa privacy](/privacy) e acconsento al trattamento dei dati inseriti per ricevere risposta alla mia richiesta.»

**Pulsante:** «Invia messaggio»

**Messaggio di successo:** «Grazie! Il tuo messaggio è stato inviato. Ti risponderemo all'indirizzo email indicato. Se non ricevi risposta, controlla la cartella spam o scrivici a [PLACEHOLDER: contact email — add here].»

**Messaggi di errore:**
- Campo mancante: «Compila questo campo per inviare il messaggio.»
- Email non valida: «Inserisci un indirizzo email valido, per esempio nome@esempio.it.»
- Checkbox non selezionata: «Per inviare il messaggio devi accettare l'informativa privacy.»
- Invio fallito: «Invio non riuscito. Riprova tra qualche minuto oppure scrivici a [PLACEHOLDER: contact email — add here].»

## Note di implementazione (per lo sviluppatore, non pubblicare)

- Anti-spam senza tracciamento inutile: honeypot nascosto + controllo tempo minimo di compilazione + rate-limit lato server; evitare CAPTCHA di terzi con tracciamento finché possibile; se serve, valutare soluzioni privacy-friendly e dichiararle in privacy/cookie policy.
- Validazione sia client sia server; sanificazione input; protezione CSRF; invio email tramite [PLACEHOLDER: form/email provider — add here]; nessuna conservazione nel database se non necessaria, altrimenti retention [PLACEHOLDER: retention period for contact messages — add here].
- Accessibilità: label associate ai campi, errori annunciati e collegati ai campi, focus visibile, contrasto sufficiente, funzionamento da tastiera.
- Performance: modulo leggero, nessuno script di terzi caricato prima dell'interazione; la pagina deve restare veloce (target PageSpeed 90+).
- Dopo l'attivazione: aggiornare Privacy policy sezione 5, aggiungere /contatti a sitemap, footer e pagina Chi siamo.

## 6. FAQ page — `/domande-frequenti` (120 FAQs, separate page)

# Domande frequenti sullo stipendio netto

**120 domande e risposte sullo stipendio netto 2027.** Ultimo aggiornamento: 28 dicembre 2026. Le domande sono formulate come le cercano davvero i lavoratori ("quanto prendo netto con 30.000 euro di RAL nel 2027?", "cosa cambia nel 2027?", "la tredicesima è tassata di più?") e ogni risposta inizia con la risposta diretta, poi la spiegazione: è il formato che Google e gli AI Overview possono estrarre e citare. Ogni categoria chiude con il link alla pagina di approfondimento e al calcolatore (mappa completa §3.3, intent per categoria in Appendice §6.1). Dove una regola 2027 è ancora una proposta in discussione lo diciamo chiaramente, distinguendola dalla normativa vigente. Le risposte sono informative e non sostituiscono la consulenza di un professionista: per il tuo caso usa il [calcolatore](/calcolatore) e leggi la [metodologia](/metodologia-e-fonti).

## Indice

- [1. Basi: RAL, lordo e netto](#categoria-1)
- [2. IRPEF e scaglioni](#categoria-2)
- [3. Detrazioni per lavoro dipendente](#categoria-3)
- [4. Cuneo fiscale e trattamento integrativo](#categoria-4)
- [5. Contributi INPS](#categoria-5)
- [6. Addizionali regionali e comunali](#categoria-6)
- [7. Mensilità, tredicesima e quattordicesima](#categoria-7)
- [8. Contratti, part-time e apprendistato](#categoria-8)
- [9. Famiglia, figli e Assegno Unico](#categoria-9)
- [10. Busta paga, conguaglio e differenze](#categoria-10)
- [11. TFR, welfare e fringe benefit](#categoria-11)
- [12. Offerte di lavoro, partita IVA e uso del calcolatore](#categoria-12)

## 1. Basi: RAL, lordo e netto {#categoria-1}

### 1. Che cos'è la RAL?

La RAL è la Retribuzione Annua Lorda: lo stipendio annuo prima di contributi INPS, IRPEF e addizionali. Comprende le mensilità previste dal contratto, quindi tredicesima ed eventuale quattordicesima se spettano. Non comprende di norma premi variabili, straordinari e rimborsi, che vanno valutati separatamente quando confronti due offerte di lavoro.

[Link interno: /glossario — che cos'è la RAL e le altre voci della busta paga]

### 2. Che differenza c'è tra stipendio lordo e netto?

Il lordo è l'importo contrattuale prima delle trattenute. Il netto è ciò che ricevi in busta paga dopo contributi previdenziali a tuo carico, IRPEF al netto delle detrazioni e addizionali regionale e comunale. Eventuali somme aggiuntive, come il trattamento integrativo o la somma del cuneo fiscale, possono aumentare il netto.

### 3. Come si calcola lo stipendio netto dalla RAL nel 2027?

Si parte dalla RAL, si sottraggono i contributi INPS a carico del lavoratore e si ottiene l'imponibile fiscale. Su questo si calcola l'IRPEF lorda, si applicano detrazioni e benefici, si aggiungono le addizionali locali e si divide il netto annuo per il numero di mensilità previste dal contratto.

[Link interno: /calcolatore — calcola il tuo stipendio netto 2027 dalla RAL]

### 4. Stessa RAL, netto diverso: perché succede?

Perché contano regione e comune di residenza, tipo di contratto, giorni lavorati, familiari a carico, altre entrate e voci accessorie come premi o welfare. Anche le addizionali dell'anno precedente trattenute a rate possono cambiare il netto di un singolo mese, pur a parità di RAL.

### 5. Il netto annuo diviso per 13 è uguale a ogni busta paga?

No. È una media utile per confrontare offerte, ma le buste reali variano: tredicesima e quattordicesima hanno regole proprie, le addizionali sono trattenute a rate e a dicembre arriva il conguaglio. Per questo il netto di un mese ordinario può differire dalla media annua.

### 6. Che cos'è l'imponibile fiscale?

È la base su cui si calcola l'IRPEF. Per un dipendente è in genere la retribuzione lorda meno i contributi previdenziali deducibili a suo carico e altre eventuali deduzioni. Non coincide con la RAL: confondere i due valori porta a stimare un'imposta più alta di quella reale.

### 7. Che cos'è il reddito complessivo?

È la somma dei redditi rilevanti ai fini IRPEF in un anno, per esempio lavoro dipendente più altri redditi. Molte soglie, come detrazioni e benefici del cuneo fiscale, si valutano sul reddito complessivo e non solo sulla RAL: un secondo reddito può quindi ridurre o azzerare alcuni vantaggi.

### 8. La RAL comprende la tredicesima?

Sì, se il contratto la prevede: la RAL è annua e include tutte le mensilità ordinarie e aggiuntive spettanti. Quando leggi un'offerta, chiedi sempre quante mensilità comprende e se premi, welfare e buoni pasto sono dentro o fuori dalla cifra dichiarata.

### 9. Quanto prendo netto con 30.000 euro di RAL nel 2027?

Dipende da regione, comune, mensilità e situazione familiare, quindi non esiste un unico valore corretto. Con 13 mensilità e senza familiari a carico il netto mensile medio si colloca in genere intorno ai 1.800 euro, ma usa il calcolatore con i tuoi dati e considera il risultato una stima indicativa.

[Link interno: /esempi-ral — esempi RAL e netto mensile 2027 per fascia]

### 10. Perché il netto non cresce in proporzione alla RAL?

Perché all'aumentare del reddito crescono aliquota marginale IRPEF e addizionali, mentre detrazioni e benefici del cuneo fiscale si riducono fino ad azzerarsi. Un aumento lordo viene quindi tassato più della media: è normale che, per esempio, 1.000 euro lordi in più valgano molto meno in netto.


*Approfondisci: [esempi RAL e netto mensile 2027](/esempi-ral) · [calcola il tuo caso](/calcolatore).*

## 2. IRPEF e scaglioni {#categoria-2}

### 11. Quali sono le aliquote IRPEF 2027?

Normativa vigente: 23% fino a 28.000 euro di imponibile, 33% tra 28.000 e 50.000 euro e 43% oltre. Proposta in discussione nella manovra 2027 (approvata dalla Camera, in attesa del voto finale del Senato al 28 dicembre 2026): per il solo 2027 il 33% si estende fino a 55.000 euro. Finché non è pubblicata in Gazzetta Ufficiale, non è ancora legge.

[Link interno: /guida-2027 — guida allo stipendio netto 2027 e alle novità in discussione]

### 12. Le aliquote IRPEF si applicano a tutto il reddito?

No, sono marginali: ogni aliquota colpisce solo la fetta di reddito dentro il suo scaglione. Se superi di poco i 28.000 euro, il 33% si applica solo all'eccedenza, non a tutto l'imponibile. Superare uno scaglione non fa quindi crollare il netto, anche se l'aumento netto sarà più piccolo.

### 13. Che cos'è l'aliquota marginale?

È la percentuale di trattenute che colpisce l'ultimo euro guadagnato o un aumento di stipendio. Include IRPEF, addizionali e la riduzione di detrazioni e benefici. È il valore giusto da guardare quando valuti un aumento, un premio o ore di straordinario, più della tassazione media.

### 14. Che cos'è l'aliquota media?

È il rapporto tra imposte e contributi totali e reddito lordo: indica quanta parte complessiva della RAL non arriva in busta paga. È utile per una visione d'insieme, ma non dice quanto resterà di un aumento: per quello serve l'aliquota marginale effettiva.

### 15. Che differenza c'è tra IRPEF lorda e netta?

L'IRPEF lorda è l'imposta calcolata con gli scaglioni sull'imponibile. L'IRPEF netta è ciò che resta dopo detrazioni per lavoro dipendente, familiari e ulteriore detrazione del cuneo fiscale. Se le detrazioni superano l'imposta lorda, l'IRPEF netta si azzera, senza generare automaticamente un rimborso.

### 16. Quando non si paga IRPEF da dipendente?

Con solo reddito da lavoro dipendente per l'intero anno, intorno a 8.500 euro di reddito la detrazione da 1.955 euro può azzerare l'IRPEF lorda. È la cosiddetta no tax area: restano però da valutare contributi INPS, addizionali locali e l'eventuale presenza di altri redditi.

### 17. Gli scaglioni si calcolano sulla RAL o sull'imponibile?

Sull'imponibile fiscale, cioè dopo i contributi INPS deducibili a carico del lavoratore. Una RAL di 30.000 euro produce quindi un imponibile più basso, e parte del reddito può restare nel primo scaglione anche se la RAL supera i 28.000 euro.

### 18. Cosa cambia per lo stipendio netto tra 2026 e 2027?

Con la normativa vigente non cambia nulla: il 33% resta tra 28.000 e 50.000 euro. Se la manovra 2027 viene approvata definitivamente, per il solo 2027 il 33% arriva fino a 55.000 euro: risparmio di 100 euro ogni 1.000 euro di imponibile oltre i 50.000, fino a un massimo di 500 euro l'anno. Sotto i 50.000 euro di imponibile il risparmio è zero.

[Link interno: /metodologia-e-fonti — normativa vigente e proposta 2027: cosa usiamo nel calcolo]

### 19. Le proposte per il 2027 sono già legge?

Al 28 dicembre 2026 non ancora: la manovra 2027 è stata approvata dalla Camera il 22 dicembre ed è in attesa del voto finale del Senato, atteso il 29 dicembre, poi serve la pubblicazione in Gazzetta Ufficiale. Fino ad allora l'estensione del 33% fino a 55.000 euro è una proposta in discussione, non normativa vigente: un calcolatore serio deve dichiarare quale scenario sta usando.

### 20. Chi stabilisce le aliquote IRPEF?

Le aliquote nazionali sono fissate dalla legge, nel Testo Unico delle Imposte sui Redditi, e possono essere modificate dalle leggi di bilancio. Le addizionali, invece, sono decise da regioni e comuni entro limiti stabiliti dalla normativa nazionale.


*Approfondisci: [guida alle aliquote IRPEF 2027](/guida-2027) · [calcola il tuo caso](/calcolatore).*

## 3. Detrazioni per lavoro dipendente {#categoria-3}

### 21. Che cos'è la detrazione per lavoro dipendente?

È uno sconto sull'IRPEF lorda riservato ai redditi da lavoro dipendente e assimilati. Riduce l'imposta da pagare e il suo importo dipende dal reddito complessivo e dai giorni di lavoro nell'anno. Non è un rimborso: può al massimo azzerare l'IRPEF dovuta.

### 22. Quanto vale la detrazione per lavoro dipendente nel 2027?

Fino a 15.000 euro di reddito vale 1.955 euro annui. Tra 15.000 e 28.000 euro parte da valori più alti e si riduce con una formula; tra 28.000 e 50.000 euro cala progressivamente fino a zero. Oltre 50.000 euro non spetta.

[Link interno: /detrazioni-lavoro-dipendente — detrazioni 2027: importi, formule ed esempi]

### 23. Perché la detrazione cambia con il reddito?

Il meccanismo è pensato per alleggerire soprattutto i redditi medio-bassi: la detrazione è piena ai livelli più bassi e si riduce man mano che il reddito cresce. Questa riduzione contribuisce ad alzare l'aliquota marginale effettiva nelle fasce intermedie di RAL.

### 24. Che cos'è il bonus di 65 euro nella detrazione?

Per redditi complessivi tra 25.000 e 35.000 euro la detrazione per lavoro dipendente è aumentata di 65 euro annui. È un importo piccolo ma reale, applicato automaticamente dal datore di lavoro in busta paga quando ricorrono le condizioni.

### 25. La detrazione spetta anche per pochi mesi di lavoro?

Sì, ma è rapportata al periodo lavorato nell'anno: chi lavora solo alcuni mesi ha diritto a una quota proporzionale. Per i contratti a tempo determinato esiste anche un importo minimo più alto, pari a 1.380 euro, contro 690 euro per gli altri casi a basso reddito.

### 26. Devo chiedere la detrazione al datore di lavoro?

Di norma il datore la applica automaticamente in base al reddito che ti paga. Se hai altri redditi o più rapporti di lavoro, devi comunicare la situazione o rinunciare alle detrazioni presso un datore, altrimenti rischi un conguaglio a debito in dichiarazione.

### 27. Posso rinunciare alle detrazioni in busta paga?

Sì, puoi chiedere al datore di non applicarle, per esempio se hai altri redditi che ti farebbero superare le soglie. In quel caso paghi più IRPEF ogni mese ma eviti sorprese al conguaglio o in dichiarazione dei redditi, dove recuperi quanto spetta.

### 28. Le detrazioni si applicano sulla tredicesima?

Le detrazioni annue sono ripartite sulle mensilità ordinarie; tredicesima e quattordicesima sono in genere tassate senza detrazioni, quindi il loro netto è proporzionalmente più basso. È uno dei motivi per cui la mensilità aggiuntiva sembra sempre deludente rispetto al lordo.

### 29. Che differenza c'è tra deduzione e detrazione?

La deduzione riduce l'imponibile prima del calcolo dell'imposta, come i contributi INPS. La detrazione riduce direttamente l'IRPEF lorda già calcolata. A parità di importo, una detrazione vale di più per chi ha aliquote basse, una deduzione vale di più per chi ha aliquote alte.

### 30. Se cambio lavoro durante l'anno, perdo le detrazioni?

No, ma ogni datore calcola in base a ciò che conosce. Consegna la Certificazione Unica del precedente datore al nuovo, così il conguaglio di fine anno tiene conto di tutto il reddito e delle detrazioni già usate, evitando doppi benefici o debiti.


*Approfondisci: [detrazioni lavoro dipendente 2027: importi e formule](/detrazioni-lavoro-dipendente).*

## 4. Cuneo fiscale e trattamento integrativo {#categoria-4}

### 31. Che cos'è il taglio del cuneo fiscale nel 2027 e a chi spetta?

È l'insieme di misure che riduce la differenza tra costo del lavoro e netto del dipendente. Dal 2025 non è più uno sconto sui contributi INPS, ma una somma aggiuntiva esente per i redditi più bassi e un'ulteriore detrazione per i redditi medi.

### 32. Come funziona la somma aggiuntiva del cuneo?

Se il reddito complessivo non supera 20.000 euro, il datore paga una somma esente da imposte calcolata sul reddito da lavoro: 7,1% fino a 8.500 euro, 5,3% fino a 15.000 e 4,8% oltre, con un massimo di 960 euro annui. Arriva in busta paga anche se l'IRPEF è zero.

### 33. Come funziona l'ulteriore detrazione del cuneo?

Per redditi complessivi tra 20.000 e 32.000 euro spetta un'ulteriore detrazione di 1.000 euro annui, che si riduce progressivamente tra 32.000 e 40.000 euro fino ad azzerarsi. Si aggiunge alla detrazione per lavoro dipendente, ma può solo ridurre l'IRPEF dovuta.

[Link interno: /detrazioni-lavoro-dipendente — cuneo fiscale e ulteriore detrazione nel dettaglio]

### 34. Il cuneo fiscale spetta anche ai pensionati?

No, le misure del cuneo fiscale descritte qui riguardano i redditi da lavoro dipendente. I pensionati hanno detrazioni proprie e non ricevono né la somma aggiuntiva né l'ulteriore detrazione riservata ai lavoratori dipendenti. Chi cumula pensione e lavoro dipendente deve valutare separatamente le due posizioni, perché le soglie si calcolano sul reddito complessivo.

### 35. Trattamento integrativo 2027: quanto vale e a chi spetta?

È il beneficio, fino a 1.200 euro annui, circa 100 euro al mese, per i dipendenti con reddito complessivo fino a 15.000 euro e imposta lorda sufficiente. Non è tassato e viene pagato dal datore in busta paga, con conguaglio a fine anno.

### 36. Il trattamento integrativo spetta a tutti sotto i 15.000 euro?

Quasi: serve anche che l'IRPEF lorda superi la detrazione per lavoro dipendente ridotta di 75 euro. Con redditi molto bassi, intorno o sotto gli 8.174 euro annui a tempo pieno, l'imposta è troppo piccola e il beneficio non scatta.

### 37. Tra 15.000 e 28.000 euro si può ricevere il trattamento integrativo?

Solo in casi particolari: se specifiche detrazioni superano l'IRPEF lorda, il trattamento copre la differenza fino a 1.200 euro. Non è quindi corretto dire che spetta a tutti fino a 28.000 euro, né che sopra i 15.000 euro sia sempre impossibile.

### 38. Cuneo fiscale e trattamento integrativo si sommano?

Sì, possono coesistere: sotto i 15.000 euro di reddito è possibile ricevere sia la somma aggiuntiva del cuneo sia il trattamento integrativo, se ricorrono le condizioni di entrambi. Sopra i 20.000 euro resta solo l'ulteriore detrazione, e sopra i 40.000 euro nessun beneficio del cuneo.

### 39. Devo fare domanda per cuneo e trattamento integrativo?

No, il datore li applica automaticamente in base al reddito previsto. Se hai altri redditi che ti fanno superare le soglie, comunicalo: gli importi non dovuti vengono recuperati al conguaglio o in dichiarazione, con buste paga più leggere nei mesi successivi.

### 40. Perché a dicembre il bonus può essere recuperato?

Perché durante l'anno il datore lavora su una previsione di reddito. A dicembre, con il reddito annuo definitivo, verifica se somma aggiuntiva, ulteriore detrazione e trattamento integrativo spettavano davvero: se hai superato le soglie, recupera l'eccedenza in busta paga.


*Approfondisci: [cuneo fiscale e trattamento integrativo nel dettaglio](/detrazioni-lavoro-dipendente).*

## 5. Contributi INPS {#categoria-5}

### 41. Quanti contributi INPS paga un dipendente nel 2027?

Nel settore privato la quota IVS a carico del lavoratore è in genere il 9,19% della retribuzione imponibile previdenziale. Alcuni settori e fondi aggiungono piccole percentuali, per esempio per CIGS o FIS, quindi in busta paga la trattenuta totale può essere leggermente più alta.

[Link interno: /come-si-calcola — come i contributi INPS riducono l'imponibile fiscale]

### 42. Chi paga il resto dei contributi?

La contribuzione pensionistica totale è il 33% della retribuzione: 9,19% a carico tuo e 23,81% a carico del datore. La quota del datore è un costo aziendale e non viene sottratta dalla tua RAL, ma spiega perché assumere costa molto più dello stipendio lordo.

### 43. I contributi INPS si pagano sulla RAL intera?

Si calcolano sull'imponibile previdenziale, che include la maggior parte delle voci retributive, tredicesima compresa. Alcune voci, come buoni pasto entro i limiti e welfare, possono essere esenti: per questo imponibile previdenziale e RAL non coincidono sempre.

### 44. Che cos'è l'1% aggiuntivo INPS?

Sulla parte di retribuzione annua che supera una soglia aggiornata ogni anno, per il 2026 pari a 56.224 euro (soglia 2027 da aggiornare con la circolare INPS), il dipendente paga un ulteriore 1% di contributi. Riguarda quindi solo le RAL più alte e solo sulla quota eccedente la soglia.

### 45. Che cos'è il massimale contributivo?

È il tetto annuo di retribuzione oltre il quale non si pagano più contributi pensionistici, per chi ha iniziato a contribuire dopo il 1995. Per il 2026 è pari a 122.295 euro (importo 2027 da aggiornare con la circolare INPS). Chi ha contributi anteriori al 1996 segue in genere regole diverse.

### 46. I contributi INPS sono deducibili?

Sì, i contributi previdenziali obbligatori a tuo carico riducono l'imponibile fiscale: paghi l'IRPEF solo sulla parte di reddito che resta dopo averli sottratti. È un vantaggio automatico, già incluso nel calcolo dalla RAL al netto.

### 47. Apprendistato: quanti contributi paga l'apprendista e quanto è il netto?

No, l'apprendista paga in genere il 5,84% invece del 9,19%, e anche il datore ha aliquote ridotte. A parità di RAL, quindi, un apprendista ha un netto più alto, ma al termine dell'apprendistato le aliquote ordinarie riducono il netto se la RAL non cresce.

[Link interno: /apprendistato — stipendio netto in apprendistato (quando la pagina è pubblicata; fino ad allora /calcolatore)]

### 48. I dipendenti pubblici pagano il 9,19%?

No, i fondi pensionistici dei dipendenti pubblici hanno aliquote diverse: per esempio 8,80% per la CTPS e 8,85% per CPDEL e fondi analoghi. Un calcolatore per il settore privato non va quindi usato per stimare con precisione lo stipendio pubblico.

### 49. Che cosa sono CIGS e FIS in busta paga?

Sono fondi di integrazione salariale che finanziano ammortizzatori sociali in caso di sospensione o riduzione del lavoro. A seconda di settore e dimensione aziendale, una piccola quota è a carico del lavoratore e si aggiunge al 9,19% IVS.

### 50. I contributi versati vanno persi?

No, finanziano pensione e prestazioni come disoccupazione, malattia e maternità, secondo le regole INPS. Non sono un risparmio individuale rimborsabile, ma i contributi accreditati restano sulla tua posizione assicurativa anche cambiando datore di lavoro. Puoi controllare l'estratto conto contributivo sul sito INPS e segnalare eventuali periodi mancanti.


*Approfondisci: [come i contributi INPS riducono l'imponibile](/come-si-calcola) · [calcola il tuo caso](/calcolatore).*

## 6. Addizionali regionali e comunali {#categoria-6}

### 51. Che cosa sono le addizionali IRPEF?

Sono imposte aggiuntive all'IRPEF nazionale, decise da regione e comune di residenza. Si calcolano in genere sullo stesso imponibile fiscale e si pagano solo se è dovuta IRPEF nazionale. Sono il motivo principale per cui il netto cambia da una città all'altra.

### 52. Quanto vale l'addizionale regionale IRPEF nel 2027?

L'aliquota base nazionale è 1,23% e le regioni possono aumentarla, in via ordinaria fino a 3,33%, spesso con scaglioni per reddito. Alcune regioni applicano aliquote più basse, altre più alte per i redditi maggiori: va sempre controllata la tabella ufficiale dell'anno.

[Link interno: /addizionali-regionali — tabella addizionali regionali IRPEF 2027 per regione]

### 53. Quanto vale l'addizionale comunale IRPEF nel 2027?

Molti comuni applicano fino allo 0,8%, alcuni non la applicano affatto e pochi grandi comuni in particolari condizioni possono superare quel limite. Spesso è prevista una soglia di esenzione: sotto quel reddito non si paga, sopra si paga sull'intero imponibile.

### 54. Quale residenza conta per le addizionali?

Conta il domicilio fiscale al 1° gennaio dell'anno di riferimento. Se ti trasferisci durante l'anno, per quell'anno restano in genere le aliquote della precedente residenza: il cambiamento si riflette sulle addizionali dell'anno successivo. Aggiorna la residenza anagrafica e comunica al datore le variazioni rilevanti per le ritenute in busta paga.

### 55. Quando vengono trattenute le addizionali?

In busta paga le addizionali dell'anno precedente sono trattenute a rate nei mesi successivi, e per la comunale è previsto anche un acconto del 30%. Per questo una busta paga può contenere addizionali calcolate su redditi di un altro anno o di un altro datore.

### 56. Perché il calcolatore chiede la regione?

Perché l'addizionale regionale varia molto: su un imponibile di 27.000 euro, la differenza tra un'aliquota dell'1% e una del 2% vale circa 270 euro l'anno. Senza regione e comune, qualsiasi netto dichiarato è solo una media approssimativa.

### 57. Il comune incide davvero sul netto?

Sì, anche se meno della regione: tra un comune senza addizionale e uno allo 0,8%, su 27.000 euro di imponibile la differenza è circa 216 euro annui. Le soglie di esenzione possono azzerare l'addizionale per i redditi più bassi.

### 58. Dove trovo le aliquote ufficiali di regione e comune?

Sul sito del Dipartimento delle Finanze del MEF, che pubblica tabelle regionali e delibere comunali per anno. È la fonte da usare per verificare un calcolatore: le aliquote cambiano e i siti non sempre aggiornano tutte le delibere in tempo.

[Link interno: /metodologia-e-fonti — fonti ufficiali e data di verifica delle aliquote]

### 59. Le addizionali si pagano anche con IRPEF zero?

In genere no: se dopo le detrazioni l'IRPEF nazionale è zero, anche addizionali regionale e comunale non sono dovute per quell'anno. Restano però le rate di addizionali di anni precedenti già maturate e trattenute in busta paga.

### 60. Trasferirsi cambia subito il netto?

Non subito: le addizionali seguono la residenza al 1° gennaio, quindi l'effetto arriva l'anno dopo. Inoltre le rate in busta paga possono riferirsi al comune precedente, creando per alcuni mesi un netto diverso da quello previsto dal nuovo indirizzo.


*Approfondisci: [tabella addizionali regionali e comunali 2027](/addizionali-regionali).*

## 7. Mensilità, tredicesima e quattordicesima {#categoria-7}

### 61. Che cosa sono le mensilità?

Sono le rate in cui la RAL viene pagata durante l'anno: di solito 12 mensilità ordinarie più la tredicesima, e in alcuni contratti anche la quattordicesima. A parità di RAL, più mensilità significano importi mensili più bassi ma lo stesso totale annuo lordo.

### 62. La tredicesima è uno stipendio in più? Quando viene pagata?

È una mensilità aggiuntiva prevista dalla maggior parte dei contratti, maturata mese per mese durante l'anno e pagata in genere a dicembre. Non è un regalo: fa parte della RAL. Se lavori solo parte dell'anno, spetta in proporzione ai mesi lavorati.

### 63. Perché la tredicesima netta è più bassa dello stipendio mensile?

Perché sulla tredicesima si pagano contributi e IRPEF senza le detrazioni ripartite sulle mensilità ordinarie, e possono incidere le addizionali a rate. Il netto della tredicesima è quindi proporzionalmente più basso di quello di un mese normale, a parità di lordo.

[Link interno: /tredicesima-e-quattordicesima-netta — calcola tredicesima e quattordicesima netta]

### 64. Quattordicesima: a chi spetta e quando viene pagata?

È una mensilità aggiuntiva prevista solo da alcuni contratti collettivi, per esempio commercio e turismo, pagata di solito tra giugno e luglio. Come la tredicesima fa parte della RAL e matura in proporzione al periodo lavorato.

### 65. È meglio 13 o 14 mensilità?

A parità di RAL il totale annuo è quasi uguale: cambia la distribuzione durante l'anno e piccole differenze fiscali legate a detrazioni e conguaglio. Confronta sempre la RAL e il netto annuo, non la singola mensilità, quando valuti due offerte.

[Link interno: /confronto-offerte — confronta due offerte per netto annuo stimato]

### 66. Se inizio a lavorare a metà anno, la tredicesima è intera?

No, matura in proporzione ai mesi lavorati, in genere un dodicesimo per ogni mese, con regole contrattuali sulle frazioni di mese. Lo stesso vale per la quattordicesima e per le ferie: il primo anno gli importi aggiuntivi sono ridotti.

### 67. Le mensilità aggiuntive incidono sul TFR?

Sì, tredicesima e quattordicesima fanno parte della retribuzione utile per calcolare la quota annua di TFR, perché sono parte dello stipendio annuo. Escluderle sottostima sia il TFR sia il costo complessivo del rapporto di lavoro.

### 68. Posso chiedere la tredicesima ogni mese?

Solo se il contratto o un accordo aziendale lo prevede, con la cosiddetta mensilizzazione. In quel caso ricevi ogni mese una quota della tredicesima, ma a dicembre non arriva la mensilità aggiuntiva: il totale annuo non cambia.

### 69. Perché a dicembre la busta paga è diversa?

A dicembre si sommano tredicesima, conguaglio fiscale di fine anno e recupero di eventuali bonus non dovuti. Può quindi essere molto più alta o, se il conguaglio è a debito, meno ricca del previsto: non è un mese rappresentativo del tuo netto ordinario.

### 70. Lo stipendio mensile lordo come si ricava dalla RAL?

Si divide la RAL per il numero di mensilità: con RAL 26.000 euro e 13 mensilità, il lordo mensile è 2.000 euro. Attenzione: alcuni contratti indicano il minimo mensile e la RAL va ricavata moltiplicandolo per le mensilità previste.


*Approfondisci: [calcola tredicesima e quattordicesima netta](/tredicesima-e-quattordicesima-netta).*

## 8. Contratti, part-time e apprendistato {#categoria-8}

### 71. Come si calcola lo stipendio netto part-time nel 2027?

Si parte dalla RAL effettiva part-time, cioè la RAL a tempo pieno riproporzionata alla percentuale di orario. Il netto non cala in proporzione esatta, perché detrazioni e benefici pesano di più sui redditi bassi: un 50% di orario può dare più del 50% del netto pieno.

[Link interno: /part-time — stipendio netto part-time (quando la pagina è pubblicata; fino ad allora /calcolatore)]

### 72. Il part-time verticale cambia il calcolo?

Ai fini fiscali conta soprattutto il reddito annuo complessivo e i giorni o periodi lavorati. Orario concentrato in alcuni mesi può cambiare la distribuzione delle buste paga e la maturazione di tredicesima e ferie, secondo le regole del contratto collettivo.

### 73. Che cos'è l'apprendistato professionalizzante?

È un contratto a tempo indeterminato con formazione, in cui la retribuzione può essere inferiore a quella del livello finale e i contributi sono ridotti: il lavoratore paga in genere il 5,84%. Al termine, se il rapporto continua, si applicano retribuzione e contributi ordinari.

### 74. Un contratto a tempo determinato è tassato diversamente?

Le aliquote IRPEF e INPS sono le stesse, ma detrazioni e benefici sono rapportati al periodo lavorato e la detrazione minima è più alta. Alla scadenza, il conguaglio può produrre rimborsi o recuperi perché il reddito annuo definitivo è diverso dalla previsione.

### 75. Che differenza c'è tra RAL e costo aziendale?

La RAL è lo stipendio lordo del dipendente. Il costo aziendale aggiunge contributi a carico del datore, circa il 23,81% di IVS più altri oneri, TFR e fondi contrattuali. Il costo totale può superare la RAL di circa un terzo, senza che quella parte arrivi al lavoratore.

### 76. Che cosa sono i minimi CCNL?

Sono le retribuzioni minime fissate dai contratti collettivi nazionali per livello e qualifica. La RAL offerta non può essere inferiore al minimo del livello di inquadramento, ma può essere più alta con superminimi individuali o aziendali.

### 77. Che cos'è il superminimo?

È la parte di retribuzione che supera il minimo contrattuale del livello. Può essere assorbibile, cioè ridursi quando i minimi CCNL aumentano, oppure non assorbibile: la distinzione va letta nella lettera di assunzione, perché incide sugli aumenti futuri.

### 78. Come sono tassati gli straordinari in busta paga?

In genere come reddito da lavoro dipendente, con contributi e IRPEF secondo l'aliquota marginale, salvo specifiche imposte sostitutive previste per particolari voci e periodi. Per questo un'ora di straordinario netta vale meno di quanto suggerisce la maggiorazione lorda.

### 79. Che cos'è il premio di risultato?

È un premio variabile legato a obiettivi aziendali, previsto da accordi collettivi. Entro limiti e condizioni di legge può essere tassato con imposta sostitutiva agevolata invece dell'IRPEF ordinaria, oppure convertito in welfare: le aliquote agevolate cambiano con le leggi di bilancio, verifica l'anno.

### 80. Lavoro da remoto per un'azienda estera: cambia il netto?

Dipende da residenza fiscale, luogo di lavoro e soggetto che paga lo stipendio. Se sei residente in Italia, in genere il reddito è tassato in Italia e servono adempimenti specifici per contributi e ritenute: è un caso da verificare con un consulente del lavoro.


*Approfondisci: [calcola il netto con il tuo contratto](/calcolatore) (pagine part-time e apprendistato in arrivo, §3.2 R10).*

## 9. Famiglia, figli e Assegno Unico {#categoria-9}

### 81. Chi è un familiare fiscalmente a carico?

Un familiare con reddito complessivo non superiore a 2.840,51 euro annui, soglia elevata a 4.000 euro per i figli fino a 24 anni. Superare la soglia anche di poco fa perdere detrazioni e vantaggi collegati per l'intero anno.

### 82. Quanto vale la detrazione per il coniuge a carico?

Dipende dal reddito di chi la richiede: fino a 15.000 euro segue una formula decrescente da 800 euro, tra 15.000 e 40.000 euro vale 690 euro, poi si riduce fino ad azzerarsi a 80.000 euro. Il coniuge deve essere fiscalmente a carico e non legalmente separato.

### 83. Esiste ancora la detrazione per figli sotto i 21 anni?

No, dal 2022 è stata sostituita dall'Assegno Unico pagato dall'INPS. Per i figli sotto i 21 anni non si applica la detrazione in busta paga: il sostegno arriva separatamente, in base a ISEE e composizione del nucleo familiare.

### 84. Quanto vale la detrazione per figli dai 21 ai 30 anni?

Fino a 950 euro annui per figlio fiscalmente a carico, ridotti in proporzione al reddito con soglia di riferimento di 95.000 euro, aumentata per più figli. Dai 30 anni la detrazione cessa, salvo figli con disabilità certificata, per cui può continuare.

### 85. Assegno Unico 2027: quanto vale e a chi spetta?

È il sostegno INPS per i figli a carico, in genere fino a 21 anni a determinate condizioni dopo i 18. L'importo dipende dall'ISEE: per il 2026, per un figlio minorenne va da 203,80 euro mensili con ISEE basso a 58,30 euro senza ISEE o con ISEE alto, salvo maggiorazioni; gli importi 2027 vanno aggiornati con la rivalutazione INPS.

[Link interno: /calcolatore — inserisci i familiari a carico nel calcolo del netto]

### 86. L'Assegno Unico arriva in busta paga?

No, lo paga direttamente l'INPS sul conto del richiedente, o diviso al 50% tra i genitori se richiesto. Non fa parte dello stipendio, non è tassato e non va sommato al netto mensile quando confronti due offerte di lavoro.

### 87. Serve l'ISEE per l'Assegno Unico?

Non è obbligatorio, ma senza ISEE si riceve solo l'importo minimo. Presentare l'ISEE aggiornato è quindi conveniente per la maggior parte delle famiglie, perché l'assegno cresce al diminuire dell'ISEE e sono previste maggiorazioni in casi specifici.

### 88. Altri familiari a carico danno detrazioni?

Dal 2025 la detrazione fino a 750 euro è limitata agli ascendenti conviventi fiscalmente a carico, come genitori o nonni, con riduzione al crescere del reddito fino a 80.000 euro. Fratelli, suoceri e altri parenti non danno più diritto a questa detrazione.

### 89. Come si dividono le detrazioni tra genitori?

In genere la detrazione per figli dai 21 anni è ripartita al 50% tra i genitori. In casi previsti dalla legge può essere attribuita interamente al genitore con reddito più alto, se l'altro non può utilizzarla perché incapiente.

### 90. Devo comunicare i familiari a carico al datore?

Sì, con il modulo delle detrazioni a inizio rapporto e ogni volta che la situazione cambia, per esempio nascita, matrimonio o un familiare che supera la soglia di reddito. Comunicazioni mancanti portano a conguagli a debito o crediti da recuperare in dichiarazione.


*Approfondisci: [inserisci i familiari a carico nel calcolatore](/calcolatore).*

## 10. Busta paga, conguaglio e differenze {#categoria-10}

### 91. Come si legge la busta paga voce per voce?

Parti da lordo del mese, imponibile previdenziale e contributi trattenuti, poi imponibile fiscale, IRPEF, detrazioni applicate e addizionali a rate. Alla fine trovi il netto pagato. Confrontare queste voci con il calcolatore aiuta a capire dove nasce una differenza.

[Link interno: /come-leggere-la-busta-paga — busta paga voce per voce con esempio completo]

### 92. Che cos'è il conguaglio di fine anno?

È la verifica definitiva, di solito a dicembre, tra imposte trattenute mese per mese su base previsionale e imposte realmente dovute sul reddito annuo. Può generare un rimborso in busta paga oppure una trattenuta aggiuntiva se hai pagato troppo poco.

### 93. Perché il netto cambia da un mese all'altro?

Per straordinari, assenze, malattia, premi, rate di addizionali, tredicesima e conguaglio. Anche i giorni lavorati nel mese incidono su detrazioni e benefici rapportati al periodo. Un singolo mese non rappresenta quindi il netto medio annuo.

### 94. Che cosa sono le trattenute per addizionali in busta?

Sono le rate delle addizionali regionale e comunale maturate l'anno precedente, più l'acconto comunale. Se hai cambiato lavoro o residenza, possono riferirsi a redditi e aliquote diversi da quelli attuali, rendendo il confronto con un calcolatore più difficile.

### 95. Il datore può sbagliare la busta paga?

Sì, per esempio applicando detrazioni non spettanti, aliquote locali errate o omettendo un familiare a carico comunicato. Conserva buste paga e Certificazione Unica e segnala l'errore per iscritto: molte correzioni si sistemano con il conguaglio o in dichiarazione.

### 96. Che cos'è la Certificazione Unica?

È il documento annuale con cui il datore certifica redditi pagati, ritenute IRPEF, contributi e detrazioni applicate. Serve per la dichiarazione dei redditi e per consegnare i dati a un nuovo datore di lavoro durante lo stesso anno.

### 97. Serve fare la dichiarazione dei redditi da dipendente?

Non sempre, se hai un solo datore e nessuna spesa da detrarre. Diventa utile o necessaria con più redditi, spese detraibili come sanitarie o mutuo, o per recuperare detrazioni non applicate in busta paga e verificare bonus spettanti.

### 98. Che cosa succede con due lavori nello stesso anno?

Ogni datore applica detrazioni e benefici come se fosse l'unico reddito, rischiando di superare soglie e scaglioni. Comunica la situazione, rinuncia alle detrazioni presso un datore o consegna la Certificazione Unica al datore principale per il conguaglio complessivo.

### 99. Perché il netto del calcolatore è diverso dalla busta paga?

Le cause tipiche sono addizionale comunale non inclusa, voci accessorie, rate di addizionali di anni precedenti, giorni lavorati, familiari a carico e conguagli. Un calcolatore onesto dichiara cosa include e cosa esclude: confronta le singole voci, non solo il totale.

[Link interno: /metodologia-e-fonti — cosa include e cosa esclude il nostro calcolo]

### 100. Quando conviene rivolgersi a un CAF o consulente?

Con più redditi, lavoro all'estero, redditi da locazione, familiari complessi o conguagli elevati. Un calcolatore online stima lo stipendio, ma non sostituisce la verifica professionale della tua posizione fiscale e previdenziale completa. Porta buste paga, Certificazione Unica e ultima dichiarazione per una verifica rapida ed efficace.


*Approfondisci: [come leggere la busta paga voce per voce](/come-leggere-la-busta-paga).*

## 11. TFR, welfare e fringe benefit {#categoria-11}

### 101. Che cos'è il TFR e come si calcola la quota annua?

Il Trattamento di Fine Rapporto è una retribuzione differita: ogni anno matura una quota pari in genere alla retribuzione annua utile divisa per 13,5, meno un contributo dello 0,50%. Si riceve alla fine del rapporto, salvo anticipazioni nei casi previsti.

[Link interno: /tfr-netto — calcolo TFR netto e accantonato]

### 102. Il TFR è incluso nel netto mensile?

No, non viene pagato ogni mese, salvo accordi specifici o anticipazioni. Va considerato come risparmio differito quando confronti offerte: due RAL uguali con TFR in azienda o in fondo pensione hanno effetti diversi su liquidità e tassazione finale.

### 103. Come viene rivalutato il TFR in azienda?

Il montante accantonato, esclusa la quota dell'anno, è rivalutato ogni anno dell'1,5% più il 75% dell'aumento dell'indice ISTAT dei prezzi. Sulla rivalutazione si applica un'imposta sostitutiva del 17%, trattenuta dal datore. Negli anni di inflazione alta la rivalutazione protegge solo in parte il potere d'acquisto del montante accantonato.

### 104. Come è tassato il TFR alla fine del rapporto?

Con tassazione separata, basata su un'aliquota media calcolata sugli anni di servizio, non con l'aliquota marginale dell'ultimo anno. L'importo netto dipende da durata, accantonamenti e rivalutazioni già tassate: una stima semplice va dichiarata approssimativa. Il datore rilascia un prospetto di liquidazione con aliquota applicata e importi lordi e netti da conservare.

### 105. Fringe benefit 2027: cosa sono e qual è la soglia esente?

Sono beni e servizi concessi al dipendente, come auto aziendale, telefono o buoni acquisto. Entro soglie annue stabilite dalla legge possono essere esenti da imposte e contributi; sopra la soglia, l'intero valore può diventare tassabile, quindi i limiti vanno verificati ogni anno.

### 106. Che cosa sono i buoni pasto?

Sono titoli per il pasto giornaliero, esenti entro limiti giornalieri diversi per formato cartaceo ed elettronico. Non fanno parte della RAL e non aumentano TFR o pensione, ma aumentano il valore reale del pacchetto retributivo.

### 107. Che cos'è il welfare aziendale?

È l'insieme di beni e servizi che l'azienda offre ai dipendenti, come sanità integrativa, previdenza, istruzione o buoni spesa, spesso con vantaggi fiscali. Il suo valore netto può superare quello di un aumento lordo equivalente, perché non subisce le stesse trattenute.

### 108. Meglio aumento RAL o welfare?

Dipende da aliquota marginale e bisogni personali: il welfare esente arriva intero, mentre un aumento lordo è ridotto da contributi e imposte, ma aumenta TFR, pensione e base per futuri aumenti. Confronta valore netto annuo e effetti di lungo periodo.

[Link interno: /confronto-offerte — RAL o welfare: confronto sul pacchetto totale]

### 109. Il fondo pensione conviene fiscalmente?

I contributi a forme pensionistiche complementari sono deducibili entro un limite annuo stabilito dalla legge, riducendo l'imponibile IRPEF. Anche il TFR destinato al fondo ha una tassazione finale agevolata a determinate condizioni: valuta costi, rendimenti e orizzonte temporale.

### 110. Che cos'è il cuneo fiscale per l'azienda?

È la differenza tra costo totale del dipendente per l'azienda e netto ricevuto dal lavoratore. Comprende contributi datoriali, imposte e trattenute: ridurlo, a parità di costo, significa più netto al dipendente o più margine per assunzioni.


*Approfondisci: [calcolo TFR netto e accantonato](/tfr-netto) · [RAL o welfare nel confronto offerte](/confronto-offerte).*

## 12. Offerte di lavoro, partita IVA e uso del calcolatore {#categoria-12}

### 111. Come confronto due offerte di lavoro per stipendio netto?

Confronta RAL, mensilità, netto annuo stimato con gli stessi dati di residenza e famiglia, più welfare, buoni pasto, premi, TFR, fondo pensione e stabilità del contratto. Guardare solo il netto mensile medio può nascondere differenze importanti nel pacchetto totale.

[Link interno: /confronto-offerte — confronto offerte di lavoro per netto a confronto]

### 112. Quanta RAL serve per prendere 2.000 euro netti al mese?

Serve un calcolo inverso: partendo dal netto annuo obiettivo si risale alla RAL necessaria, tenendo conto di scaglioni, detrazioni e benefici che cambiano con il reddito. Il risultato dipende da regione, comune, mensilità e familiari, quindi va sempre dichiarato con le sue ipotesi.

[Link interno: /calcolatore-inverso — da netto desiderato a RAL necessaria]

### 113. Un aumento di 100 euro lordi quanto vale in netto in busta paga?

Dipende dall'aliquota marginale effettiva: in molte fasce medie restano circa 45-60 euro netti, meno dove detrazioni e benefici si riducono rapidamente. Chiedi sempre se l'aumento è sulla RAL annua o sulla mensilità, perché la differenza è grande.

### 114. Dipendente o partita IVA forfettaria nel 2027: cosa conviene?

Non si confrontano solo le tasse: il dipendente ha TFR, ferie pagate, malattia, contributi datoriali e stabilità; il forfettario ha imposta sostitutiva e contributi propri, costi, acconti e rischio di mancato pagamento. Serve un confronto sul reddito annuo reale e sulla continuità del lavoro.

### 115. Il netto da dipendente è confrontabile con il fatturato?

No: il fatturato deve coprire imposte, contributi, costi, periodi senza lavoro e assenza di TFR e ferie pagate. Per equivalere a una RAL, il compenso da partita IVA deve in genere essere sensibilmente più alto, in misura che dipende da regime e costi.

### 116. I dati inseriti nel calcolatore vengono salvati?

In questo sito il calcolo avviene nel browser e non è richiesta registrazione: verifica sempre l'informativa privacy aggiornata per sapere se sono attivi strumenti di analisi o pubblicità. Non inserire mai dati identificativi non necessari in un calcolatore di stipendio.

### 117. Il calcolatore sostituisce la busta paga?

No, fornisce una stima basata sulle ipotesi dichiarate: anno fiscale, regione, mensilità, contratto e familiari. La busta paga reale dipende anche da CCNL, voci accessorie, addizionali a rate e conguagli, quindi piccole differenze sono normali.

### 118. Ogni quanto vanno aggiornati i parametri fiscali?

Almeno a ogni legge di bilancio e quando regioni e comuni pubblicano nuove aliquote. Un sito affidabile indica anno di riferimento, fonti ufficiali e data di ultimo aggiornamento, e distingue le regole in vigore dalle proposte non ancora approvate.

### 119. Quali fonti ufficiali devo controllare?

Agenzia delle Entrate per IRPEF e detrazioni, INPS per contributi e Assegno Unico, Dipartimento delle Finanze per addizionali regionali e comunali, e Gazzetta Ufficiale per le leggi. Diffida di calcolatori senza fonti, senza anno di riferimento o con valutazioni non verificabili.

[Link interno: /metodologia-e-fonti — le fonti ufficiali che usiamo e la data di verifica]

### 120. Che cosa devo chiedere prima di accettare un'offerta?

RAL esatta, mensilità, livello CCNL, tipo di contratto, superminimo assorbibile o no, welfare, buoni pasto, premi, fondo pensione, TFR e data di revisione salariale. Con questi dati il calcolatore produce una stima molto più vicina alla prima busta paga reale.

*Approfondisci: [da netto desiderato a RAL necessaria](/calcolatore-inverso) · [confronto offerte di lavoro](/confronto-offerte) · [metodologia e fonti](/metodologia-e-fonti).*


---

*Hai una domanda che non trovi qui? Scrivici dalla pagina [Contatti](/contatti) o a [PLACEHOLDER: contact email — add here].*

### 6.1 Appendice — perché queste FAQ possono rankare nel 2027 (intent → link interno)

How the 120 were audited for future ranking: each question keeps **one unique intent** (no near-duplicates), is phrased as a real Italian search / People-Also-Ask / AI Overview sub-query, starts with the **direct answer in the first sentence**, then explains, and points to **one** deeper page where that genuinely helps. Weak/generic titles were retitled to search phrasing (e.g. FAQ 9 "Quanto prendo netto con 30.000 euro di RAL nel 2027?", FAQ 18 "Cosa cambia per lo stipendio netto tra 2026 e 2027?", FAQ 112 "Quanta RAL serve per prendere 2.000 euro netti al mese?"). 2027 figures keep the vigente-vs-proposta label — ranking for 2027 intent without presenting a proposal as law is exactly the trust signal competitors miss. Refresh rule: every January, re-check the top FAQs against the new legge di bilancio, update figures + "Ultimo aggiornamento", and retitle year-specific questions to the new search year only when that becomes the intent.

**By category:**

| FAQ category | Target search intent / query type | Internal link destination | Why it can rank in 2027 |
|---|---|---|---|
| 1. Basi RAL/netto (1–10) | Definition + amount: "che cos'è la RAL", "30.000 RAL netto 2027", "come si calcola il netto dalla RAL" | `/esempi-ral`, `/calcolatore` | Highest-volume entry intent; amount questions feed AI Overview fan-out and the Esempi table |
| 2. IRPEF e scaglioni (11–20) | News/update: "aliquote IRPEF 2027", "cosa cambia nel 2027", "proposta 55.000 è legge?" | `/guida-2027`, `/metodologia-e-fonti` | Freshness intent every bilancio; vigente-vs-proposta clarity is citable and competitors blur it |
| 3. Detrazioni (21–30) | Amount/eligibility: "detrazione lavoro dipendente 2027 quanto vale" | `/detrazioni-lavoro-dipendente` | Evergreen + yearly amount check; formula table on R2 is the extractable asset |
| 4. Cuneo e trattamento integrativo (31–40) | Eligibility/cliff: "cuneo fiscale 2027 a chi spetta", "trattamento integrativo requisiti" | `/detrazioni-lavoro-dipendente` | Threshold questions (20k/32k/40k) are classic PAA; cliff warnings differentiate |
| 5. Contributi INPS (41–50) | Rate check: "contributi INPS dipendente 9,19%", "apprendista contributi 5,84%" | `/come-si-calcola`, `/calcolatore` | Precise-rate intent; dated INPS thresholds (1% aggiuntivo, massimale) signal freshness |
| 6. Addizionali (51–60) | Local: "addizionale regionale 2027", "addizionale comunale quanto è" | `/addizionali-regionali` | Local intent competitors win with tables; R3 + comune input closes the biggest gap |
| 7. Mensilità e tredicesima (61–70) | Seasonal: "tredicesima netta perché più bassa", "quattordicesima a chi spetta" (Jun/Jul + Dec peaks) | `/tredicesima-e-quattordicesima-netta` | Strong seasonal spikes; question-form H2 + mini-table is AI-Overview friendly |
| 8. Contratti, part-time, apprendistato (71–80) | Persona: "netto part-time 2027", "netto apprendistato", "straordinari tassati" | `/part-time`, `/apprendistato`, `/calcolatore` | Persona intent with less competition than generic RAL queries; prefilled calculator converts |
| 9. Famiglia e Assegno Unico (81–90) | Family money: "Assegno Unico 2027 quanto vale", "familiare a carico soglia" | `/calcolatore`, `/glossario` | Yearly INPS revaluation drives repeat searches; ISEE amounts must be dated |
| 10. Busta paga e conguaglio (91–100) | Problem: "come leggere la busta paga", "netto diverso dal calcolatore", "conguaglio dicembre" | `/come-leggere-la-busta-paga` | Trust/problem intent; worked payslip example is unique, checkable content |
| 11. TFR, welfare, fringe (101–110) | Exit/package: "TFR netto calcolo", "fringe benefit soglia 2027", "RAL o welfare" | `/tfr-netto`, `/confronto-offerte` | Evergreen + yearly fringe-threshold check; package comparison is the differentiator |
| 12. Offerte, partita IVA, calcolatore (111–120) | Decision: "quanta RAL per 2.000 netti", "dipendente o partita IVA forfettaria 2027", "aumento 100 euro lordi in netto" | `/calcolatore-inverso`, `/confronto-offerte`, `/metodologia-e-fonti` | Negotiation intent = repeat visits and links; inverse calculator is table stakes |

**Top ranking FAQs individually** (protect these first when updating; each is a PAA/AI-Overview candidate):

| FAQ | Query it targets | Link destination |
|---|---|---|
| 9. Quanto prendo netto con 30.000 € di RAL nel 2027? | Amount + year, highest volume | `/esempi-ral` |
| 11. Quali sono le aliquote IRPEF 2027? | Bracket table extraction | `/guida-2027` |
| 18. Cosa cambia per lo stipendio netto tra 2026 e 2027? | Change/news intent | `/metodologia-e-fonti` |
| 19. Le proposte per il 2027 sono già legge? | Proposal-vs-law trust query | `/metodologia-e-fonti` |
| 22. Quanto vale la detrazione per lavoro dipendente nel 2027? | Amount + year | `/detrazioni-lavoro-dipendente` |
| 31. Che cos'è il taglio del cuneo fiscale nel 2027 e a chi spetta? | Definition + eligibility | `/detrazioni-lavoro-dipendente` |
| 35. Trattamento integrativo 2027: quanto vale e a chi spetta? | Amount + eligibility | `/detrazioni-lavoro-dipendente` |
| 41. Quanti contributi INPS paga un dipendente nel 2027? | Rate check | `/come-si-calcola` |
| 52–53. Addizionale regionale/comunale 2027 quanto vale? | Local rate check | `/addizionali-regionali` |
| 63. Perché la tredicesima netta è più bassa? | Seasonal why-question | `/tredicesima-e-quattordicesima-netta` |
| 71. Come si calcola lo stipendio netto part-time nel 2027? | Persona + year | `/part-time` → `/calcolatore` |
| 85. Assegno Unico 2027: quanto vale e a chi spetta? | Yearly amount check | `/calcolatore` |
| 91. Come si legge la busta paga voce per voce? | How-to, evergreen | `/come-leggere-la-busta-paga` |
| 99. Perché il netto del calcolatore è diverso dalla busta paga? | Trust/problem | `/metodologia-e-fonti` |
| 101. Che cos'è il TFR e come si calcola la quota annua? | Definition + formula | `/tfr-netto` |
| 105. Fringe benefit 2027: soglia esente? | Yearly threshold check | `/confronto-offerte` |
| 112. Quanta RAL serve per 2.000 € netti al mese? | Inverse/negotiation | `/calcolatore-inverso` |
| 114. Dipendente o partita IVA forfettaria nel 2027? | Decision/comparison | `/confronto-offerte` |


## 7. SEO + page-speed 90+ checklist (every page, assets included)

Scores were not measurable in the audit (PageSpeed API rate limit) — measure mobile first, then desktop, for `/`, `/calcolatore` and every new template before/after fixes; record scores in the Metodologia changelog. 90+ is a target, not a guarantee; AdSense/Analytics typically lower scores, so earn headroom first.

**Assets & performance, in impact order:**
1. Images: WebP/AVIF, exact display sizes + `srcset`, `width`/`height` attributes (CLS), lazy-load below the fold, preload/priority only the LCP hero image.
2. JavaScript: code-split the calculator, defer non-critical JS, remove unused libraries, keep the calculator interactive without blocking the main thread (INP/TBT).
3. Fonts: subset Italian glyphs, `font-display: swap`, self-host or preconnect, limit weights.
4. CSS: purge unused, inline critical CSS, no render-blocking stylesheets.
5. Cloudflare: Brotli/gzip, long cache for hashed static assets, HTTP/2/3, image optimisation; cache HTML carefully so tax updates go live fast.
6. CLS: reserve space for calculator results, banners, embeds; no late fonts/ads shifting layout.
7. Third parties: none now — keep it that way until GA/AdSense; then consent-gated, lazy-loaded after interaction/scroll, reserved ad slots.
8. Test every template (home, calculator, guide, FAQ, trust pages, contact form), mobile + desktop — one fast homepage is not enough.

**Technical SEO:**
- Canonical on every page; single HTTPS/www version with redirect; `lang="it"`, hreflang `it` if variants are added.
- Sitemap with real `lastmod` (not crawl time); add every new page; robots cleaned of contradictory AI-crawler Allow/Disallow.
- Truthful schema only: WebApplication (calculator), BreadcrumbList; FAQPage only for visible Q&A, no rich-result expectation; **no AggregateRating** without real visible reviews.
- Heading hierarchy one H1 per page (table §4); internal linking per priority 12; breadcrumbs; proper 404 page.
- Yearly update ritual: legge di bilancio check → update brackets/verified date/changelog → regional/comunal tables from Dipartimento delle Finanze → refresh 2027→next-year titles/meta only when the new year is the search intent.

## 8. What to avoid (things that will hurt ranking/trust)

- Copied or rewritten competitor text; keyword stuffing in titles, headings or FAQs.
- 100–150 thin near-duplicate FAQs, or the same FAQ block repeated sitewide (current problem). The 120 in §6 each have unique intent — keep it that way.
- Mass programmatic pages (every €100 RAL step, every comune, every CCNL level) without unique value. One strong table page + prefilled calculator states instead.
- Fake ratings, reviews or authors; AggregateRating without visible reviews.
- Presenting proposals as law (2027 €55.000 bracket before Gazzetta Ufficiale), future-dated privacy/schema, wrong-year content.
- Privacy/cookie pages claiming tools not in use; enabling GA/AdSense before consent banner + policy updates.
- Ads before performance headroom; heavy third-party scripts/CAPTCHA that kill the 90+ target.
- Invented testimonials, traffic claims, or "official" wording — this is an independent estimate tool, and saying so clearly is a trust advantage.

## 9. Placeholders to fill (minimal)

| Placeholder | Where |
|---|---|
| `[PLACEHOLDER: contact email — add here]` | Chi siamo, Privacy, Cookie, Termini, Metodologia, Contatti, FAQ closing line — one find-and-replace fills all |
| `[PLACEHOLDER: hosting/CDN provider — add here]` | Privacy §3/§6, Cookie note |
| `[PLACEHOLDER: form/email provider — add here]` | Privacy §5/§6, Contatti implementation notes |
| `[PLACEHOLDER: retention period for technical logs — add here]` | Privacy §3 |
| `[PLACEHOLDER: retention period for contact messages — add here]` | Privacy §5, Contatti notes |
| `[PLACEHOLDER: transfers outside EEA, if any — add here]` | Privacy §6 — delete the line if none |
| Technical cookie name/provider/duration | Cookie table — verify technically before publishing; if no cookie is set, use the replacement sentence in §5.3 |

Legal drafts are templates, not legal advice — have privacy/terms reviewed before relying on them, especially before GA/AdSense.
