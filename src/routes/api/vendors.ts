import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { rankVendors, type Vendor } from "@/lib/vendor-ranking";

const DIRECTORY_URL = "https://xacpgmijrmeyihgdxrhv.supabase.co/rest/v1/solar_vendors";
const MAX_REQUEST_SIZE = 4096;
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const requestSchema = z.object({
  district: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[\p{L}\p{N} .'-]+$/u),
});
const rowsSchema = z.array(z.record(z.string(), z.unknown())).max(3);

type VendorRow = Record<string, unknown>;

const FIELD_NAMES = {
  firmName: ["firm_name", "vendor_name", "business_name", "name"],
  rating: ["google_rating", "googleRating", "google_stars", "rating"],
  reviewCount: [
    "google_review_count",
    "google_reviews_count",
    "google_reviews",
    "googleReviews",
    "review_count",
    "reviews_count",
  ],
} as const;

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function firstText(row: VendorRow, names: readonly string[]) {
  for (const name of names) {
    const value = row[name];
    if ((typeof value === "string" || typeof value === "number") && String(value).trim()) {
      return String(value).trim();
    }
  }
  return null;
}

function firstNumber(row: VendorRow, names: readonly string[]) {
  for (const name of names) {
    const value = row[name];
    if (typeof value !== "number" && typeof value !== "string") continue;
    if (typeof value === "string" && !value.trim()) continue;
    const number = Number(value);
    if (Number.isFinite(number)) return number;
  }
  return null;
}

function presentField(row: VendorRow, names: readonly string[]) {
  return names.find((name) => Object.hasOwn(row, name)) ?? null;
}

function safeGoogleUrl(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function toVendor(row: VendorRow, index: number): Vendor | null {
  const firmName = firstText(row, FIELD_NAMES.firmName);
  if (!firmName) return null;

  const rawRating = firstNumber(row, FIELD_NAMES.rating);
  const rawReviewCount = firstNumber(row, FIELD_NAMES.reviewCount);
  const id = firstText(row, ["id", "vendor_id"]) ?? `${firmName}-${index}`;

  return {
    id,
    firmName,
    vendorCode: firstText(row, ["vendor_code", "vendorCode"]),
    district: firstText(row, ["district", "district_name"]),
    mobileNumber: firstText(row, ["mobile_number", "phone_number", "phone", "mobile"]),
    email: firstText(row, ["email", "email_address"]),
    address: firstText(row, ["address", "full_address"]),
    approvedDate: firstText(row, ["approved_date", "approval_date"]),
    googleRating: rawRating !== null && rawRating >= 0 && rawRating <= 5 ? rawRating : null,
    googleReviewCount:
      rawReviewCount !== null && rawReviewCount >= 0 ? Math.floor(rawReviewCount) : null,
    googleMapsUrl: safeGoogleUrl(
      firstText(row, ["google_maps_url", "google_review_url", "google_url", "maps_url"]),
    ),
  };
}

function directoryRequest(district: string, key: string, limit: number, order?: string) {
  const url = new URL(DIRECTORY_URL);
  url.searchParams.set("select", "*");
  url.searchParams.set("district", `ilike.${district}`);
  url.searchParams.set("limit", String(limit));
  if (order) url.searchParams.set("order", order);

  const requestHeaders = new Headers({ Accept: "application/json", apikey: key });
  if (!key.startsWith("sb_")) requestHeaders.set("Authorization", `Bearer ${key}`);
  return fetch(url, {
    headers: requestHeaders,
    signal: AbortSignal.timeout(10_000),
  });
}

export const Route = createFileRoute("/api/vendors")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!sameOrigin(request)) {
          return Response.json({ error: "This request is not allowed." }, { status: 403, headers });
        }

        try {
          const raw = await request.text();
          if (raw.length > MAX_REQUEST_SIZE) {
            return Response.json(
              { error: "Enter a shorter district name." },
              { status: 413, headers },
            );
          }
          const parsed = requestSchema.safeParse(JSON.parse(raw));
          if (!parsed.success) {
            return Response.json(
              { error: "Enter a valid district name using at least 2 characters." },
              { status: 400, headers },
            );
          }

          const key = process.env["VENDOR_SUPABASE_PUBLISHABLE_KEY"];
          if (!key) {
            return Response.json(
              { error: "The vendor directory is being connected. Please try again shortly." },
              { status: 503, headers },
            );
          }

          const sampleResponse = await directoryRequest(parsed.data.district, key, 1);
          if (!sampleResponse.ok) {
            console.error("Vendor directory schema request failed", sampleResponse.status);
            return Response.json(
              { error: "The live vendor directory is temporarily unavailable." },
              { status: 502, headers },
            );
          }
          const sampleRows = rowsSchema.safeParse(await sampleResponse.json());
          if (!sampleRows.success) {
            return Response.json(
              { error: "The vendor directory returned an unreadable response." },
              { status: 502, headers },
            );
          }
          if (sampleRows.data.length === 0) {
            return Response.json({ district: parsed.data.district, vendors: [] }, { headers });
          }

          const sample = sampleRows.data[0];
          if (!sample) {
            return Response.json({ district: parsed.data.district, vendors: [] }, { headers });
          }
          const ratingField = presentField(sample, FIELD_NAMES.rating);
          const reviewField = presentField(sample, FIELD_NAMES.reviewCount);
          const firmNameField = presentField(sample, FIELD_NAMES.firmName);
          const order = [
            ratingField ? `${ratingField}.desc.nullslast` : null,
            reviewField ? `${reviewField}.desc.nullslast` : null,
            firmNameField ? `${firmNameField}.asc` : null,
          ]
            .filter((value): value is string => value !== null)
            .join(",");

          const response = await directoryRequest(parsed.data.district, key, 3, order || undefined);
          if (!response.ok) {
            console.error("Vendor directory ranking request failed", response.status);
            return Response.json(
              { error: "The live vendor directory is temporarily unavailable." },
              { status: 502, headers },
            );
          }
          const rows = rowsSchema.safeParse(await response.json());
          if (!rows.success) {
            return Response.json(
              { error: "The vendor directory returned an unreadable response." },
              { status: 502, headers },
            );
          }

          const vendors = rows.data
            .map((row, index) => toVendor(row, index))
            .filter((vendor): vendor is Vendor => vendor !== null);
          return Response.json(
            { district: parsed.data.district, vendors: rankVendors(vendors) },
            { headers },
          );
        } catch {
          return Response.json(
            { error: "The live vendor directory is temporarily unavailable." },
            { status: 502, headers },
          );
        }
      },
    },
  },
});
