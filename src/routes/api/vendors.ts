import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const DIRECTORY_URL = "https://vendors.sunberq.com/api/vendors";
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
const vendorSchema = z
  .object({
    id: z.union([z.string(), z.number()]),
    firm_name: z.string().max(200),
    vendor_code: z.string().max(100).nullish(),
    mobile_number: z.string().max(40).nullish(),
    email: z.string().max(254).nullish(),
    address: z.string().max(1000).nullish(),
    approved_date: z.string().max(100).nullish(),
  })
  .passthrough();
const responseSchema = z.object({
  district: z.string().max(80).optional(),
  vendors: z.array(vendorSchema).max(500),
});

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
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

          const upstream = await fetch(DIRECTORY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ district: parsed.data.district }),
            signal: AbortSignal.timeout(10_000),
          });
          if (!upstream.ok) {
            return Response.json(
              { error: "The live vendor directory is temporarily unavailable." },
              { status: 502, headers },
            );
          }

          const result = responseSchema.safeParse(await upstream.json());
          if (!result.success) {
            return Response.json(
              { error: "The vendor directory returned an unreadable response." },
              { status: 502, headers },
            );
          }

          return Response.json(
            {
              district: result.data.district ?? parsed.data.district,
              vendors: result.data.vendors.map((vendor) => ({
                id: vendor.id,
                firm_name: vendor.firm_name,
                vendor_code: vendor.vendor_code ?? null,
                mobile_number: vendor.mobile_number ?? null,
                email: vendor.email ?? null,
                address: vendor.address ?? null,
                approved_date: vendor.approved_date ?? null,
              })),
            },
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
