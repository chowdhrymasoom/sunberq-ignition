import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, MapPinned, Network, ShieldCheck, Star } from "lucide-react";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import { PageHeader } from "@/components/PageHeader";
import { VendorSearch } from "@/components/VendorSearch";
import { z } from "zod";

export const Route = createFileRoute("/vendors")({
  validateSearch: z.object({ district: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Find Solar Vendors by District | SunBERQ" },
      {
        name: "description",
        content:
          "Find up to three real solar vendors in your district with direct contact details. Listings are alphabetical; Google review ratings are not available yet.",
      },
      { property: "og:title", content: "Find Solar Vendors by District | SunBERQ" },
      {
        property: "og:description",
        content: "Discover up to three real solar vendors in your district, listed alphabetically.",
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
        eyebrow="Up to 3 per district"
        title="Find solar expertise where you need it."
        description="Search the SunBERQ vendor database by district. See up to three real vendors, listed alphabetically. Google review data is not available yet, so these are not review-ranked recommendations."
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
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Network,
                title: "An established network",
                text: "SunBERQ’s marketplace is built around an existing database of more than 8,000 solar vendor records across India.",
              },
              {
                icon: Star,
                title: "Transparent listings",
                text: "Google ratings are not available yet. Vendors are listed alphabetically, with no invented reviews or rankings.",
              },
              {
                icon: MapPinned,
                title: "A focused local shortlist",
                text: "Every district search returns no more than three vendors, making it easier to begin relevant conversations.",
              },
              {
                icon: ShieldCheck,
                title: "Evidence over badges",
                text: "We never create listings, ratings, review counts, or verification labels. Details appear only when supplied by the source.",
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
