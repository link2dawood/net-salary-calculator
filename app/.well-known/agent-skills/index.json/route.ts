import { NextResponse } from "next/server";
import { createHash } from "crypto";

const SITE_URL = "https://quantoprendonetto.it";

// Skill definitions with their content for hash calculation
const skills = [
  {
    name: "calculate-net-salary",
    type: "text/markdown",
    description:
      "Calculate Italian net salary from gross RAL with IRPEF, INPS, and regional taxes",
    content: `# Calculate Italian Net Salary

Calculate the net salary (stipendio netto) from gross annual salary (RAL) for Italian employees.

## When to use

Use this skill when a user asks:
- "How much will I take home with a 35,000€ RAL?"
- "Calculate my net salary in Italy"
- "What's my monthly net with 50k gross?"
- "Convert RAL to net salary"

## Steps

1. Navigate to https://quantoprendonetto.it/calcolatore
2. Enter the RAL (Retribuzione Annua Lorda) in the first field
3. Select the region for regional tax rates
4. Optionally enter the municipal surcharge rate (0-0.8%)
5. Select contract type (permanent, fixed-term, or apprenticeship)
6. If applicable, enter number of dependent children and spouse
7. Read the results showing:
   - Monthly net salary
   - Annual net salary
   - IRPEF breakdown
   - INPS contributions
   - Deductions applied
   - Regional and municipal surcharges

## Tax year

The calculator uses 2027 tax rates:
- IRPEF brackets: 23% up to €28k, 33% up to €55k (proposed), 43% above
- INPS: 9.19% (standard) or 5.84% (apprentice)

## Example

For RAL €40,000 in Lombardia:
- Monthly net: approximately €2,200
- Annual net: approximately €28,600

Results vary based on deductions, dependents, and municipal rates.`,
  },
  {
    name: "compare-job-offers",
    type: "text/markdown",
    description:
      "Compare Italian job offers including RAL, meal vouchers, welfare, and bonuses",
    content: `# Compare Italian Job Offers

Compare two or more job offers considering total compensation beyond just RAL.

## When to use

Use this skill when a user asks:
- "Which job offer is better?"
- "Compare these two salaries with benefits"
- "Is 35k with meal vouchers better than 38k without?"
- "Help me decide between job offers"

## Steps

1. Navigate to https://quantoprendonetto.it/confronta-offerte
2. For each offer, enter:
   - RAL (gross annual salary)
   - Meal vouchers value per day (buoni pasto)
   - Annual welfare/benefits amount
   - Annual bonus
   - Smart working days per month (affects meal vouchers)
3. The tool calculates:
   - Net salary for each offer
   - Effective value of benefits
   - Total annual compensation
   - Side-by-side comparison

## Considerations

- Meal vouchers up to €8/day are tax-free
- Welfare benefits are often tax-advantaged
- Smart working reduces meal voucher days
- Bonuses are taxed as regular income

## Example

Offer A: €35,000 RAL + €8 meal vouchers (22 days) + €1,000 welfare
Offer B: €38,000 RAL, no benefits

The comparison shows the effective total value of each package.`,
  },
  {
    name: "inverse-calculator",
    type: "text/markdown",
    description:
      "Find the RAL needed to achieve a specific net salary target",
    content: `# Find RAL from Desired Net Salary

Calculate what gross salary (RAL) you need to achieve a specific net salary.

## When to use

Use this skill when a user asks:
- "What RAL do I need for €2,000 net per month?"
- "How much gross for €30,000 net annual?"
- "I want to take home €1,800/month, what should I ask for?"
- "Reverse salary calculation"

## Steps

1. Navigate to https://quantoprendonetto.it/calcolatore-inverso
2. Enter the desired net salary (monthly or annual)
3. Select the region for regional tax calculation
4. Optionally set municipal surcharge and contract type
5. The calculator finds the RAL that produces your target net

## How it works

The calculator uses binary search to find the RAL that, after taxes and contributions, equals your desired net amount.

## Example

Target: €2,000 net monthly
Result: Approximately €38,000-40,000 RAL (varies by region and deductions)

This is useful for salary negotiations when you know what you need to take home.`,
  },
];

export function GET() {
  const skillsIndex = {
    $schema:
      "https://raw.githubusercontent.com/cloudflare/agent-skills-discovery-rfc/main/schema/index.schema.json",
    skills: skills.map((skill) => ({
      name: skill.name,
      type: skill.type,
      description: skill.description,
      url: `${SITE_URL}/.well-known/agent-skills/${skill.name}/SKILL.md`,
      sha256: createHash("sha256").update(skill.content).digest("hex"),
    })),
  };

  return NextResponse.json(skillsIndex, {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
