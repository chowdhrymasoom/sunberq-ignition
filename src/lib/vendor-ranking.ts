export const MAX_VENDORS_PER_DISTRICT = 3;

export type Vendor = {
  id: string;
  firmName: string;
  vendorCode: string | null;
  district: string | null;
  mobileNumber: string | null;
  email: string | null;
  address: string | null;
  approvedDate: string | null;
  googleRating: number | null;
  googleReviewCount: number | null;
  googleMapsUrl: string | null;
};

function compareNullableNumbers(left: number | null, right: number | null) {
  if (left === null && right === null) return 0;
  if (left === null) return 1;
  if (right === null) return -1;
  return right - left;
}

export function rankVendors(vendors: Vendor[]) {
  return [...vendors]
    .sort((left, right) => {
      const ratingOrder = compareNullableNumbers(left.googleRating, right.googleRating);
      if (ratingOrder !== 0) return ratingOrder;

      const reviewOrder = compareNullableNumbers(left.googleReviewCount, right.googleReviewCount);
      if (reviewOrder !== 0) return reviewOrder;

      const nameOrder = left.firmName.localeCompare(right.firmName, "en", {
        sensitivity: "base",
      });
      return nameOrder || left.id.localeCompare(right.id);
    })
    .slice(0, MAX_VENDORS_PER_DISTRICT);
}
