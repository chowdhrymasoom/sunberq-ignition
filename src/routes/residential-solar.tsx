import { createFileRoute } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { SegmentPage } from "@/components/SegmentPage";
import heroImage from "@/assets/gallery-residential.jpg";

export const Route = createFileRoute("/residential-solar")({
  head: () => ({
    meta: [
      { title: "Residential Solar Guidance for Your Home | SunBERQ" },
      {
        name: "description",
        content:
          "Explore on-grid, off-grid, and hybrid home solar with personalised guidance from SunBERQ AI and connections to local solar vendors.",
      },
      { property: "og:title", content: "Residential Solar Guidance | SunBERQ" },
      {
        property: "og:description",
        content:
          "Understand home solar options, likely system size, storage, costs, and savings before comparing vendors.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/residential-solar" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/residential-solar" }],
  }),
  component: () => (
    <SegmentPage
      content={{
        eyebrow: "Residential solar",
        title: "Home solar that begins with your life, not a sales pitch.",
        description:
          "Understand your electricity use, rooftop, backup needs, and subsidy questions before speaking to solar vendors.",
        icon: Home,
        image: heroImage,
        imageAlt: "Rooftop solar panels on a residential property",
        audience: "For independent houses, apartments, villas, and residential properties.",
        considerations: [
          {
            title: "Your actual consumption",
            description:
              "Monthly bills, units consumed, tariff, and sanctioned load help frame a sensible starting size.",
          },
          {
            title: "Your usable rooftop",
            description:
              "Available area, shading, structure, access, and ownership affect what can technically be installed.",
          },
          {
            title: "Your backup priorities",
            description:
              "Choose between lower-cost grid-tied solar and hybrid or off-grid options based on the loads you want during outages.",
          },
        ],
        configurations: [
          {
            title: "On-grid solar",
            description:
              "Connected to the electricity grid and commonly considered where reducing daytime grid consumption is the main objective. Net-metering depends on local rules.",
          },
          {
            title: "Hybrid solar",
            description:
              "Combines grid-connected solar with batteries for selected backup needs. Battery sizing should follow your essential loads and outage expectations.",
          },
          {
            title: "Off-grid solar",
            description:
              "Designed for independence from the grid where appropriate, with generation and storage sized carefully for daily and seasonal use.",
          },
        ],
        questions: [
          "Which state and city is your home in?",
          "What is your average monthly bill and consumption?",
          "What is your sanctioned load?",
          "How much suitable rooftop area is available?",
          "Do you want on-grid, off-grid, or hybrid solar?",
          "Do you need battery backup or subsidy guidance?",
        ],
      }}
    />
  ),
});
