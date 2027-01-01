import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Home,
  MapPin,
  MessageSquareText,
  Network,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import heroImage from "@/assets/hero-rooftop-light.jpg";
import { AIBrand, AIText } from "@/components/AIBrand";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SunBERQ — India’s Solar Marketplace" },
      {
        name: "description",
        content:
          "Discover the right solar solution for your home, business, or industry. Get intelligent recommendations with <AIBrand /> and connect with solar vendors across India — free for customers for now.",
      },
      { property: "og:title", content: "SunBERQ — India’s Solar Marketplace" },
      {
        property: "og:description",
        content:
          "Personalised solar guidance and district-based vendor discovery for homes, businesses, and industries.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: heroImage, fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SunBERQ",
          description:
            "An independent solar discovery, advisory, recommendation, and vendor-connection platform for India.",
          email: "contact@sunberq.com",
          telephone: "+91 97193 58578",
          address: {
            "@type": "PostalAddress",
            streetAddress: "DPT 808B, F 79-80, 8th Floor, DLF Prime Tower, Okhla",
            addressLocality: "New Delhi",
            addressRegion: "Delhi",
            postalCode: "110020",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

const segments = [
  {
    icon: Home,
    title: "Residential",
    description:
      "Home rooftop options shaped around your bills, sanctioned load, available roof, backup needs, and subsidy questions.",
    to: "/residential-solar" as const,
    link: "Explore home solar",
  },
  {
    icon: Building2,
    title: "Commercial",
    description:
      "Solar discovery for offices, shops, hotels, hospitals, institutions, and warehouses — grounded in operating hours and ROI goals.",
    to: "/commercial-solar" as const,
    link: "Explore business solar",
  },
  {
    icon: Factory,
    title: "Industrial",
    description:
      "Structure factory and large-energy requirements around demand, shifts, infrastructure, space, financing, and storage.",
    to: "/industrial-solar" as const,
    link: "Explore industrial solar",
  },
];

const faqs = [
  {
    q: "Is SunBERQ a solar installer or manufacturer?",
    a: "SunBERQ is an independent solar discovery, advisory, recommendation, and vendor-connection platform. We help you understand your requirement and connect with solar professionals; your chosen vendor handles the technical proposal and installation contract.",
  },
  {
    q: "Does SunBERQ charge customers?",
    a: "No customer consultation fee, platform fee, subscription, or paid recommendation applies for now. The current priority is helping customers discover and use the platform.",
  },
  {
    q: "How does SunBERQ AI create a recommendation?",
    a: "It uses your property type, location, electricity use, site details, backup needs, and objectives to discuss suitable configurations. Initial outputs are indicative estimates, not technically validated installation proposals.",
  },
  {
    q: "Are vendor listings invented or automatically verified?",
    a: "No. Listings come from the SunBERQ vendor database. Each district shows at most three real vendors alphabetically. Google review data is not available yet. We do not substitute sample vendors or add verification labels that the source data does not support.",
  },
  {
    q: "Can I compare vendor quotations?",
    a: "You can use your assessment to request more relevant quotations and compare scope, design, components, timelines, warranties, and terms. Side-by-side marketplace comparison tools are part of the planned expansion.",
  },
];

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/70 shadow-soft">
              <Sun className="h-3.5 w-3.5 text-primary" /> SunBERQ · India’s Solar Marketplace
            </div>
            <h1 className="mt-7 max-w-3xl text-[2.75rem] font-bold leading-[1.03] tracking-normal sm:text-6xl lg:text-7xl">
              India’s Solar Journey <span className="text-primary">Starts Here.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Discover the right solar solution for your home, business, or industry. Get
              intelligent recommendations with <AIBrand /> and connect with trusted solar vendors
              across India — completely free for customers for now.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/quote"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5"
              >
                Find My Solar System <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vendors"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 font-semibold text-foreground shadow-soft transition hover:border-primary/40"
              >
                <MapPin className="h-4 w-4 text-primary" /> Explore Solar Vendors
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Independent guidance
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 8,000+ vendor records
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> ₹0 customer fee for now
              </span>
            </div>
          </div>
          <div className="relative lg:pl-6">
            <img
              src={heroImage}
              alt="Indian home with a rooftop solar installation"
              width={1536}
              height={1280}
              fetchPriority="high"
              className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-elevated"
            />
            <div className="absolute -bottom-6 left-4 right-4 rounded-3xl border border-ai-border bg-ai-surface/95 p-5 ai-callout backdrop-blur sm:-left-6 sm:left-auto sm:right-6 sm:w-[350px]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ai/10">
                  <Sparkles className="h-5 w-5 text-ai" />
                </div>
                <div>
                  <p className="font-bold">
                    <AIBrand />
                  </p>
                  <p className="text-xs text-muted-foreground">Your intelligent solar advisor</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-medium">
                <span className="rounded-lg bg-surface px-2 py-2">1. Assess</span>
                <span className="rounded-lg bg-surface px-2 py-2">2. Recommend</span>
                <span className="rounded-lg bg-surface px-2 py-2">3. Connect</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {[
            ["8,000+", "existing solar vendor records"],
            ["3", "customer segments, one guided platform"],
            ["₹0", "customer fees for now"],
          ].map(([value, label]) => (
            <div key={label} className="py-7 text-center sm:py-8">
              <p className="font-display text-3xl font-bold text-primary">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Solar for every scale
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
              Start with your world. We’ll help with the solar.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Each journey asks different questions because a home, a business, and a factory do not
              need the same answer.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {segments.map((segment) => (
              <article
                key={segment.title}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition hover:-translate-y-1 hover:border-primary/35"
              >
                <segment.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-6 text-2xl font-bold">{segment.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {segment.description}
                </p>
                <Link
                  to={segment.to}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  {segment.link}{" "}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-feature ai-on-dark py-20 text-graphite-foreground sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-graphite-foreground/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-sunlight">
              <Sparkles className="h-4 w-4" /> Core to the marketplace
            </div>
            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">
              Meet <AIBrand />.
              <br />
              Clarity before commitment.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-graphite-foreground/70">
              A conversational solar advisor that learns about your requirement progressively,
              explains the reasoning, and helps you prepare for better vendor conversations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ai-glow px-6 font-semibold text-graphite"
              >
                Start my assessment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/sunberq-ai"
                className="inline-flex h-12 items-center rounded-full border border-graphite-foreground/25 px-6 font-semibold"
              >
                How the AI works
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                icon: MessageSquareText,
                title: "Progressive questions",
                text: "One focused question at a time, plus natural-language conversation when you want to explore.",
              },
              {
                icon: Scale,
                title: "Explained trade-offs",
                text: "Understand system size, configuration, storage, indicative costs, savings, and assumptions.",
              },
              {
                icon: ShieldCheck,
                title: "No false certainty",
                text: "Initial estimates stay clearly separate from a vendor’s technically validated proposal.",
              },
              {
                icon: Network,
                title: "A path to vendors",
                text: "Carry a clearer requirement into district-based discovery and quotation conversations.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-graphite-foreground/12 bg-graphite-foreground/[0.04] p-5"
              >
                <item.icon className="h-6 w-6 text-sunlight" />
                <h3 className="mt-4 font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite-foreground/65">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                How SunBERQ works
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
                From “where do I begin?” to a brief worth quoting.
              </h2>
              <Link
                to="/how-it-works"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"
              >
                See the complete journey <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {[
                [
                  "01",
                  "Share your requirement",
                  "Property, energy use, location, objectives, and constraints.",
                ],
                [
                  "02",
                  "Get a guided recommendation",
                  "System options and indicative metrics with clear assumptions.",
                ],
                [
                  "03",
                  "Discover vendors",
                  "Search the existing network by district and project context.",
                ],
                [
                  "04",
                  "Compare and choose",
                  "Request quotations, review the complete proposals, and decide.",
                ],
              ].map(([number, title, text]) => (
                <li key={number} className="rounded-3xl border border-border bg-card p-6">
                  <span className="text-sm font-bold text-primary">{number}</span>
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Vendor discovery
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
              A nationwide network. A local place to start.
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Search the existing SunBERQ vendor directory by district. Real source data only — no
              sample listings, made-up ratings, or unsupported verification badges.
            </p>
            <Link
              to="/vendors"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground"
            >
              <Search className="h-4 w-4" /> Search by district
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Independent", "Explore options without a manufacturer-first pitch."],
              ["Transparent", "See estimates and assumptions for what they are."],
              ["Convenient", "Move from learning to vendor discovery in one journey."],
              ["Accessible", "Use the core customer experience free for now."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-5">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Common questions
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
              A marketplace should make things clearer.
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${index}`}
                className="rounded-2xl border border-border bg-card px-5"
              >
                <AccordionTrigger className="py-5 text-left font-semibold hover:no-underline">
                  <AIText text={faq.q} />
                </AccordionTrigger>
                <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <MarketplaceCTA title="Tell us what you need. Let’s make solar simpler." />
    </>
  );
}
