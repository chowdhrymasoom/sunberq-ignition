import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Home,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AIBrand } from "@/components/AIBrand";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/sunberq-ai")({
  head: () => ({
    meta: [
      { title: "SunBERQ AI — Your Intelligent Solar Advisor" },
      {
        name: "description",
        content:
          "Answer questions progressively and explore personalised residential, commercial, or industrial solar recommendations with SunBERQ AI.",
      },
      { property: "og:title", content: "SunBERQ AI — Your Intelligent Solar Advisor" },
      {
        property: "og:description",
        content:
          "Understand suitable solar configurations, indicative estimates, and your next step towards suitable vendors.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/sunberq-ai" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/sunberq-ai" }],
  }),
  component: SunberqAILanding,
});

const capabilities = [
  {
    icon: MessageSquareText,
    title: "A progressive conversation",
    text: "Start with your segment and answer relevant questions one at a time. Continue naturally in the advisor when you want to clarify or change direction.",
  },
  {
    icon: Sparkles,
    title: "Personalised configurations",
    text: "Explore system size, on-grid, off-grid, hybrid, and storage options in the context of your requirement — with the reasoning explained.",
  },
  {
    icon: ShieldCheck,
    title: "Honest estimate boundaries",
    text: "Costs, savings, payback, and subsidies remain indicative until a professional validates your site and prepares a technical proposal.",
  },
];

function SunberqAILanding() {
  return (
    <>
      <PageHeader
        eyebrow="SunBERQ AI · Intelligent solar advisor"
        title={
          <>
            <AIBrand />
            <br />
            Solar recommendations that begin with listening.
          </>
        }
        description="Tell SunBERQ AI about your property, electricity use, location, and objectives. Get a personalised starting point, understand the assumptions, then connect with suitable solar vendors."
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/quote"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ai px-6 font-semibold text-ai-foreground hover:bg-ai/90 shadow-soft"
          >
            Start AI solar assessment <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/sunberq-ai/chat"
            className="inline-flex h-12 items-center rounded-full border border-ai-border bg-ai-surface px-6 font-semibold text-ai"
          >
            Open the advisor
          </Link>
        </div>
      </PageHeader>
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {capabilities.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-ai-border bg-card p-7 ai-callout"
              >
                <item.icon className="h-7 w-7 text-ai" />
                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ai">
              Built for three segments
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              The questions adapt to your energy world.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Home,
                title: "Residential",
                text: "Location, bills, consumption, sanctioned load, rooftop area, system type, batteries, and subsidy interests.",
                to: "/residential-solar" as const,
              },
              {
                icon: Building2,
                title: "Commercial",
                text: "Consumption, tariff, operating hours, site area, infrastructure, day/night demand, backup, budget, and ROI.",
                to: "/commercial-solar" as const,
              },
              {
                icon: Factory,
                title: "Industrial",
                text: "Demand, sanctioned load, shifts, peaks, space, transformer and grid infrastructure, financing, and storage.",
                to: "/industrial-solar" as const,
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-3xl border border-ai-border bg-card p-7 ai-callout"
              >
                <item.icon className="h-8 w-8 text-ai" />
                <h3 className="mt-5 text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ai">
                  Explore this journey{" "}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ai">
              From answers to action
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              A recommendation you can use, not a black-box answer.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              <AIBrand /> helps you prepare a clearer requirement before you speak to vendors. You
              stay in control of which professionals to contact and which proposal to accept.
            </p>
          </div>
          <ol className="space-y-4">
            {[
              "Identify your residential, commercial, or industrial requirement.",
              "Answer relevant questions and refine your objectives.",
              "Review the recommended configuration and indicative metrics.",
              "Move to district-based vendor discovery and quotation discussions.",
            ].map((item, index) => (
              <li key={item} className="flex gap-4 rounded-2xl border border-border bg-card p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-ai">
                  {index + 1}
                </span>
                <span className="pt-1 text-sm font-medium">{item}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="flex gap-3 rounded-2xl bg-surface-cream p-5 text-sm leading-relaxed">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-ai" />
            <span>
              Your contact details are used for your enquiry and are not sent to the AI model.
              Conversations are temporary and are not saved after you leave.
            </span>
          </p>
        </div>
      </section>
      <MarketplaceCTA title="Let SunBERQ AI help you find your solar starting point." />
    </>
  );
}
