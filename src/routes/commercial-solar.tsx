import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";
import { SegmentPage } from "@/components/SegmentPage";
import heroImage from "@/assets/gallery-rooftop.jpg";

export const Route = createFileRoute("/commercial-solar")({
  head: () => ({
    meta: [
      { title: "Commercial Solar Guidance for Businesses | SunBERQ" },
      {
        name: "description",
        content:
          "Assess commercial solar for offices, shops, hotels, hospitals, institutions, and warehouses with SunBERQ AI and suitable solar vendors.",
      },
      { property: "og:title", content: "Commercial Solar Guidance | SunBERQ" },
      {
        property: "og:description",
        content:
          "Explore business solar around consumption, tariffs, operating hours, infrastructure, and return expectations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/commercial-solar" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/commercial-solar" }],
  }),
  component: () => (
    <SegmentPage
      content={{
        eyebrow: "Commercial solar",
        title: "A business solar decision built on operating reality.",
        description:
          "Bring together consumption, tariffs, working hours, available space, and investment goals before comparing commercial solar proposals.",
        icon: Building2,
        image: heroImage,
        imageAlt: "Solar panels installed on a commercial rooftop",
        audience: "For offices, retail, hospitality, healthcare, education, and warehouses.",
        considerations: [
          {
            title: "Daytime energy profile",
            description:
              "Operating hours and daytime-versus-night consumption influence how much solar can be used directly.",
          },
          {
            title: "Site and electrical readiness",
            description:
              "Roof or installation area, existing infrastructure, and grid connection shape the technical proposal.",
          },
          {
            title: "Investment expectations",
            description:
              "Budget, backup requirements, and return expectations help define the options worth comparing.",
          },
        ],
        configurations: [
          {
            title: "Grid-connected rooftop",
            description:
              "Designed around daytime consumption and local grid rules, subject to a professional load and site assessment.",
          },
          {
            title: "Solar with storage",
            description:
              "For selected backup, resilience, or energy-shifting needs. The business case depends on load patterns and storage requirements.",
          },
          {
            title: "Multi-site assessment",
            description:
              "A consistent discovery process for businesses evaluating several buildings, while keeping each site’s constraints visible.",
          },
        ],
        questions: [
          "What is your monthly consumption and tariff?",
          "What are your operating hours?",
          "How much rooftop or installation area is available?",
          "What electrical infrastructure is already present?",
          "How is energy used during the day and night?",
          "What are your backup, budget, and ROI priorities?",
        ],
      }}
    />
  ),
});
