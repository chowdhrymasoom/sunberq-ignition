import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Network, Scale, Sparkles, Users } from "lucide-react";
import { AIBrand } from "@/components/AIBrand";
import { PageHeader } from "@/components/PageHeader";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SunBERQ — India’s Independent Solar Marketplace" },
      {
        name: "description",
        content:
          "SunBERQ is a technology-driven solar marketplace bringing independent guidance, personalised recommendations, and vendor discovery together for India.",
      },
      { property: "og:title", content: "About SunBERQ — India’s Independent Solar Marketplace" },
      {
        property: "og:description",
        content:
          "Making solar simple, transparent, intelligent, and accessible through guidance and vendor connections.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});
function About() {
  return (
    <>
      <PageHeader
        eyebrow="About SunBERQ"
        title="India’s Solar Marketplace."
        description="We’re making going solar simple, transparent, intelligent, and accessible — connecting people with the right knowledge, solutions, and professionals."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Our vision</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              To become India’s largest and most trusted solar marketplace, connecting millions of
              energy consumers with the right solar solutions and vendors.
            </h2>
          </div>
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              SunBERQ is an independent discovery, advisory, recommendation, and vendor-connection
              platform. We are not here to sell a particular panel or inverter.
            </p>
            <p>
              For a homeowner, business, or factory, the first challenge is often knowing what to
              ask. We bring guided assessments, <AIBrand />, and an existing network of 8,000+
              vendor records into one customer journey.
            </p>
            <p>
              Our role is to help you make a more informed decision. Your selected professional
              remains responsible for the technically validated proposal, contractual terms,
              installation, and support.
            </p>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 font-semibold text-primary"
            >
              Explore the customer journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">An ecosystem built on clarity.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Scale,
                title: "Independence",
                text: "The customer’s requirement comes before any particular product or installation pitch.",
              },
              {
                icon: Sparkles,
                title: "Intelligence",
                text: "Progressive questions and explained recommendations help turn uncertainty into a useful starting point.",
              },
              {
                icon: Network,
                title: "Connection",
                text: "A nationwide vendor network gives customers a local place to begin their search.",
              },
              {
                icon: Users,
                title: "Accessibility",
                text: "Our core customer service is free for now, with no consultation or platform charges.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-lg border border-border bg-card p-6">
                <item.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <MarketplaceCTA />
    </>
  );
}
