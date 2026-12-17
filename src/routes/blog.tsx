import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Solar Insights — Practical Buying Guides | SunBERQ" },
      {
        name: "description",
        content:
          "Practical solar buying guidance on system types, quotation comparison, site readiness, and the difference between an estimate and a final proposal.",
      },
      { property: "og:title", content: "Solar Insights — Practical Buying Guides | SunBERQ" },
      {
        property: "og:description",
        content: "Clear, independent starting points for an informed solar decision.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Insights,
});
function Insights() {
  return (
    <>
      <PageHeader
        eyebrow="Solar insights"
        title="Useful questions. Better solar decisions."
        description="Independent starting points to help you understand your assessment and review vendor proposals."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Accordion type="single" collapsible className="space-y-4">
            {[
              [
                "Initial estimate or final proposal: what’s the difference?",
                "An initial estimate uses limited inputs and stated assumptions. A final proposal must validate roof suitability, shading, consumption, sanctioned load, electrical infrastructure, grid rules, price, and installation scope. Do not treat a calculator result as a guaranteed saving or installation design.",
              ],
              [
                "What should you compare across vendor quotations?",
                "Compare the complete scope: proposed capacity, generation assumptions, component models and documentation, electrical work, mounting, approvals, timelines, warranties, maintenance, exclusions, taxes, payment terms, and support. A lower headline price can hide a different scope.",
              ],
              [
                "Do you need a battery with solar?",
                "Not automatically. First define the loads that need backup, expected outage duration, and your budget. Grid-connected solar without storage and hybrid solar solve different needs. Ask your vendor to justify storage capacity and explain usable capacity and replacement terms.",
              ],
              [
                "How do you prepare for a technical site assessment?",
                "Keep recent electricity bills, consumption data, tariff details, sanctioned load, roof or land information, operating hours, and any electrical infrastructure documents ready. For businesses and factories, add demand and shift patterns. These facts help professionals validate the initial recommendation.",
              ],
              [
                "How should you approach subsidies and net-metering?",
                "Treat eligibility as a question to verify, not a guarantee. Applicable schemes, documentation, capacity rules, and DISCOM processes can differ by property and location. Check current official requirements with your chosen professional before relying on a subsidy in your purchasing decision.",
              ],
            ].map(([title, text], index) => (
              <AccordionItem
                key={title}
                value={`guide-${index}`}
                className="rounded-lg border border-border bg-card px-6"
              >
                <AccordionTrigger className="py-6 text-left text-lg font-semibold hover:no-underline">
                  {title}
                </AccordionTrigger>
                <AccordionContent className="pb-6 leading-relaxed text-muted-foreground">
                  {text}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <MarketplaceCTA />
    </>
  );
}
