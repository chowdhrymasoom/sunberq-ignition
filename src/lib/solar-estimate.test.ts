import { describe, expect, it } from "vitest";
import { buildEstimate, subsidyFor } from "./solar-estimate";

describe("residential subsidy estimate", () => {
  it("uses ₹30,000 below 2 kW", () => {
    expect(subsidyFor(1.5)).toBe(30000);
  });

  it("uses ₹60,000 from 2 kW up to below 3 kW", () => {
    expect(subsidyFor(2)).toBe(60000);
    expect(subsidyFor(2.5)).toBe(60000);
  });

  it("caps the estimate at ₹78,000 from 3 kW", () => {
    expect(subsidyFor(3)).toBe(78000);
    expect(subsidyFor(10)).toBe(78000);
  });
});

describe("estimate rules", () => {
  it("does not apply the residential subsidy to commercial projects", () => {
    const estimate = buildEstimate(6000, "Commercial", "No backup");
    expect(estimate?.systemKw).toBe(5.5);
    expect(estimate?.subsidy).toBe(0);
    expect(estimate?.cost).toBe(264000);
  });

  it("keeps the documented residential assumptions concrete", () => {
    const estimate = buildEstimate(6000, "Residential", "No backup");
    expect(estimate).toEqual({
      systemKw: 5.5,
      cost: 302500,
      subsidy: 78000,
      net: 224500,
      monthlySavings: 5400,
      paybackYears: 3.5,
      annualKwh: 9034,
      co2: 7.41,
      batteryKwh: 0,
    });
  });

  it("does not produce an estimate below the ₹500 minimum bill", () => {
    expect(buildEstimate(499, "Residential", "No backup")).toBeNull();
  });
});
