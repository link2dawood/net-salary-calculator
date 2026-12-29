# **QuantoPrendoNetto.it — Complete QA Audit** 

**Site:** https://quantoprendonetto.it/ **Audit date:** 29 December 2026 (live testing approx. 13:37–14:05 UTC / 18:37–19:05 PKT) **Type:** Black-box functional, mathematical, domain (Italian payroll/tax), UI/UX, accessibility, SEO, security/privacy audit 

**Production changes made during audit:** None. No forms submitted, no accounts created, no code changed. 

## **A. Executive summary** 

### **Verdict: NOT production-ready as an accuracy-claiming financial calculator** 

The site is well-structured and the main calculator is **correct at its default case** (RAL €30,000, Lombardia, 13 mensilità → €1,814.48/month, €23,588/year). That default correctness does **not** generalise. Testing found: 

1. **Intermittent server failures (P0).** During the audit many first page loads returned plain “Internal Server Error”, one Cloudflare “Error 1102 Worker exceeded resource limits”, and several connection resets. Reload usually recovered. A calculator that randomly fails to load cannot be signed off, and this also contaminates testing (one stale result had to be discarded and retested — see §E.9). 

2. **A systematic calculation error affecting most middle/high incomes (P1).** The employment-income deduction ( _detrazione lavoro dipendente_ ) is implemented as tapering to zero at **€55,000** instead of the legal **€50,000** . Net pay is overstated from about RAL €31,000 to €60,000, by up to **€353/year** at RAL €55,000. The same wrong formula is in the reverse calculator and the RAL examples table, and the site text repeats the wrong €55,000 limit. 

3. **TFR calculator overstates and double-taxes (P1).** It omits the − 0.50% contribution from the annual quota and taxes revaluation twice. In the default scenario (RAL €30,000, 5 years) it shows €8,846 vs an independently corrected ≈ €8,507 — about **€339 too high** under stated assumptions. 

4. **Cash-flow tool is internally inconsistent (P1).** At the same defaults it totals €23,304/year vs the main calculator’s €23,588, and its annual total changes with mensilità (€23,588 / €23,304 / €23,060) while its own text says it must not. 

5. **Fringe benefits and comparison bonuses are added fully tax-free at any amount (P1).** €5,000 fringe adds €5,000 net. Legally, above €1,000 (€2,000 with dependent children; under-31 extension in the 2027 law to verify in Gazzetta) the **entire** amount becomes taxable/contributory. Correct delta at RAL €30,000 for €5,000 fringe is ≈ +€2,648, not +€5,000. 

6. **Italian-format input parsing is dangerous (P1).** Typing `30000,50` (correct Italian decimal format) produces RAL **3,000,050** and net €116,758.45/month. Pasting `€30.000` produces RAL 30. Negative signs are silently stripped ( `-5000` → 5000). No error message is shown in any case. 

7. **Outdated law in content (P1/P2).** Electronic meal vouchers are exempt to **€10/day from 2026** , site says €8 everywhere. Productivity bonuses ( _premi di risultato_ ) are taxed at **1% up to €5,000 in 2026–2027** (conditions apply), site says 10%. Glossary/payslip pages claim 2027 employee INPS of 7.19%/6.19% ( _decontribuzione_ ) — that regime was replaced from 2025 by the current _cuneo fiscale_ structure and contradicts the site’s own 9.19% calculator. 

8. **Legal-status labelling is one day out of date (P2, time-sensitive).** The site calls the 33%-to-€55,000 IRPEF extension a “proposta… in attesa di approvazione definitiva”. The Senate finally approved the 2027 

Budget Law on **29 December 2026** ; at audit time it awaited promulgation/Gazzetta Ufficiale publication, with entry into force reported as 1 January 2027. The calculator already defaults to the €55,000 scenario. 

9. **Trust/privacy contradictions (P1/P2).** Cookie policy declares Google Analytics cookies and a consent/preference system; no banner appeared, the “Gestisci preferenze cookie” button does nothing, and Chi siamo/privacy claim no Analytics/AdSense. Contact email shown site-wide is 

   - `quantoprendonetti@gmail.com` , not the working `hi@quantoprendonetto.it` . `www.quantoprendonetto.it` 

   - has **no DNS record** (NXDOMAIN). 

10. **SEO duplication (P2).** The same 8-question English-headed FAQ block, the same description text, and a future `Updated: 2027-01-01` date appear on every page tested, including Privacy/Cookie/Terms/Contacts. A `site:` search returned no results in the search index available to this audit (Google index count itself is UNVERIFIED — check Search Console). 

### **What works well** 

- Default main-calculator arithmetic reconciles exactly; family deductions (spouse €690, child 21–29 €677.57 at RAL €30,000, other-family €494.60) match the legal formulas; comunale % is applied correctly; mensilità is a pure division of annual net. 

- The conditional _trattamento integrativo_ for income €15,000–€28,000 is actually implemented (5 children case: +€694 — correct), even though the FAQ text denies/omits it. 

- Instant recalculation, no calculate button, clear breakdown at mid/high incomes, proper 404 status, good estimate disclaimers on Terms/Methodology, contact page warns against sending sensitive documents. 

### **Main calculation risks** 

Wrong deduction taper (€55k vs €50k) · flat “effective” regional rates instead of official brackets/exemptions (Lombardia at RAL €30,000 overstates regional tax by ≈ €55/year) · no +1% INPS above the first pensionable band despite claiming it · part-year _cuneo_ extra deduction not pro-rated · fringe/bonus cliff ignored · TFR quota/tax errors · three different tredicesima figures (€1,578 / €1,530 / ≈ €1,680). 

## **B. Website inventory** 

Sitemap ( `/sitemap.xml` , fetched 29 Dec 2026) lists **23 URLs** , all `lastmod` 2026-12-28. No nav/footer link returned 404. Three pages are reachable but absent from the footer (orphan-risk): `/come-funziona` , `/come-sicalcola` , `/metodologia-e-fonti` (FAQ is in header). 

**Header (all pages):** logo → `/` , Calcolatore, Confronta Offerte, Guida 2027, FAQ, Contatti, CTA “Calcola ora” → `/calcolatore` . 

**Footer:** Strumenti (6 calculators) · Approfondimenti 

(guide/deductions/regional/examples/CCNL/payslip/glossary) · Info (Chi siamo, Contatti, Privacy, Cookie, Termini). 

### **Calculators/tools (6)** 

|**Tool**|**URL**|**Inputs observed**|**Notes**|
|---|---|---|---|
|Main net<br>salary|`/`and<br>`/calcolatore`<br>(identical<br>component/defaults)|RAL, Regione (21 entries),<br>Addizionale comunale %,<br>Mensilità 12/13/14/15, Tipo<br>contratto, Giorni lavorati,<br>Apprendistato, Coniuge, Figli<br>21–30, Quota figli 100/50%,<br>Altri familiari, Bonus 100 €<br>Includi/Escludi, Welfare/fringe|Instant update; Condividi;<br>Esporta PDF; no reset|
|Reverse|`/calcolatore-inverso`|Netto mensile desiderato,<br>Mensilità 12/13/14 (no 15),<br>Regione, Apprendistato|No annual mode,<br>comunale, family, fringe,<br>contract|
|Offer<br>comparison|`/confronta-offerte`|Per offer: RAL, Mensilità<br>12/13/14, Buoni pasto €/mese,<br>Welfare annuo, Bonus annuo,<br>Giorni smart working; add-<br>offer button|No region/family/contract;<br>Lombardia hard-coded per<br>page text|
|TFR|`/tfr-netto`|RAL, Anni, Mesi aggiuntivi,<br>Anticipi|No revaluation-rate, salary-<br>history, or tax-year input|
|Thirteenth<br>salary|`/tredicesima-netta`|RAL, Apprendistato only|**No months-worked input**|
||||**No income/expense**|
|Cash flow|`/flusso-di-cassa`|RAL, Mensilità 12/13/14,<br>Regione (only 9 regions)|**inputs**— it is a monthly-<br>distribution view, not a<br>budget tool|



