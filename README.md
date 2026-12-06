# ClearRate — Loan EMI Calculator (JavaScript)

A responsive React + JavaScript loan EMI calculator. It estimates monthly EMI, total interest and total repayment from loan amount, annual interest rate and tenure.

## Run locally

```bash
npm install
npm run dev
npm test
npm run build
```

## What is built

- Live EMI estimate using the standard reducing-balance formula.
- INR loan amount, annual interest rate and tenure inputs.
- Inline validation, accessible error messaging and invalid-state attributes.
- Zero-interest support, INR formatting and repayment breakdown.
- Responsive UI and unit/component tests.

## How it works

For principal `P`, monthly rate `r = annualRate / 12 / 100`, and number of monthly instalments `n`:

- If `r = 0`: `EMI = P / n`
- Otherwise: `EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

`Total repayment = EMI × n`; `Total interest = total repayment − P`.

The domain function returns unrounded numeric values. Rounding is deferred to display formatting to avoid intermediate rounding error.

## Architecture and decisions

The implementation separates three concerns:

1. **Domain (`src/domain/emi.js`)** — a pure function owns the formula and input invariants. It has no React, browser, locale or currency dependency, so it can be reused and tested independently.
2. **Presentation (`src/components/EmiCalculator.jsx`)** — React owns editable input strings, validation feedback and derived display state. Values remain strings while typing because an empty string is a valid intermediate editing state.
3. **Composition (`src/App.jsx`)** — the app composes the calculator without adding routing or global state.

Validation lives at the UI boundary for field-specific messages and in the domain function to protect the calculation contract for other callers. Errors and results are derived from input state instead of duplicated in state, avoiding synchronization bugs. JSDoc documents the domain function contract without introducing TypeScript.

### Why JavaScript, and why this architecture?

- **React + JavaScript + Vite:** familiar ecosystem, fast local feedback and no TypeScript compiler configuration.
- **Pure calculation module:** keeps financial rules independent from UI rendering.
- **Local React state:** one form does not justify Redux or another global state library.
- **No backend:** this calculation is deterministic and needs no server. Add an API only for lender-specific quotes, authenticated profiles, persisted scenarios or audited calculation versions.
- **No form library yet:** three synchronous fields do not justify another dependency. If the form becomes complex, React Hook Form and a schema validator are sensible next steps.
- **Tests at two levels:** domain tests verify formula edge cases and invalid contracts; component tests verify user-visible validation and recalculation.

JavaScript does not mean unstructured code. Keep modules small, document important contracts, validate external/user input at boundaries, use linting, and test business rules. If the product/team grows, TypeScript can be introduced incrementally without changing the domain boundaries.

## Production-readiness roadmap

Before using this in a lending or regulated financial product, agree on the authoritative rounding policy, verify APR/nominal-rate conventions, support fees and rate-reset schedules if applicable, add product/legal disclosures, and have finance/compliance validate sample calculations. Add Playwright end-to-end coverage, CI quality gates, dependency/security scanning, monitoring and a documented release process. If quotes become lender-specific, move those rules behind a versioned server API and retain calculation assumptions for auditability.

## Assumptions and limitations

- Annual nominal interest rate divided into 12 equal monthly periods.
- Fixed rate and equal monthly instalments throughout the tenure.
- No processing fees, insurance, taxes, prepayments, moratoriums or floating-rate resets.
- Tenure accepts fractional years (minimum one month) and converts to the nearest whole month.

This is an educational estimate, not a lender offer or financial advice.
