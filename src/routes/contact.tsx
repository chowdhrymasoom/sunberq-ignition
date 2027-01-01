import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Mail, MessageCircle, Phone } from "lucide-react";
import { AIBrand } from "@/components/AIBrand";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SunBERQ — Solar Marketplace Support" },
      {
        name: "description",
        content:
          "Contact SunBERQ at +91 97193 58578 or contact@sunberq.com for solar guidance, vendor discovery, and marketplace enquiries.",
      },
      { property: "og:title", content: "Contact SunBERQ — Solar Marketplace Support" },
      {
        property: "og:description",
        content: "Speak to SunBERQ about your solar requirement or marketplace enquiry.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact SunBERQ"
        title="Your solar questions are welcome."
        description="Talk to us about your requirement, vendor discovery, or the SunBERQ marketplace."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Phone,
                title: "Call SunBERQ",
                text: "+91 97193 58578",
                href: "tel:+919719358578",
              },
              {
                icon: Mail,
                title: "Email SunBERQ",
                text: "contact@sunberq.com",
                href: "mailto:contact@sunberq.com",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp",
                text: "Start a conversation",
                href: "https://wa.me/919719358578",
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="rounded-lg border border-border bg-card p-7 shadow-soft hover:border-primary"
              >
                <item.icon className="h-7 w-7 text-primary" />
                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                <p className="mt-2 break-words text-sm text-muted-foreground">{item.text}</p>
              </a>
            ))}
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <Building2 className="h-7 w-7 text-primary" />
              <h2 className="mt-4 text-2xl font-bold">Corporate Office</h2>
              <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                DPT 808B, F 79-80, 8th Floor, DLF Prime Tower, Okhla, New Delhi 110020
              </p>
              <h3 className="mt-8 text-xl font-bold">Ready to share your requirement?</h3>
              <p className="mt-3 text-muted-foreground">
                Use our guided assessment to submit your enquiry and explore your options with
                <AIBrand />.
              </p>
              <Button asChild className="mt-5">
                <Link to="/quote">Start my solar assessment</Link>
              </Button>
            </div>
            <iframe
              title="SunBERQ corporate office — DLF Prime Tower, Okhla, New Delhi"
              src="https://www.google.com/maps?q=DLF+Prime+Tower,+Okhla,+New+Delhi+110020&output=embed"
              loading="lazy"
              className="aspect-video w-full rounded-lg border border-border"
            />
          </div>
        </div>
      </section>
    </>
  );
}