### **Informational pages (11)** 

`/guida-2027` , `/domande-frequenti` (~41 Q&A observed; homepage claims “60+”), `/metodologia-e-fonti` , `/come-funziona` , `/come-si-calcola` , `/detrazioni-lavoro-dipendente` , `/esempi-ral` , `/addizionaliregionali` , `/glossario` , `/come-leggere-busta-paga` , `/ccnl` (6 contracts). 

### **Trust/legal pages (5) + homepage** 

`/chi-siamo` , `/contatti` (form: Nome/Email/Messaggio, submit disabled until valid — not submitted), `/privacy` , `/cookie-policy` , `/termini-di-utilizzo` , `/` . 

### **Region list defect** 

Calculator dropdown has 21 entries but **no Trento** ; it lists both “Bolzano (provincia autonoma)” and “Trentino Alto Adige” (duplicate territory). `/addizionali-regionali` table lists 22 rows including Trento. Chi siamo says “21 Regioni” — Italy has 20 regions; correct wording is 20 regions / 21 territorial rates (Trento + Bolzano). 

## **C. Calculator testing matrices** 

Status key: **PASS** = matches independent expectation · **FAIL** = confirmed defect · **NEEDS VERIFICATION** = evidence incomplete · **NOT TESTED** = control/route unavailable. 

### **C.1 Main calculator — RAL sweep (defaults: Lombardia, 13 mensilità, indeterminato, no family/fringe/comunale)** 

Independent model: INPS 9.19%, IRPEF 23/33/43% with 2027 €55,000 cap, legal deduction taper to €50,000, cuneo somma/ulteriore detrazione, Lombardia flat 1.59% (site assumption, to isolate formula errors from regional approximation). 

|**Test**|**Input RAL**|**Expected**<br>**annual net**|**Actual annual net**|**Status**|
|---|---|---|---|---|
|Zero|€0|€0|€0 (but detrazioni line<br>shows−€1,955)|PASS net / FAIL presentation|
|Low|€10,000|€10,484.28|€10,484|PASS (breakdown omits €481<br>somma line)|
|Low|€15,000|€14,148.91|€14,149|PASS (breakdown omits €723<br>somma line)|
|Low-mid|€20,000|€17,378.30|€17,378|PASS (breakdown omits €872<br>somma line)|
|Mid|€28,000|€22,384.90|€22,385|PASS|
|Default|€30,000|€23,588.24|€23,588<br>(€1,814.48/mo)|PASS|
|Mid|€32,000|€24,690.66|€24,708|**FAIL +€17**|
|Mid|€35,000|€26,236.11|€26,297|**FAIL +€61**|
|High-<br>mid|€45,000|€30,322.60|€30,529|**FAIL +€206**|
|High-<br>mid|€50,000|€32,898.34|€33,178|**FAIL +€280**|
|High|€55,000|€35,474.08|€35,827|**FAIL +€353**|
|High|€60,000|€38,439.29|€38,476|**FAIL +€37**|
|High|€80,000|€48,554.26|€48,554|PASS vs flat-INPS model;**FAIL**<br>vs claimed +1% INPS (≈€132<br>too high)|
|Very<br>high|€100,000|€58,617.82 flat<br>model|€58,618|PASS flat / FAIL +1% &<br>massimale assumptions<br>unstated|



|**Test**|**Input RAL**|**Expected**<br>**annual net**|**Actual annual net**|**Status**|
|---|---|---|---|---|
|Very<br>high|€150,000|€83,776.73 flat<br>model|€83,777|PASS flat / FAIL high-income<br>rules (see §E.6)|
|Extreme|€1,000,000|Clamp or<br>warning<br>expected|€511,478/yr, no<br>clamp/warning|**FAIL**|



Breakdown arithmetic sums to annual net (±€1 rounding) at RAL ≥ €28,000. At RAL ≤ €20,000 it does **not** sum because the _somma aggiuntiva_ (cuneo quota esente) is added to net with no line item: gaps €323 (RAL €5,000), €481 (€10,000), €723 (€15,000), €872 (€20,000). 

### **C.2 Main calculator — parameter variations at RAL €30,000** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Mensilità<br>12/13/14/15|€1,965.69 /<br>€1,814.48 /<br>€1,684.87 /<br>€1,572.55,<br>annual<br>unchanged|Exactly that|PASS|
|Determinato,<br>365 giorni|Same as<br>indeterminato|€1,814.48|PASS|
|Determinato,<br>180 giorni|Detrazioni<br>≈€1,501<br>(deduction +<br>cuneo pro-<br>rated), net<br>≈€22,045|Detrazioni €2,008, net €22,552|**FAIL +€507**(cuneo<br>€1,000 not pro-<br>rated)|
|Giorni 0|Validation/clamp<br>with message|Clamped to 1, detrazioni €1,006, no<br>message|FAIL UX; same<br>cuneo bug|
|Giorni 400|Clamp 365|Clamped 365|PASS|
|Apprendistato<br>Sì|INPS 5.84%<br>€1,752, net<br>≈€24,230|INPS €1,752, net €24,234|PASS except €4<br>from deduction-<br>taper bug|
|Coniuge a<br>carico|+€690<br>deduction, net<br>€24,278.24|Net €24,278|PASS|
|Figli 1 @100%<br>/ @50%|+€677.57 / +<br>€338.79<br>deduction|Net €24,266 / €23,927|PASS|



|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Figli 2 @100%<br>/ @50%|+€1,429.44 / +<br>€714.72 (limit<br>€110,000)|Net €25,018 / €24,303|PASS|
|Figli 5 @100%|IRPEF €0 +<br>trattamento<br>integrativo €694<br>(conditional<br>rule), net<br>≈€27,503|Net €27,503, trattamento +€694|PASS (FAQ text<br>wrong, calc right)|
|Altri familiari<br>1 / 3|+€494.60 / +<br>€1,483.79**only**<br>**if cohabiting**<br>**ascendants**|Net €24,083 / €25,072|PASS maths / FAIL<br>label (generic “altri<br>familiari”)|
|Bonus Escludi<br>@30k / @15k|No change /−<br>€1,200|No change /−€1,200 exactly|PASS|
|Fringe €500 /<br>€1,000|+€500 / +€1,000<br>tax-free|+€500 / +€1,000|PASS|
|Fringe €1,001<br>/ €2,000 /<br>€5,000|Cliff: whole<br>amount taxable<br>→ ≈+€588 / +<br>€1,102 / +€2,648|+€1,001 / +€2,000 / +€5,000|**FAIL**|
|Comunale<br>0.8%|−€217.94/yr|−€218/yr, net €23,370|PASS|
|Comunale<br>1.5%|Clamp 0.8% with<br>message|Clamped silently|PASS maths / FAIL<br>UX|
|Comunale<br>−0.5%|Reject|Minus stripped→+0.50%,−€136/yr|**FAIL**|
|Every region|Flat rate ×<br>imponibile|Matches<br>`/addizionali-regionali`table<br>(e.g. Molise €716, Veneto €335)|PASS vs own table<br>/ FAIL vs official<br>brackets|
|Instant<br>update|All outputs<br>refresh|Yes|PASS|
|Reset|Restore defaults|No reset button exists|FAIL (missing)|
|Share|Encode full state|URL encodes**RAL only**;<br>region/family/fringe/comunale lost|**FAIL**|
|Esporta PDF|Faithful export|Print view rounds monthly (€1,814 vs<br>€1,814.48), omits<br>comunale/family/fringe/trattamento/welfare<br>lines|**FAIL**|



