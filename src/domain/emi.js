/**
 * Calculate a fixed-rate, reducing-balance monthly EMI.
 *
 * @param {{principal: number, annualRatePercent: number, tenureMonths: number}} input
 * @returns {{monthlyEmi: number, totalPayment: number, totalInterest: number}}
 */
export function calculateEmi({ principal, annualRatePercent, tenureMonths }) {
  if (!Number.isFinite(principal) || principal <= 0) {
    throw new RangeError("Principal must be a finite positive number.");
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) {
    throw new RangeError("Annual interest rate must be finite and non-negative.");
  }
  if (!Number.isInteger(tenureMonths) || tenureMonths <= 0) {
    throw new RangeError("Tenure must be a positive integer number of months.");
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  const monthlyEmi = monthlyRate === 0
    ? principal / tenureMonths
    : (principal * monthlyRate * (1 + monthlyRate) ** tenureMonths) /
      ((1 + monthlyRate) ** tenureMonths - 1);

  const totalPayment = monthlyEmi * tenureMonths;
  return {
    monthlyEmi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}
