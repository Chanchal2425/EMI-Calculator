import { describe, expect, it } from "vitest";
import { calculateEmi } from "./emi.js";

describe("calculateEmi", () => {
  it("calculates a standard reducing-balance EMI", () => {
    const result = calculateEmi({
      principal: 1_000_000,
      annualRatePercent: 12,
      tenureMonths: 120
    });
    expect(result.monthlyEmi).toBeCloseTo(14_347.09, 1);
    expect(result.totalPayment).toBeCloseTo(result.monthlyEmi * 120, 6);
    expect(result.totalInterest).toBeCloseTo(result.totalPayment - 1_000_000, 6);
  });

  it("supports a zero-interest loan", () => {
    const result = calculateEmi({
      principal: 120_000,
      annualRatePercent: 0,
      tenureMonths: 12
    });
    expect(result.monthlyEmi).toBe(10_000);
    expect(result.totalInterest).toBe(0);
  });

  it.each([
    [{ principal: 0, annualRatePercent: 8, tenureMonths: 12 }, /Principal/],
    [{ principal: 1, annualRatePercent: -1, tenureMonths: 12 }, /interest rate/],
    [{ principal: 1, annualRatePercent: 8, tenureMonths: 0 }, /Tenure/],
    [{ principal: 1, annualRatePercent: 8, tenureMonths: 1.5 }, /Tenure/]
  ])("rejects invalid input %#", (input, error) => {
    expect(() => calculateEmi(input)).toThrow(error);
  });
});