|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
||||FAIL UX (also|
|Refresh /<br>back-forward|Persist or<br>restore state|Inputs reset to defaults; no history entries|contradicts<br>`calculator_prefs`<br>cookie claim)|



### **C.3 Main calculator — input parsing / edge cases** 

|**Input**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Empty|€0 or validation|€0.00|PASS|
|`-5000`|Reject|Treated as 5000→€368.51/mo|**FAIL**|
|`30000.50`|€30,000.50|Accepted, €1,814.50/mo|PASS|
|`30,000`|€30,000 (or reject)|€30,000|PASS|
|`30000,50`(Italian decimal)|€30,000.50|**RAL 3,000,050→ €116,758.45/mo**|**FAIL P1**|
|`€30.000`(pasted)|€30,000|RAL 30→€2.21/mo|**FAIL**|
|`abc`|Reject with message|€0, no message|FAIL UX|
|RAL €1,000,000|Clamp/warn|No clamp, flat 9.19% INPS|**FAIL**|



No visible error message in any case ( `aria-invalid` is set on some fields with no associated text). 

### **C.4 Reverse calculator** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Net €2000×13|RAL≈€34,542||**FAIL**(produces|
|,,<br>Lombardia|(correct deduction<br>law)|RAL €34,443|€1,996.09/mo under<br>correct law;−€51/yr)|
|Round-trip via<br>“Verifica nel<br>calcolatore completo”|€2,000.00/mo|€2,000.14/mo, annual<br>€26,002|FAIL (small, but “exact”<br>claim broken)|
||||NEEDS VERIFICATION|
|Net €1,000 / €1,500 /<br>€3,000 / €5,000|RAL consistent<br>with correct law|€13,432 / €23,312 / €61,008 /<br>€112,682|per-case; same taper<br>bug applies in €28k–<br>€55k imponibile range|
|Annual disla|Exact multiple|€19499 / €38998 / €64999|FAIL rounding|
|py|(e.g. €19,500)|,  ,  ,|presentation|
|Breakdown|Lines sum to net|Regional surcharge line<br>omitted; lines don’t sum (gap<br>≈€497 at €2,000 case)|**FAIL**|



|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Detrazioni line|Show as reduction<br>of IRPEF|Shown as “+€2,743” add-on<br>although IRPEF netta is<br>already after detrazioni<br>(double-count impression)|FAIL presentation|
|Marginal rate label|Marginal tax<br>≈50.8%, keep<br>≈49.2% at RAL<br>€34,443|“Aliquota marginale effettiva<br>49%”, keep ~€510/€1,000|**FAIL**(keep-rate<br>mislabelled as tax rate)|
|Decimal target<br>€1,814.48|Enterable|Impossible: per-keystroke<br>clamp 500–20,000 mangles<br>typing; clear→500,<br>appends→20,000|**FAIL P1 UX**|
|Mensilità|12/13/14/15 like<br>main|12/13/14 only|FAIL inconsistency|
|Empty/zero/huge|Validation|Clamped 500 / 20,000 silently|FAIL UX|



### **C.5 Offer comparison** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Identical €30,000 vs<br>€30,000|Tie|“Offerta A è la più conveniente”,<br>differenza €0|**FAIL**|
|€30,000 vs €35,000|B wins by<br>€2,709/yr|B highlighted, +€2,709 correct, but<br>“Più conveniente” badge remains<br>on A in DOM (both appear<br>badged)|FAIL badge logic|
|Same RAL, 12 vs 14<br>mensilità|Annual tie|A declared winner (monthly<br>higher)|**FAIL**(compares<br>monthly, not<br>annual value)|
|Welfare +€1,000 (B)|+€1,000 if<br>within exempt<br>threshold|+€1,000, badge still on A|PASS maths / FAIL<br>badge|
||Taxed|**+€1,000 untaxed**, monthly||
|Bonus +€1,000 (B)|(ordinary or<br>1% premio<br>rules)|unchanged; contradicts page’s<br>own 10% text (itself outdated vs<br>1%)|**FAIL**|
|Empty B|€0, differenza<br>€23,588|That|PASS|
|Negative B<br>`-5000`|Reject|Treated as 5000; differenza off by<br>€1|FAIL|



|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Add Offerta C|Preserve A/B<br>state|**Resets B’s RAL to 0**(state loss)|**FAIL P1**|
|Delete offer|Labelled<br>button|Unlabelled icon buttons|FAIL accessibility|
|Region/contract/family<br>difference|Inputs exist|No such inputs; Lombardia hard-<br>coded|FAIL scope|
|Smart-working value|Shown<br>separately<br>from cash|≈€100/month/day mixed into<br>“valore totale” and winner decision|FAIL presentation<br>(subjective<br>estimate = cash)|
|Monthly display|Cents like main<br>calculator|Rounded whole € (€1,814)|FAIL consistency|



Editing friction was also observed: replace-typing in comparison RAL fields mangled values (35000 → 39000 → 48000) and a welfare fill changed B’s RAL — values can change without the user editing that field. **FAIL.** 

### **C.6 TFR calculator** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|RAL €30,000, 5<br>anni|Quota €2,072.22/yr<br>(RAL/13.5−0.50%), net<br>≈€8,507*|Quota €2,222/yr, net<br>€8,846|**FAIL +€339**|
|1 anno|Quota €2,072, separate<br>tax on accrual only|Lordo €2,222, aliquota<br>23.9%, imposta €531, net<br>€1,692|FAIL quota + rate basis|
|10 / 20 anni|Corrected model|Net €18,632 / €41,645;<br>aliquota 24.7% / 25.9%|FAIL (same defects scale<br>up)|
|0 anni|€0|€0, aliquota 23% shown|PASS|
|Anticipi €5,000<br>@5 anni|Reduce fund, tax per<br>advance rules|Net €5,107, aliquota drops<br>to 23.2%|NEEDS VERIFICATION<br>(advance taxation<br>simplified)|
|Negative RAL|Reject|Minus stripped|FAIL|
|Revaluation<br>input|User rate / ISTAT scenario|No input; fixed hidden<br>assumption (≈3%)|FAIL transparency|



* Corrected simulation assumptions: constant RAL, 3% revaluation on prior fund excluding current-year quota, 17% tax reducing fund, separate tax on accruals only at reference-income average rate (23.0%), before DM 20/03/2008 detrazione (max €70). Site instead: quota without − 0.50%, separate tax ≈ 24% on fund **including** revaluation, **plus** another 17% on revaluation — revaluation taxed twice. 

### **C.7 Thirteenth-salary calculator** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|RAL €30,000<br>default|Gross €2,307.69, INPS<br>€212.08, IRPEF €481.99,<br>Lombardia flat €33.32,<br>net≈€1,580.30|Gross €2,308, INPS €212,<br>IRPEF €482, addizionale<br>€36, net €1,578 (68.4%)|PASS approx / FAIL<br>regional line (≈1.7% ≠<br>Lombardia 1.59%, no<br>region input)|
|Intro text<br>example|Match calculator|Intro≈€1,680 tredicesima,<br>≈€1,823 ordinary month;<br>calculator €1,578,<br>homepage €1,814.48|**FAIL contradiction**|
|“75–80% of<br>gross” claim|Match result|Result 68.4%|FAIL contradiction|
|Months worked<br>0/1/6/12/13|Pro-rated accrual input|**Control does not exist**|NOT TESTED / FAIL scope|
|RAL €26,000;<br>apprendistato|Consistent|Net €1,368; apprendistato<br>€1,418|PASS direction|
|Empty RAL|€0 with clean state|€0 and**“NaN%”**displayed|**FAIL**|



