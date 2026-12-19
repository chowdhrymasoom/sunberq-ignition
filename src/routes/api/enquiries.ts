import { createFileRoute } from "@tanstack/react-router";
import { enquiryRequestSchema } from "@/lib/enquiry";

const MAX_REQUEST_SIZE = 32_768;
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

export const Route = createFileRoute("/api/enquiries")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (!origin) {
          return Response.json({ error: "This request is not allowed." }, { status: 403, headers });
        }
        if (origin) {
          try {
            if (new URL(origin).origin !== new URL(request.url).origin) {
              return Response.json(
                { error: "This request is not allowed." },
                { status: 403, headers },
              );
            }
          } catch {
            return Response.json(
              { error: "This request is not allowed." },
              { status: 403, headers },
            );
          }
        }

        try {
          const raw = await request.text();
          if (raw.length > MAX_REQUEST_SIZE) {
            return Response.json({ error: "The enquiry is too large." }, { status: 413, headers });
          }
          const parsed = enquiryRequestSchema.safeParse(JSON.parse(raw));
          if (!parsed.success) {
            return Response.json(
              { error: "Please check your contact and property details." },
              { status: 400, headers },
            );
          }

          const { name, phone, email, quoteContext, source } = parsed.data;
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { error } = await supabaseAdmin.from("solar_enquiries").insert({
            name,
            phone,
            email: email || null,
            property_type: quoteContext.propertyType,
            ownership: quoteContext.owns,
            bill_rupees: quoteContext.billRupees,
            pincode: quoteContext.pincode,
            backup: quoteContext.backup,
            estimate: quoteContext.estimate,
            source,
          });

          if (error) {
            console.error("Solar enquiry insert failed", error.code);
            return Response.json(
              { error: "We could not submit your enquiry. Please try again." },
              { status: 503, headers },
            );
          }

          return Response.json({ ok: true }, { status: 201, headers });
        } catch {
          return Response.json(
            { error: "We could not submit your enquiry. Please try again." },
            { status: 400, headers },
          );
        }
      },
    },
  },
});
