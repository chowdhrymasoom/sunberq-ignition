import { describe, expect, it } from "vitest";
import { MAX_VENDORS_PER_DISTRICT, rankVendors, type Vendor } from "./vendor-ranking";

function vendor(overrides: Partial<Vendor> & Pick<Vendor, "id" | "firmName">): Vendor {
  return {
    vendorCode: null,
    district: "Lucknow",
    mobileNumber: null,
    email: null,
    address: null,
    approvedDate: null,
    googleRating: null,
    googleReviewCount: null,
    googleMapsUrl: null,
    ...overrides,
  };
}

describe("rankVendors", () => {
  it("shows no more than three vendors for a district", () => {
    const vendors = ["A", "B", "C", "D", "E"].map((firmName, index) =>
      vendor({ id: String(index), firmName, googleRating: 4 }),
    );

    expect(rankVendors(vendors)).toHaveLength(MAX_VENDORS_PER_DISTRICT);
  });

  it("ranks higher Google ratings first and uses review count to break ties", () => {
    const vendors = [
      vendor({ id: "1", firmName: "Lower rating", googleRating: 4.8, googleReviewCount: 900 }),
      vendor({ id: "2", firmName: "Fewer reviews", googleRating: 4.9, googleReviewCount: 12 }),
      vendor({
        id: "3",
        firmName: "Most reviews at 4.9",
        googleRating: 4.9,
        googleReviewCount: 180,
      }),
      vendor({ id: "4", firmName: "Five stars", googleRating: 5, googleReviewCount: 2 }),
    ];

    expect(rankVendors(vendors).map((item) => item.firmName)).toEqual([
      "Five stars",
      "Most reviews at 4.9",
      "Fewer reviews",
    ]);
  });

  it("places vendors without a Google rating after rated vendors", () => {
    const vendors = [
      vendor({ id: "1", firmName: "Unrated", googleReviewCount: 5000 }),
      vendor({ id: "2", firmName: "Rated", googleRating: 3.8, googleReviewCount: 1 }),
    ];

    expect(rankVendors(vendors).map((item) => item.firmName)).toEqual(["Rated", "Unrated"]);
  });
});