Real tredicesima taxation depends on annual marginal position/conguaglio, detrazioni distribution, addizionali timing and CCNL accrual — the single-rate model must be labelled as a rough estimate with its assumptions. 

### **C.8 Cash-flow tool** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Default RAL €30,000, 13<br>mensilità|Annual total =<br>main calculator<br>€23,588|€1,814×12 + €1,530 =**€23,304**<br>(−€284)|**FAIL**|
|Tredicesima line|Match tredicesima<br>page €1,578|€1,530|FAIL<br>contradiction|
|Mensilità 12 / 13 / 14|Annual total<br>unchanged (page<br>text)|€23,588 / €23,304 / €23,060|**FAIL**|
|Income/expense/budget<br>inputs|Exist for a “flusso<br>di cassa” tool|None; only<br>RAL/mensilità/regione (9<br>regions only)|FAIL<br>scope/naming|
|Save/reset/persistence|If claimed, work|None; refresh resets|FAIL vs cookie-<br>policy claim|



Root cause: it takes annual-net/13 as the ordinary month for 12 months, then adds a separately-taxed lower tredicesima, so the year no longer sums to annual net. 

### **C.9 Other tools/pages functional checks** 

|**Test**|**Expected**|**Actual**|**Status**|
|---|---|---|---|
|Nav/footer links|All resolve|All resolve; no 404|PASS|
|Nonexistent URL|404 status +<br>helpful page|HTTP 404 confirmed|PASS status (page<br>design NOT<br>TESTED)|
|`www.`subdomain|Redirect to apex|**NXDOMAIN — no DNS record**|**FAIL**|
|Contact form|Fields +<br>validation, no<br>submit in audit|Nome/Email/Messaggio, submit<br>disabled until valid;<br>provider/destination UNVERIFIED|PASS fields / NEEDS<br>VERIFICATION<br>backend|
|Cookie<br>banner/preferences|Banner + working<br>preferences if GA<br>declared|No banner all session; preferences<br>button does nothing|**FAIL**|
|First-load reliability|Pages load|Repeated 500 / Cloudflare 1102 /<br>connection resets|**FAIL P0**|



## **D. Bug report** 

Severity: **P0** critical (site unusable / trust-destroying) · **P1** high (wrong money figures or broken core flow) · **P2** medium (misleading content/UX) · **P3** low (polish). 

### **BUG-01 · P0 · Intermittent 500 / Cloudflare 1102 on first load** 

- **URL:** site-wide (observed `/` , `/?ral=…` , `/guida-2027` , `/come-funziona` , `/contatti` ×3, `/confrontaofferte` , `/calcolatore-inverso?netto=…` ) 

- **Steps:** Load pages fresh during 29 Dec 2026 session. 

- **Expected:** Page loads. **Actual:** Plain “Internal Server Error”, once Cloudflare “Error 1102 Worker exceeded resource limits”, several `ERR_QUIC_PROTOCOL_ERROR` / connection resets. Reload usually recovered. 

- **Evidence:** Browser session log; one stale calculator state during the failure window produced a nonreproducible RAL €50,000 row, discarded after two fresh retests (§E.9). 

- **Fix:** Check Worker CPU/memory limits, SSR cost per route, and error logging/alerting; add health checks; ensure calculator routes are statically rendered/cacheable where possible; monitor 5xx rate in Cloudflare. 

### **BUG-02 · P1 · Employment deduction tapers to €55,000 instead of €50,000** 

**URL:** `/` , `/calcolatore` , `/calcolatore-inverso` , `/esempi-ral` , duplicated FAQ, `/come-si-calcola` text 

- **Steps:** RAL €55,000 defaults → detrazioni − €358, annual €35,827. 

- **Expected:** Deduction €0 above €50,000 imponibile (art. 13 TUIR); annual €35,474.08 under site assumptions. 

- **Actual:** Formula behaves as `1910 × (55000 − reddito) / 27000` . Overstatement: +€17 @32k, +€61 @35k, +€206 @45k, +€280 @50k, **+€353 @55k** , +€37 @60k RAL. 

- **Fix:** Use `1910 × (50000 − reddito) / 22000` for €28,000–€50,000, €0 above; keep +€65 for €25,000– €35,000; update all text that says “azzerarsi a €55.000”; add regression tests at imponibile 28k/35k/50k/55k. 

### **BUG-03 · P1 · Italian decimal input** **`30000,50` becomes RAL 3,000,050** 

- **URL:** main calculator (pattern likely shared) 

- **Steps:** Type `30000,50` . **Expected:** €30,000.50. **Actual:** Net €116,758.45/month, no warning. Paste `€30.000` → RAL 30. `-5000` → 5000. 

- **Fix:** Locale-aware parser: accept `30.000,50` , `30000,50` , `30000.50` , strip `€` /spaces; reject negatives with visible message; clamp/warn above a sane RAL; show parsed value formatted back to the user. 

### **BUG-04 · P1 · Fringe/welfare added tax-free without threshold cliff** 

- **URL:** `/` , `/calcolatore` , `/confronta-offerte` (welfare/bonus) 

- **Steps:** Fringe €5,000 at RAL €30,000 → annual +€5,000. 

- **Expected:** Above €1,000 (no dependent children) entire amount is employment income: delta ≈ +€2,648. €1,001 fringe delta ≈ +€588, not +€1,001. 

- **Fix:** Implement cliff with children/under-31 threshold logic, add fringe to INPS+IRPEF base above threshold, warn user near threshold. Separate true _welfare aziendale_ (art. 51 c.2 TUIR, different rules) from fringe (c.3) — current single field conflates them. 

### **BUG-05 · P1 · TFR quota and double taxation of revaluation** 

- **URL:** `/tfr-netto` 

- **Steps:** RAL €30,000, 5 anni → quota €2,222/yr, imposta €2,835 + imposta rivalutazione €117, net €8,846. 

- **Expected:** Quota €2,072.22/yr (÷13.5 − 0.50%); separate tax on accruals only; revaluation taxed once at 17%; net ≈ €8,507 under 3% revaluation assumption. 

- **Fix:** Correct quota, exclude revaluation from separate-tax base, compute reference income from accrual base, apply DM 2008 detrazione, expose revaluation-rate assumption/input, label Agenzia riliquidazione. 

### **BUG-06 · P1 · Cash-flow annual total inconsistent and mensilità-dependent** 

**URL:** `/flusso-di-cassa` 

- **Steps:** Defaults → total €23,304; switch 12/14 mensilità → €23,588/€23,060. 

- **Expected:** Same annual net as main calculator; distribution only changes timing. 

- **Fix:** Derive monthly distribution from one annual model (ordinary months + tredicesima/quattordicesima + addizionali instalments + conguaglio) that sums to annual net; or rename/re-scope the tool. Add expense inputs or stop calling it cash flow. 

### **BUG-07 · P1 · Reverse calculator input cannot accept decimals; breakdown incomplete** 

**URL:** `/calcolatore-inverso` 

- **Steps:** Try to enter 1814.48. **Actual:** Per-keystroke clamp mangles entry (clear → 500, typing appends → 20000). Breakdown omits regional surcharge; marginal-rate label inverted; annual shown €19,499 not €19,500. 

- **Fix:** Validate on blur/submit, not keystroke; allow cents; add regional/trattamento lines; label keep-rate vs tax-rate correctly; use correct deduction law (BUG-02). 

### **BUG-08 · P1 · Comparison winner/badge/state defects** 

