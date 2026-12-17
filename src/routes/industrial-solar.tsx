import { createFileRoute } from "@tanstack/react-router";
import { Factory } from "lucide-react";
import { SegmentPage } from "@/components/SegmentPage";
import heroImage from "@/assets/gallery-industrial.jpg";

export const Route = createFileRoute("/industrial-solar")({
  head: () => ({
    meta: [
      { title: "Industrial Solar Assessment & Vendor Discovery | SunBERQ" },
      {
        name: "description",
        content:
          "Explore industrial solar for factories and large energy users around demand, shifts, infrastructure, space, financing, and storage requirements.",
      },
      { property: "og:title", content: "Industrial Solar Assessment | SunBERQ" },
      {
        property: "og:description",
        content:
          "Structure your industrial solar requirement before seeking technically validated vendor proposals.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/industrial-solar" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/industrial-solar" }],
  }),
  component: () => (
    <SegmentPage
      content={{
        eyebrow: "Industrial solar",
        title: "Start industrial solar with the right technical questions.",
        description:
          "Capture your demand, shifts, infrastructure, space, and investment preferences so vendors can respond with relevant proposals.",
        icon: Factory,
        image: heroImage,
        imageAlt: "Large solar installation for an industrial facility",
        audience:
          "For factories, manufacturing plants, industrial facilities, and large energy consumers.",
        considerations: [
          {
            title: "Demand and load profile",
            description:
              "Consumption, maximum demand, sanctioned load, tariff category, peak demand, and operating shifts all matter.",
          },
          {
            title: "Infrastructure and space",
            description:
              "Rooftop or ground space, transformer capacity, electrical systems, and grid connectivity require technical review.",
          },
          {
            title: "Commercial structure",
            description:
              "CAPEX or alternative financing preferences and storage requirements shape which proposals are relevant.",
          },
        ],
        configurations: [
          {
            title: "Industrial rooftop solar",
            description:
              "A site-specific configuration evaluated around structural suitability, demand profile, electrical integration, and applicable grid rules.",
          },
          {
            title: "Ground-mounted solar",
            description:
              "Considered where suitable land and grid connectivity exist, with generation and consumption requirements assessed together.",
          },
          {
            title: "Solar and energy storage",
            description:
              "Evaluated for defined operational objectives rather than assumed by default; storage needs require a detailed load and outage analysis.",
          },
        ],
        questions: [
          "What are your consumption, maximum demand, and sanctioned load?",
          "What tariff and tariff category apply?",
          "How many operating shifts do you run?",
          "When does peak demand occur?",
          "What rooftop or ground-mounted space is available?",
          "What transformer, grid, financing, and storage requirements apply?",
        ],
      }}
    />
  ),
});
