import { describe, expect, it } from "vitest";
import { enquiryRequestSchema } from "./enquiry";
import { quoteContextSchema } from "./sunberq-ai-context";

const quoteContext = {
  propertyType: "Residential",
  owns: "own",
  billRupees: 6000,
  pincode: "110020",
  backup: "No backup",
  estimate: null,
};
describe("customer enquiries", () => {
  it("requires a valid phone before storing the enquiry", () => {
    expect(
      enquiryRequestSchema.safeParse({ name: "Test Visitor", phone: "123", quoteContext }).success,
    ).toBe(false);
    expect(
      enquiryRequestSchema.safeParse({ name: "Test Visitor", phone: "+919000000001", quoteContext })
        .success,
    ).toBe(true);
  });
  it("keeps contact fields out of model quote context", () => {
    const context = quoteContextSchema.parse({
      ...quoteContext,
      name: "Test Visitor",
      phone: "+919000000001",
      email: "visitor@example.com",
    });
    expect(context).not.toHaveProperty("name");
    expect(context).not.toHaveProperty("phone");
    expect(context).not.toHaveProperty("email");
  });
});