- **URL:** `/confronta-offerte` 

- **Actual:** Tie → A “wins”; B wins → badge stays on A; 12 vs 14 mensilità same RAL → A wins on monthly; adding offer C resets B RAL to 0; bonus added untaxed; smart-working estimate mixed into cash total. 

- **Fix:** Compare annual total value; explicit tie state; single winner badge bound to computed winner; preserve state on add/remove; tax bonus correctly; show smart-working saving as separate non-cash line. 

### **BUG-09 · P1 · Cookie/privacy contradiction; dead preferences button** 

- **URL:** `/cookie-policy` , `/privacy` , `/chi-siamo` 

- **Actual:** Policy declares `__cf_bm` , `_cfuvid` , `_ga` , `_ga_*` (2 years), `calculator_prefs` (1 year) and a preference system. No banner appeared; “Gestisci preferenze cookie” does nothing; Chi siamo/privacy say no Analytics/AdSense; calculator inputs do not persist despite `calculator_prefs` . 

- **Expected:** Policy matches actual cookies/storage and consent behaviour exactly. 

- **Fix:** Audit actual cookies/storage in devtools; either remove GA claims or implement prior-consent banner + working preferences + policy updates **before** GA activation; list name/provider/duration/purpose for every cookie. (Actual live cookie set: NEEDS VERIFICATION — browser tools could not list storage.) 

### **BUG-10 · P1 ·** **`www` subdomain does not exist** 

- **URL:** https://www.quantoprendonetto.it/ → DNS NXDOMAIN. 

- **Fix:** Add `www` DNS record + redirect to apex (or vice-versa consistently), include in canonical/redirect tests. 

### **BUG-11 · P2 · Regional surcharge flat-rate approximation presented as precise** 

- **URL:** main calculator, `/addizionali-regionali` 

- **Evidence:** Lombardia flat 1.59% at imponibile €27,243 → €433.16; official bracketed Lombardia (1.23/1.58/1.72/1.73%) → €377.94. Site overstates by €55.22/yr there; error sign/size varies by 

- region/income. Special rules ignored (e.g. Valle d’Aosta exemption to €15,000 then 1.23% on full amount; Friuli 0.70%/1.23% structure; Umbria majorations/reliefs). Page text range “1.23–3.33%” vs table max 2.63% vs FAQ “0.9–3.33%”. 

- **Fix:** Implement official per-region brackets/exemptions from Dipartimento delle Finanze with year label; until then label result “stima con aliquota media regionale” everywhere, remove “Preciso” claim. 

### **BUG-12 · P2 · +1% INPS above first band claimed but not applied; high-income rules missing** 

- **Evidence:** RAL €80,000/€100,000/€1,000,000 all flat 9.19%. Methodology/FAQ claim +1% above threshold included. 2026 prima fascia €56,224 (INPS Circ. 6/2026 summaries); 2027 value UNVERIFIED. Massimale (€122,295 in 2026, only post-1995 insured/optants) and >€200,000 IRPEF-benefit sterilisation (L.199/2025) not modelled or disclosed. 

- **Fix:** Apply +1% with dated threshold, state massimale assumption, disclose high-income limitations or model them. 

### **BUG-13 · P2 · Part-year cuneo extra deduction not pro-rated** 

- **Evidence:** 180 giorni detrazioni €2,008 = pro-rated deduction €1,008 + full €1,000 cuneo. Expected ≈ €1,501. Overstates part-year net by ≈ €507. RAL semantics also unclear (actual received vs full-year rate). 

- **Fix:** Pro-rate _ulteriore detrazione_ and _somma aggiuntiva_ by work period; label RAL input unambiguously; apply detrazione floors (€690/€1,380 pro-rated) correctly. 

### **BUG-14 · P2 · Breakdown omits somma aggiuntiva line at low incomes** 

- **Evidence:** Gaps €323–€872 between displayed lines and annual net at RAL €5,000–€20,000. Detrazioni − €1,955 shown at RAL €0. Netto/RAL 104.8% at RAL €10,000 unexplained. 

- **Fix:** Add “Somma aggiuntiva cuneo fiscale” line; zero-state clean-up; explain >100% net/RAL (benefits exceed deductions). 

### **BUG-15 · P2 · Share link loses state; PDF export incomplete** 

- **Evidence:** Share encodes RAL only. PDF rounds monthly and omits 

- comunale/family/fringe/trattamento/welfare. 

- **Fix:** Encode all inputs in URL (with version param); PDF mirrors on-screen breakdown to cents with assumptions/date. 

### **BUG-16 · P2 · Content contradictions across pages** 

Homepage example: detrazioni €2,600, net €23,700/€1,823 vs calculator €3,044, €23,588/€1,814.48. Esempi intro €1,823 vs table €1,814. 

- `/detrazioni-lavoro-dipendente` examples: RAL 25k total €3,065 (law ≈ €3,395), 35k €1,771 (law ≈ €2,647; 

- calculator €2,707), 50k €0 (law €399; calculator €679 with bug). 

- FAQ/metodologia/esempi/addizionali say comunale “not modelled yet” — it is, in main calculator. FAQ says reverse calculator “non ancora” — it exists. 

- Tredicesima: €1,578 calculator vs €1,530 flusso vs ≈ €1,680 intro. 

- Email `quantoprendonetti@gmail.com` site-wide instead of `hi@quantoprendonetto.it` (created/active 29 Dec 2026). Note: Gmail address is the forwarding destination; publishing it defeats the domain-email purpose. “21 Regioni”; Trento missing from dropdown; Trentino/Bolzano duplication. 

- **Fix:** Single source of truth for numbers (generate examples from calculator engine), content sweep, replace email. 

### **BUG-17 · P2 · Outdated law in guides/glossary** 

Meal vouchers €8 electronic (correct: **€10 from 2026** , paper €4). Premi di risultato 10% (correct: **1% to €5,000 in 2026–2027** , conditions). Decontribuzione 7.19/6.19% for 2027 (obsolete). Cuneo “fino a €32.000” omitting €32k–€40k taper; glossary “fino a €35.000”. Quattordicesima “same taxation as ordinary month” contradicts tredicesima explanation. TFR glossary omits − 0.50%. “Altri familiari” generic label (only cohabiting ascendants since 2025). “Figli 21–30” imprecise ( ≥ 21 and <30; disabled 30+ exception). 

**Fix:** Legal-content review with dated sources; see §E.1. 

### **BUG-18 · P2 · Duplicated FAQ/meta/future date on every page** 

- Same 8 FAQs under English “Frequently Asked Questions” on all pages incl. legal pages; identical description text; `Updated: 2027-01-01` (future at audit date). FAQ content itself contains BUG-02/11/17 errors, so duplication multiplies wrong answers. 

- **Fix:** Page-specific FAQs only; unique meta descriptions; real `dateModified` ; Italian heading. 

### **BUG-19 · P3 · Formatting and labelling polish** 

- Mixed formats: `1814,48 €` (no thousand separator), `23.588 €` , `78.6%` (dot), `68.4%` , regional table `1.23%` , prose `€30.000` . Donut “82% resta a te” vs Netto/RAL 95.3% at fringe €5,000. “Bonus 100 €” label (it 

- is trattamento integrativo, up to €1,200/yr conditional). Title template inconsistency ( `| quantoprendonetto | Quanto Prendo Netto` double branding on several pages). Homepage “Preciso / Regole fiscali 2027” overclaim. 

**Fix:** One Italian locale formatter ( `it-IT` , EUR) everywhere; consistent titles; honest accuracy wording. 

### **BUG-20 · P3 · Accessibility gaps** 

