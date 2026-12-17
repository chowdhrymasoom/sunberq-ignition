import { createFileRoute } from "@tanstack/react-router";
import { Battery, Sun, Zap } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import panelImage from "@/assets/product-panel.jpg";
import inverterImage from "@/assets/product-inverter.jpg";
import batteryImage from "@/assets/product-battery.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Solar Components Explained — Panels, Inverters & Storage | SunBERQ" },
      {
        name: "description",
        content:
          "Understand the solar components to discuss in vendor proposals: panels, inverters, and battery storage. Independent guidance from SunBERQ.",
      },
      { property: "og:title", content: "Solar Components Explained | SunBERQ" },
      {
        property: "og:description",
        content:
          "Learn what to compare in solar panel, inverter, and battery proposals without a manufacturer-first sales pitch.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComponentsPage,
});
function ComponentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solar education"
        title="Understand the system before choosing the components."
        description="SunBERQ does not push a particular panel or inverter. Use these starting points to ask better questions and compare complete vendor proposals."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {[
            {
              icon: Sun,
              title: "Solar panels",
              image: panelImage,
              text: "Panels convert sunlight into electricity. The right choice depends on site constraints, proposed generation, system design, and the complete commercial offer.",
              questions: [
                "What module technology and model are proposed?",
                "What generation assumptions and shading losses were used?",
                "What documentation supports the quoted specifications and warranties?",
              ],
            },
            {
              icon: Zap,
              title: "Solar inverters",
              image: inverterImage,
              text: "The inverter configuration should fit your grid connection, electrical infrastructure, monitoring needs, and whether batteries are part of the system.",
              questions: [
                "Is the system on-grid, hybrid, or off-grid, and why?",
                "Does the inverter match the site’s electrical requirements?",
                "What protection, monitoring, service, and warranty terms are included?",
              ],
            },
            {
              icon: Battery,
              title: "Battery storage",
              image: batteryImage,
              text: "Storage is not necessary for every solar project. Assess the loads, backup duration, outage pattern, safety needs, and total cost before adding batteries.",
              questions: [
                "Which loads and backup duration are being designed for?",
                "What usable capacity and operating assumptions apply?",
                "What safety, replacement, maintenance, and warranty terms are documented?",
              ],
            },
          ].map((item) => (
            <article key={item.title} className="grid items-center gap-8 lg:grid-cols-2">
              <img
                src={item.image}
                alt={`${item.title} illustration`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <div>
                <item.icon className="h-7 w-7 text-primary" />
                <h2 className="mt-4 text-3xl font-bold">{item.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
                <ul className="mt-6 space-y-3">
                  {item.questions.map((question) => (
                    <li key={question} className="border-l-2 border-primary pl-4 text-sm">
                      {question}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <MarketplaceCTA />
    </>
  );
}
