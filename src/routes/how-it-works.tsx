import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AIText } from "@/components/AIBrand";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How SunBERQ Works — From Solar Questions to Vendors" },
      {
        name: "description",
        content:
          "Tell SunBERQ your requirements, get personalised solar guidance, discover vendors, compare quotations, and choose your preferred professional.",
      },
      { property: "og:title", content: "How SunBERQ Works" },
      {
        property: "og:description",
        content: "A clear path from your energy requirements to the right solar vendor.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/how-it-works" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorks,
});

const steps = [
  [
    "Tell us your requirements",
    "Answer one question at a time about your property, electricity use, location, budget, and backup needs.",
  ],
  [
    "Get personalised recommendations",
    "SunBERQ AI uses your answers to explain suitable system sizes and configurations, with assumptions clearly labelled.",
  ],
  [
    "Discover suitable vendors",
    "Search the existing vendor network by district and explore professionals serving your project location.",
  ],
  [
    "Compare quotations",
    "Request detailed proposals and compare system design, components, scope, timelines, warranties, and commercial terms.",
  ],
  [
    "Choose your preferred vendor",
    "Make an informed choice based on the complete proposal — not a sponsored ranking or a one-size-fits-all product.",
  ],
  [
    "Move forward with your project",
    "Work directly with your chosen professional on technical validation, contracts, installation, and ongoing support.",
  ],
] as const;

function HowItWorks() {
  return (
    <>
      <PageHeader
        eyebrow="How SunBERQ works"
        title="A clearer path from questions to solar."
        description="SunBERQ brings guidance and vendor discovery together, while leaving the final technical and purchasing decision in your hands."
      >
        <Link
          to="/quote"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground"
        >
          Start my assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="space-y-5">
            {steps.map(([title, description], index) => (
              <li
                key={title}
                className="grid gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft sm:grid-cols-[70px_1fr] sm:p-8"
              >
                <span className="font-display text-3xl font-bold text-primary/40">
                  0{index + 1}
                </span>
                <div>
                  <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    <AIText text={description} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-2xl bg-surface-cream p-6">
            <p className="flex gap-3 text-sm leading-relaxed">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
              <span>
                <strong>Good to know:</strong> SunBERQ’s initial estimates are indicative. Your
                selected vendor must validate the site, electrical infrastructure, final design,
                price, savings, and applicable policies before installation.
              </span>
            </p>
          </div>
        </div>
      </section>
      <MarketplaceCTA />
    </>
  );
}