- Button groups (mensilità/contratto/apprendistato/coniuge/bonus) lack radiogroup semantics/pressed state; duplicate “Sì/No” ambiguous to screen readers; delete-offer icons unlabelled; `aria-invalid` without error text; hidden SEO table before header in DOM (screen-reader order); some h3-before-h4; light-grey small text on navy and red CTA on navy look low-contrast (ratios NOT MEASURED); header nav cramped/overlapping at 919px with no hamburger. 

Positives: visible focus, labelled spinbuttons/combobox, hero alt text, mostly ordered headings. 

- **Fix:** Native radio inputs or proper ARIA, labels, error text with `aria-describedby` , contrast check to WCAG AA, responsive nav. 

## **E. Calculation accuracy report** 

### **E.1 Legal status as of 29 December 2026** 

|**Rule**|**Status**|**Site treatment**|**Verdict**|
|---|---|---|---|
|IRPEF 23%≤€28k, 33%<br>€28–50k, 43% >€50k|In force 2026 (L.199/2025)|Shown as<br>“vigente” in<br>places|Correct|
|IRPEF 33% extended to<br>€55k for 2027 only|**Finally approved Senate 29**<br>**Dec 2026; awaiting**<br>**promulgation/Gazzetta at**<br>**audit time; in force 1 Jan**<br>**2027 reported**|Default scenario,<br>labelled<br>“proposta in<br>attesa”|Maths matches<br>approved text; label<br>outdated by one day<br>— update with<br>Gazzetta number<br>when published|
|Employment deduction||||
|taper to €50k, +€65 €25–<br>35k|In force (art.13 TUIR)|Tapers to €55k|**Wrong (BUG-02)**|
|Cuneo somma||||
|aggiuntiva≤€20k<br>(7.1/5.3/4.8%, caps<br>€603.50/€795/€960);<br>ulteriore detrazione<br>€1,000 €20–32k, taper to<br>€40k|In force from 2025 (INPS<br>guidance)|Implemented;<br>text often omits<br>taper; part-year<br>not pro-rated|Maths mostly right,<br>text/part-year wrong|



|**Rule**|**Status**|**Site treatment**|**Verdict**|
|---|---|---|---|
|Trattamento integrativo<br>≤€15k (€1,200 if gross<br>tax > deduction−€75);<br>€15–28k conditional<br>difference|In force (DL 3/2020)|Implemented<br>incl. conditional<br>case; FAQ omits<br>conditional|Calc right, text wrong|
|Family deductions:<br>spouse, children≥21<30<br>€950 formula,<br>ascendants only €750<br>formula|In force (art.12 TUIR as<br>amended L.207/2024)|Formulas right;<br>labels imprecise|Mostly right|
|Fringe €1,000 / €2,000<br>with dependent children<br>2025–2027; cliff above|In force (L.207/2024 c.390–<br>391); under-31 €2,000<br>extension in 2027 law —<br>**verify Gazzetta text**|Text right,<br>calculator ignores<br>cliff|Calc wrong|
|Meal vouchers<br>electronic €10/day,<br>paper €4|In force from 1 Jan 2026<br>(L.199/2025 c.14)|€8 everywhere|**Outdated**|
|Premi di risultato 1% to<br>€5,000, 2026–2027,<br>conditions|In force (L.199/2025 c.9)|10% in text;<br>bonus untaxed in<br>comparison|**Outdated + calc**<br>**wrong**|
|INPS employee 9.19%;<br>apprendistato 5.84%<br>(standard case)|In force; variations exist by<br>sector/contract|Applied flat|Approximation,<br>disclose|
|INPS +1% above prima<br>fascia (€56,224 in 2026);<br>massimale €122,295 in<br>2026 (limited<br>population)|2026 values;**2027 values**<br>**UNVERIFIED**|Claimed included,<br>not applied|Wrong/undisclosed|
||**UNVERIFIED**(2026|||
|Regional surcharges<br>2027|Dipartimento delle Finanze<br>data; regions may adapt<br>brackets)|Flat “effective”<br>rates, undated|Approximation<br>presented as precise|
|Municipal surcharge|Comune-specific<br>brackets/exemptions|Single flat %<br>input 0–0.8%|Approximation,<br>disclose|
|TFR quota ÷13.5−0.50%;<br>revaluation 1.5%+75%<br>FOI; 17% on revaluation;<br>separate tax excl.<br>revaluation|In force (art.2120 c.c., TUIR<br>separate taxation)|Quota/tax wrong|**Wrong (BUG-05)**|
|Decontribuzione|Historical 2023–2024;|Presented as|**Obsolete**|
|7.19/6.19%|replaced 2025|2027 rule in||



|**Rule**|**Status**|**Site treatment**|**Verdict**|
|---|---|---|---|
|||glossary/payslip||



Authoritative-source note: Agenzia delle Entrate (IRPEF 2026, meal vouchers via Fisco Oggi), INPS (cuneo structure, 2026 thresholds), Dipartimento delle Finanze (regional brackets, e.g. Lombardia 28 Jan 2026) were used where available. 2027 Budget Law status rests on Senate-approval reporting of 29 Dec 2026, not yet the Gazzetta text — re-verify before citing law number/date in production copy. CCNL page claims (hours, holidays, welfare €200, diffusion) were **not** verified against current CCNL texts: NEEDS VERIFICATION, not asserted wrong. 

### **E.2 Main calculator formula audit** 

Correct model (site assumptions retained where noted): 

```
INPS = RAL × 9.19%            (5.84% apprendistato standard)
Imponibile = RAL − INPS
IRPEF lorda = 23%·min(imp,28k) + 33%·(28k–55k slice, 2027) + 43%·above
Detrazione lavoro = 1955 (≤15k) | 1910+1190·(28k−imp)/13k (15–28k)
                  | 1910·(50k−imp)/22k (28–50k) | 0 (>50k); +65 if 25k<imp≤35k
Cuneo = somma aggiuntiva (≤20k) OR ulteriore detrazione (20–40k taper)
Netto = RAL − INPS − max(0, IRPEF lorda − detrazioni) − regionale − comunale
        + somma aggiuntiva + trattamento integrativo + fringe (if exempt)
```

Site matches this **except** detrazione denominator/limit (BUG-02), fringe cliff (BUG-04), part-year cuneo (BUG13), regional brackets (BUG-11), +1% INPS (BUG-12). Full sweep comparison in §C.1. Worked default: RAL 30,000 − INPS 2,757 − IRPEF netta 3,221.60 (lorda 6,265.89 − detrazioni 3,044.29) − regionale 433.16 = **€23,588.24/yr, €1,814.48/mo** — site €23,588 / €1,814.48. PASS. 

### **E.3 Reverse calculator** 

Site RAL €34,443 for €2,000×13 is internally consistent with its wrong deduction formula (detrazioni €2,743). Under correct law that RAL yields €25,949.17/yr = €1,996.09/mo. Correct RAL ≈ **€34,542** . Marginal keep-rate at that point ≈ 49.2% (marginal tax ≈ 50.8%); site labels 49% as the tax rate. Band keep-rate claims in page text ( ≈ 77% / 62% / 55%) are oversimplified: model spot checks give keep-rates ≈ 64.5% @RAL20k, 58.7% @30k, 40.2% @40k (deduction+cuneo tapers), 55.5% @60k. 

### **E.4 TFR** 

See §C.6. Corrected 5-year simulation: quota €2,072.22/yr, fund before separate tax €10,890.10, gross revaluation €637.34, separate-tax base €10,361.11, reference income €24,866.67, average rate 23.0%, separate tax €2,383.06, net **€8,507.05** vs site **€8,846** . Difference +€338.95. Excludes DM 2008 detrazione (would raise corrected net slightly, max €70) and Agenzia riliquidazione. 

