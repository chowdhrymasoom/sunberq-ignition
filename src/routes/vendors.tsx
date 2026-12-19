import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, MapPinned, Network, ShieldCheck } from "lucide-react";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import { PageHeader } from "@/components/PageHeader";
import { VendorSearch } from "@/components/VendorSearch";
import { z } from "zod";

export const Route = createFileRoute("/vendors")({
  validateSearch: z.object({ district: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Find Solar Vendors Across India | SunBERQ" },
      {
        name: "description",
        content:
          "Search SunBERQ’s existing solar vendor directory by district and connect directly with relevant solar professionals for your project.",
      },
      { property: "og:title", content: "Find Solar Vendors Across India | SunBERQ" },
      {
        property: "og:description",
        content:
          "District-based solar vendor discovery backed by SunBERQ’s existing vendor network.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/vendors" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/vendors" }],
  }),
  component: VendorsPage,
});

function VendorsPage() {
  const { district } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader
        eyebrow="8,000+ vendor network"
        title="Find solar expertise where you need it."
        description="Search SunBERQ’s existing vendor directory by district. Compare your options, ask for quotations, and choose the professional that fits your project."
      />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <VendorSearch
            district={district ?? ""}
            onDistrictChange={(value) => {
              void navigate({
                search: { district: value || undefined },
                replace: true,
                resetScroll: false,
              });
            }}
          />
        </div>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Network,
                title: "An established network",
                text: "SunBERQ’s marketplace is built around an existing database of more than 8,000 solar vendor records across India.",
              },
              {
                icon: MapPinned,
                title: "Location-led discovery",
                text: "Start with your district to find professionals relevant to your property and project location.",
              },
              {
                icon: ShieldCheck,
                title: "Evidence over badges",
                text: "We never create listings or verification labels. Directory details and approval dates appear only when supplied by the source.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-border bg-card p-7">
                <item.icon className="h-7 w-7 text-primary" />
                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex gap-3 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
            <p>
              A listing is a starting point, not a purchasing recommendation. Review each vendor’s
              proposal, credentials, scope, and terms before choosing.
            </p>
          </div>
        </div>
      </section>
      <MarketplaceCTA
        title="Not sure what to ask a vendor for?"
        description="Start with a guided assessment and use SunBERQ AI to understand your system requirements before requesting quotations."
      />
    </>
  );
}
