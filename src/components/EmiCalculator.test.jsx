import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { EmiCalculator } from "./EmiCalculator";

describe("EmiCalculator", () => {
  it("renders the EMI and repayment breakdown", () => {
    render(<EmiCalculator />);

    expect(screen.getAllByText("Monthly EMI").length).toBeGreaterThan(0);
  });


it("validates invalid amounts and suppresses stale results", () => {
  const { container } = render(<EmiCalculator />);
  const amountInput = screen.getByLabelText("Loan amount");

  fireEvent.change(amountInput, { target: { value: "0" } });

  console.log("Input value:", amountInput.value);
  console.log("Invalid state:", amountInput.getAttribute("aria-invalid"));
  console.log("Error message:", container.querySelector(".error")?.textContent);
  console.log("Displayed EMI:", container.querySelector(".emi-value")?.textContent);

  expect(amountInput.getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByText(/Enter a whole amount between/i)).toBeTruthy();
  expect(container.querySelector(".emi-value")?.textContent).toBe("—");
});


  it("updates the EMI when an input changes", () => {
    render(<EmiCalculator />);

    // Enter a valid loan amount first.
    fireEvent.change(screen.getByLabelText("Loan amount"), {
      target: { value: "1000000" },
    });

    const emiBefore = screen.getAllByText("Monthly EMI")[0]
      .parentElement.textContent;

    // Change the interest rate.
    fireEvent.change(screen.getByLabelText("Interest rate"), {
      target: { value: "0" },
    });

    const emiAfter = screen.getAllByText("Monthly EMI")[0]
      .parentElement.textContent;

    expect(emiAfter).not.toBe(emiBefore);
  });
});