### **E.5 Tredicesima / flusso** 

Simplified correct tredicesima at RAL €30,000 ≈ €1,580.30 (Lombardia flat) vs site €1,578 (page), €1,530 (flusso), ≈ €1,680 (intro). Flusso annual shortfall − €284 explained in §C.8. Neither tool models conguaglio/addizionali timing; both need assumption labels. 

### **E.6 High/low income boundaries** 

- Low: somma + trattamento can make net > RAL (104.8% @€10k) — mathematically real, needs explanation; regional/comunale still due. 

- High: no +1% INPS, no massimale switch, no >€200k sterilisation, family phase-outs present via formulas. RAL €1,000,000 accepted without warning. Label supported range or model rules. 

### **E.7 Rounding** 

Whole-euro breakdown lines vs cents monthly; reverse annual €19,499/€38,998/€64,999; comparison differenza off by €1 in one case; PDF rounding. Adopt: compute in cents, display cents for monthly, whole euros only where labelled “arrotondato”, ensure displayed lines sum to displayed total (largest-remainder or footnote). 

### **E.8 Approximations vs defects** 

Approximations (acceptable if labelled): flat regional rate, flat comunale %, standard INPS rate, annual-average monthly net, no other income, no CCNL specifics, tredicesima single-rate. Defects (wrong under site’s own stated assumptions): BUG-02, 03, 04, 05, 06, 07, 08, 13, 14. 

### **E.9 Evidence integrity note** 

An initial RAL €50,000 sweep row (€33,941, detrazioni − €2,000) captured during the 500/1102 failure window **did not reproduce** in two fresh retests (€33,178, detrazioni − €679, matching `/esempi-ral` ). The stale row was discarded; all figures in this report use retested values. This is itself evidence for BUG-01 severity. 

## **F. UI/UX report** 

**Tested viewport:** 919×553 live browser. Desktop widths 1920/1440/1366 and tablet/mobile 

1024/768/430/390/375/320 could **not** be emulated in the available browser — **NOT TESTED** , no mobile score given. At 919px: calculator two-column layout readable, donut renders, sticky header present, but header nav is cramped/overlapping (FAQ/Contatti area) with no hamburger menu. 

Confirmed UX issues: 

- Header overlap at ~919px; mobile navigation unverified. 

- No reset button; refresh loses all inputs; share link loses all but RAL. 

- Silent clamps/stripping (negatives, comunale >0.8%, giorni >365, reverse 500–20,000) with no messages. Reverse/comparison numeric editing mangles replace-typing; comparison state loss on add-offer. 

- Winner badge/tie logic wrong (§C.5); smart-working estimate presented as cash. 

- Breakdown gaps at low income; double-count presentation in “Flusso di calcolo” tab (net IRPEF+regional combined, then detrazioni shown again) and reverse detrazioni “+” line. 

- Donut % vs Netto/RAL mismatch with fringe; “NaN%” on empty tredicesima; detrazioni − €1,955 at RAL €0. 

- Mixed Italian number formatting; English “Frequently Asked Questions”; imprecise labels (“Bonus 100 €”, “Altri familiari”, “Figli 21–30”, combined “Welfare / fringe benefit” with help text “Compensi non tassabili” — wrong above threshold). 

- “Preciso” accuracy claim unsupported given BUG-02/11/12. 

- Contact page: good sensitive-data warning; form present with disabled-until-valid submit (backend UNVERIFIED); published email is Gmail, not domain email. 

- Homepage hero image served as `/_next/image?url=%2Fhero-calculator.png&w=3840&q=75` — verify `sizes` /srcset so mobile does not download a 3840w PNG (LCP risk; actual bytes NOT MEASURED). 

Positives: instant results, clear default breakdown, Italian labels throughout tools, estimate disclaimers, useful footer tool index. 

## **G. Technical report** 

### **Architecture (inferred, black-box)** 

Next.js ( `/_next/image` , robots `/_next/` ) behind Cloudflare (1102 Worker errors, `__cf_bm` / `_cfuvid` declared). **Source code, backend, APIs and database were not inspected** — no claim is made about internal code quality, dependencies, or server validation. Contact-form provider/destination UNVERIFIED. 

### **Reliability** 

Repeated 500/1102/connection resets on first load (BUG-01) is the top technical finding. Console/network panels were not accessible in the audit browser; JS errors, failed assets, bundle sizes, caching/compression are **NOT MEASURED** . 

### **Performance — NOT MEASURED** 

No PageSpeed/Lighthouse result for the domain was obtainable in this audit (no invented scores). Measure before sign-off: PSI mobile+desktop for `/` , `/calcolatore` , `/tfr-netto` (Performance/Accessibility/Best Practices/SEO, LCP, INP/CrUX, CLS, FCP, TTFB), JS/CSS weight, render-blocking resources, hero image sizing/format, font loading, third-party scripts, cache headers on `/_next/static/*` . 

### **Accessibility (partial)** 

See BUG-20. Keyboard order starts header → CTAs → calculator with visible focus; labels present on spinbuttons/combobox; hero alt present. Gaps: button-group semantics, unlabelled icon buttons, error text, DOM order hidden SEO table, heading skips, unmeasured contrast, touch targets NOT TESTED. 

### **SEO** 

- Titles mostly unique; `/` vs `/calcolatore` near-duplicate intent (cannibalisation risk — differentiate or canonicalise deliberately). Double-branding title template on several pages. 

- Identical description text and 8-FAQ block on every page; future `dateModified` 2027-01-01 (BUG-18). Whether duplication is in `<meta name="description">` or only structured-data description is UNVERIFIED from extraction — check source. 

- FAQ rich results no longer appear for any site (Google retired them May–June 2026): keep visible FAQs for users/AI answers, do not expect FAQ rich results. Do not add AggregateRating without genuine visible user ratings for that specific tool (self-serving/fake ratings risk manual action). Current structured-data types, canonical, OG/Twitter, hreflang, breadcrumb schema: **NOT INSPECTED** in source — verify; earlier 28 Dec audit found a 4.8/5 rating with 1,250 ratings and no visible reviews, current extraction did not show a rating, but removal is **not confirmed** until JSON-LD is inspected. 

- Sitemap: 23 URLs, identical lastmod, homepage loc without trailing slash. Robots: Cloudflare-managed block disallows several AI crawlers while later site rules allow the same bots (GPTBot, ClaudeBot, CCBot 

etc.) — conflicting groups; crawler-specific precedence must be tested, do not assume intent. `Disallow: /_next/` can block JS/CSS rendering resources — SEO risk to verify. 

- `site:quantoprendonetto.it` returned no results in the audit search index; Google index count 

- UNVERIFIED. Check Search Console coverage, sitemap submission, noindex, and rendering. 

- Internal linking: footer covers tools/guides; `/come-funziona` , `/come-si-calcola` , `/metodologia-e-fonti` absent from footer (orphan-risk). Methodology “Fonti ufficiali” showed no actual source links in text extraction — verify visually and add direct Agenzia/INPS/Dipartimento links. 

- 404 returns correct status. `www` NXDOMAIN (BUG-10). Trailing-slash/http redirect behaviour NOT TESTED. 

### **Security & privacy** 

- No destructive/unauthorised testing performed. XSS/injection: only ordinary invalid-input handling observed (values parsed to numbers/zero; no script execution observed, but **not** a security test pass). SQL/NoSQL injection not attempted; likely client-side calculators, backend UNVERIFIED. 

- Security headers (HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame protection): **UNVERIFIED** — measure with `curl -sI` / securityheaders checker and compare to OWASP baseline; remove `X-Powered-By` if present. 

