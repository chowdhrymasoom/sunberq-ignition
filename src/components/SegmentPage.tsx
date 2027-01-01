import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ClipboardCheck, MessageSquareText } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AIBrand } from "./AIBrand";
import { MarketplaceCTA } from "@/components/MarketplaceCTA";
import { PageHeader } from "@/components/PageHeader";

export type SegmentContent = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  audience: string;
  considerations: { title: string; description: string }[];
  configurations: { title: string; description: string }[];
  questions: string[];
};

export function SegmentPage({ content }: { content: SegmentContent }) {
  const Icon = content.icon;
  return (
    <>
      <PageHeader eyebrow={content.eyebrow} title={content.title} description={content.description}>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/quote"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-soft"
          >
            Start my assessment <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/vendors"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 font-semibold text-foreground"
          >
            Find solar vendors
          </Link>
        </div>
      </PageHeader>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative">
            <img
              src={content.image}
              alt={content.imageAlt}
              width={1280}
              height={960}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-elevated"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-border bg-card/95 p-5 shadow-soft backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm">
              <Icon className="h-6 w-6 text-primary" />
              <p className="mt-3 font-semibold">{content.audience}</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              A recommendation built around you
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Start with the property and energy need — not a product.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              SunBERQ helps you understand the requirements that shape a suitable system. A final
              installation proposal still needs technical validation by your chosen professional.
            </p>
            <div className="mt-8 space-y-4">
              {content.considerations.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Explore configurations
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Different needs call for different systems.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {content.configurations.map((item, index) => (
              <article
                key={item.title}
                className="rounded-3xl border border-border bg-card p-7 shadow-soft"
              >
                <span className="text-sm font-bold text-primary">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <MessageSquareText className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-3xl font-bold">
              What <AIBrand /> will ask
            </h2>
            <p className="mt-3 text-muted-foreground">
              One step at a time, with room for natural-language answers in the advisor.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {content.questions.map((question, index) => (
              <li
                key={question}
                className="flex gap-3 rounded-2xl border border-border bg-card p-4 text-sm"
              >
                <ClipboardCheck className="h-5 w-5 shrink-0 text-primary" />
                <span>
                  <strong className="mr-1">{index + 1}.</strong>
                  {question}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <MarketplaceCTA
        title={`Find the right solar path for your ${content.eyebrow.toLowerCase()}.`}
      />
    </>
  );
}
