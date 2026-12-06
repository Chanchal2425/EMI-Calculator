import { useMemo, useState } from "react";
import { calculateEmi } from "../domain/emi.js";

const initialValues = { amount: "2500000", rate: "8.5", years: "20" };


function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const years = Number(values.years);

  if (
    !values.amount.trim() ||
    !Number.isFinite(amount) ||
    !Number.isInteger(amount) ||
    amount < 1 ||
    amount > 1_000_000_000
  ) {
    errors.amount = "Enter a whole amount between ₹1 and ₹100 crore.";
  }

  if (
    !values.rate.trim() ||
    !Number.isFinite(rate) ||
    rate < 0 ||
    rate > 100
  ) {
    errors.rate = "Enter an annual rate from 0% to 100%.";
  }

  if (
    !values.years.trim() ||
    !Number.isFinite(years) ||
    !Number.isInteger(years) ||
    years < 1 ||
    years > 50
  ) {
    errors.years = "Enter a whole number of years between 1 and 50.";
  }

  return errors;
}


const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export function EmiCalculator() {
  const [values, setValues] = useState(initialValues);
  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateEmi({
      principal: Number(values.amount),
      annualRatePercent: Number(values.rate),
      tenureMonths: Math.round(Number(values.years) * 12)
    });
  }, [hasErrors, values]);

  const update = (field, value) =>
    setValues((current) => ({ ...current, [field]: value }));

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ClearRate home">
          <span className="brand-mark">C</span> ClearRate
        </a>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN WITH CONFIDENCE</p>
        <h1>Loan EMI calculator</h1>
        <p className="intro-copy">
          Understand your monthly commitment before you make a decision.
          Adjust the details to see how your repayment changes.
        </p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR LOAN DETAILS</p>
              <h2>Set your numbers</h2>
            </div>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount ? "has-error" : ""}`}>
              <span className="prefix" aria-hidden="true">₹</span>
              <input id="amount" inputMode="decimal" type="number" min="1" max="1000000000"
                value={values.amount} onChange={(e) => update("amount", e.target.value)}
                aria-invalid={Boolean(errors.amount)} aria-describedby={errors.amount ? "amount-error" : "amount-help"} />
            </div>
            {errors.amount ? <p className="error" id="amount-error">{errors.amount}</p> :
              <p className="field-help" id="amount-help">From ₹1 up to ₹100 crore</p>}
          </div>

          <div className="field">
            <div className="label-row"><label htmlFor="rate">Interest rate</label><span className="unit">PER ANNUM</span></div>
            <div className={`input-wrap ${errors.rate ? "has-error" : ""}`}>
              <input id="rate" inputMode="decimal" type="number" min="0" max="100" step="0.01"
                value={values.rate} onChange={(e) => update("rate", e.target.value)}
                aria-invalid={Boolean(errors.rate)} aria-describedby={errors.rate ? "rate-error" : "rate-help"} />
              <span className="suffix">%</span>
            </div>
            {errors.rate ? <p className="error" id="rate-error">{errors.rate}</p> :
              <p className="field-help" id="rate-help">Enter the annual interest rate</p>}
          </div>

          <div className="field">
            <div className="label-row"><label htmlFor="years">Loan tenure</label><span className="unit">IN YEARS</span></div>
            <div className={`input-wrap ${errors.years ? "has-error" : ""}`}>

              <input
                id="years"
                inputMode="numeric"
                type="number"
                min="1"
                max="50"
                step="1"
                value={values.years}
                onChange={(e) => {
                  const value = e.target.value;

                  if (/^\d*$/.test(value)) {
                    update("years", value);
                  }
                }}
                aria-invalid={Boolean(errors.years)}
                aria-describedby={errors.years ? "years-error" : "years-help"}
              />

              <span className="suffix">yrs</span>
            </div>
            {errors.years ? <p className="error" id="years-error">{errors.years}</p> :
              <p className="field-help" id="years-help">Enter whole years, from 1 to 50</p>}
          </div>
          <p className="form-footnote"><span className="info-dot">i</span> Estimates use a monthly reducing-balance calculation.</p>
        </div>

        <aside className="result-panel" aria-live="polite" aria-label="Repayment estimate">
          <div className="result-top">
            <p className="eyebrow light">YOUR ESTIMATED REPAYMENT</p>
            <span className="result-icon">↗</span>
          </div>
          <p className="result-label">Monthly EMI</p>
          <p className="emi-value">{result ? inr.format(result.monthlyEmi) : "—"}</p>
          <p className="result-caption">Your estimated monthly payment</p>
          <div className="result-divider" />
          <div className="summary-row"><span>Principal amount</span><strong>{result ? inr.format(Number(values.amount)) : "—"}</strong></div>
          <div className="summary-row"><span>Total interest</span><strong>{result ? inr.format(result.totalInterest) : "—"}</strong></div>
          <div className="summary-row total"><span>Total repayment</span><strong>{result ? inr.format(result.totalPayment) : "—"}</strong></div>
          {hasErrors && <p className="result-warning">Fix the highlighted fields to see your estimate.</p>}
          <p className="disclaimer">This is an estimate, not a loan offer. Actual figures may vary with lender fees, rate changes and rounding.</p>
        </aside>
      </section>
      <footer className="footer"><span>ClearRate · EMI estimate</span><span>Made for more informed decisions</span></footer>
    </main>
  );
}