- Cookies/storage actually set: **UNVERIFIED** (policy declares GA + `calculator_prefs` ; behaviour contradicts both). Privacy gaps: no named titolare (owner-identity scope is the site owner’s stated choice — flagged here because GDPR transparency normally requires controller identity; legal advice recommended), no retention periods, no processors/hosting/form provider, thin legal-basis detail. Calculator inputs appear client-side (privacy claim) — network exfiltration NOT MEASURED. 

- Published Gmail address instead of `hi@quantoprendonetto.it` ; contact form must state provider, purpose, retention, and not request sensitive documents (warning already present — good). 

## **H. Recommended fixes (priority order)** 

### **Immediate (before promoting the site)** 

1. Fix 500/1102 reliability; add uptime/5xx alerting. (BUG-01) 

2. Fix detrazione taper to €50,000 everywhere + regression tests. (BUG-02) 

3. Fix number parser for Italian formats; reject negatives visibly. (BUG-03) 

4. Add `www` DNS + redirect. (BUG-10) 

5. Resolve cookie/GA contradiction: actual-cookie audit, working consent or remove claims. (BUG-09) 

6. Replace published email with `hi@quantoprendonetto.it` . (BUG-16) 

### **High priority** 

7. Fringe cliff + welfare/fringe separation; tax comparison bonus correctly (1% premio rules with conditions, or ordinary). (BUG-04/08) 

8. TFR quota/tax correction + assumption inputs. (BUG-05) 

9. Rebuild flusso distribution to sum to annual net; align tredicesima figures; add months-worked to tredicesima. (BUG-06, §C.7) 

10. Reverse input validation, breakdown lines, marginal label. (BUG-07) 

11. Comparison tie/badge/state/monthly-vs-annual logic. (BUG-08) 

12. Legal content sweep: meal vouchers €10, premi 1%, remove decontribuzione, cuneo taper, family labels, 2027 law status with Gazzetta reference. (BUG-17, §E.1) 

### **Medium priority** 

13. Official regional brackets/exemptions; comunale brackets/exemption disclosure; +1% INPS with dated threshold; high-income disclosures. (BUG-11/12) 

14. Part-year pro-rating + RAL semantics. (BUG-13) 

15. Somma aggiuntiva breakdown line; zero-state clean-up. (BUG-14) 

16. Share full state; faithful PDF; reset button; persistence matching cookie policy. (BUG-15) 

17. Generate all examples/tables from the calculator engine; fix detrazioni-page examples; FAQ “60+” claim vs ~41; footer orphans. (BUG-16) 

18. Unique meta/FAQs per page; real dates; title template; robots conflict + `/_next/` review; Search Console index check. (BUG-18, §G) 

### **Long-term** 

19. Accessibility remediation + WCAG AA contrast audit; responsive nav; test 320–1920px. (BUG-20) 

20. Performance budget + PSI/CrUX monitoring; hero image responsive sizing. 

21. Security headers + CSP; structured-data audit; CCNL source verification with dated citations. 

22. Automated QA: unit tests for every formula boundary, Playwright tests for parsing/share/PDF/comparison state, visual regression at mobile/desktop, annual legal-parameter update checklist (IRPEF, INPS thresholds, regional/municipal rates). 

## **I. Final quality scores** 

Methodology: scores reflect **only measured evidence** in this audit. Calculator accuracy weights money-impact of confirmed formula errors. Functional reliability weights load failures and broken flows. Areas not measured are **NOT SCORED** rather than invented. 

|**Area**|**Score**<br>**/100**|**Basis**|
|---|---|---|
|Calculator<br>accuracy|**55**|Default/family/comunale correct; systematic deduction error to<br>€353/yr, TFR +€339, fringe cliff, flusso−€284, regional approximation|
|Functional<br>reliability|**50**|Repeated 500/1102, parsing traps, state loss, dead cookie button,<br>www NXDOMAIN; core calculators do compute|
|UI/UX|**62**|Clean instant calculators; overlap at 919px, silent clamps, badge/tie<br>errors, formatting mix, overclaim|
|Mobile<br>responsiveness|**NOT**<br>**SCORED**|320–430px could not be emulated/tested|
|Performance|**NOT**<br>**SCORED**|No Lighthouse/PSI measurement obtainable|



|**Area**|**Score**<br>**/100**|**Basis**|
|---|---|---|
|Accessibility|**60**<br>(partial)|Focus/labels/alt present; ARIA groups, icon labels, error text, DOM<br>order gaps; contrast/touch unmeasured|
|SEO|**45**|Duplicated FAQ/description/future date, title issues, robots conflicts,<br>no index visibility in audit search (GSC UNVERIFIED)|
|Security|**NOT**<br>**SCORED**|Headers/cookies/backend unverified; privacy contradictions scored<br>under reliability/UX, not as a security pass/fail|
|**Overall (scored**<br>**areas)**|**54**|Mean of scored areas; production sign-off blocked by P0/P1 items<br>regardless of average|



## **Untested / blocked list (explicit)** 

- Mobile/tablet widths 320/375/390/430/768/1024 and desktop 1366/1440/1920 (browser could not resize; only 919×553 tested). 

- Lighthouse/PageSpeed/Core Web Vitals, bundle sizes, console/network errors, caching (no devtools/PSI access). 

- Security headers, actual cookies/localStorage, third-party requests, contact-form backend/provider, XSS/injection beyond ordinary invalid input. 

- Source code, APIs, database, dependencies (black-box audit). 

- Structured-data JSON-LD in source (incl. whether AggregateRating was removed), canonical/OG/Twitter/hreflang, meta vs structured-data description duplication. 

- Google index count (Search Console required). 

- 2027 INPS thresholds/massimale, 2027 regional/municipal official rates, Gazzetta text/number for 2027 Budget Law incl. under-31 fringe extension — all UNVERIFIED at audit time. 

- CCNL claims vs current contract texts; tredicesima months-worked variants (no control); flusso expense variants (no controls); contact-form submission (by instruction). 

- Trailing-slash/http redirect behaviour; print/PDF beyond observed print view. 

## **Sources & evidence basis** 

- Live site pages/calculators tested 29 Dec 2026 (exact displayed values in §C); sitemap and robots fetched same day; 404 and www NXDOMAIN verified live; RAL €50,000 retested twice after stale-state discard. 

- Independent Python reproduction of payroll formulas (intermediate values in §E); site assumptions retained where stated to isolate defects. 

- Legal/domain: Agenzia delle Entrate IRPEF 2026 guidance (L.199/2025, 33% bracket, >€200k sterilisation); INPS cuneo fiscale structure and 2026 thresholds (Circ. 6/2026 summaries); Dipartimento delle Finanze regional brackets (Lombardia, 28 Jan 2026); L.207/2024 fringe/family provisions; L.199/2025 meal-voucher €10 and premi 1% provisions; DL 3/2020 trattamento integrativo; art.12/13 TUIR deduction formulas; TFR art.2120 c.c. + separate-taxation rules. Trattamento/fringe detail cross-checked against: https://prontomoduli.it/dichiarazione-trattamento-integrativo/ and https://leggeinchiaro.it/fringe-benefit- 

soglia-tassazione/ (secondary, law-cited). 2027 Budget Law Senate approval 29 Dec 2026 from same-day reporting — Gazzetta verification still required. 

SEO guidance: Google Search Central structured-data policies and review-snippet eligibility (developers.google.com/search/docs/appearance/structured-data/sd-policies; …/review-snippet); FAQ richresult retirement May–June 2026 per Google documentation changelog reporting. 

_End of report. No production data was modified and no code was changed during this audit._ 

