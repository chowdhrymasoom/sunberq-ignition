import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { AIText } from "./AIBrand";

export function MarketplaceCTA({
  title = "Ready to find your way to solar?",
  description = "Tell us what you need, explore a personalised recommendation with SunBERQ AI, and connect with suitable vendors — free for customers for now.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ai-on-dark relative overflow-hidden rounded-[2rem] bg-graphite px-6 py-10 text-graphite-foreground sm:px-12 sm:py-14">
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sunlight">
                Your solar journey
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                <AIText text={title} />
              </h2>
              <p className="mt-4 leading-relaxed text-graphite-foreground/75">
                <AIText text={description} />
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                to="/quote"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5"
              >
                Find My Solar System <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vendors"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-graphite-foreground/25 px-6 font-semibold text-graphite-foreground transition hover:bg-graphite-foreground/10"
              >
                <MapPin className="h-4 w-4" /> Explore Vendors
              </Link>
            </div>
          </div>
          <a
            href="tel:+919719358578"
            className="relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-graphite-foreground/80 hover:text-sunlight"
          >
            <Phone className="h-4 w-4" /> Prefer to talk? +91 97193 58578
          </a>
        </div>
      </div>
    </section>
  );
}
