import { createFileRoute } from "@tanstack/react-router";
import { Mail, Network, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dealers")({
  head: () => ({
    meta: [
      { title: "Solar Vendor & Partner Enquiries | SunBERQ" },
      {
        name: "description",
        content:
          "Contact SunBERQ about participating in its independent solar marketplace and vendor network.",
      },
      { property: "og:title", content: "Solar Vendor & Partner Enquiries | SunBERQ" },
      {
        property: "og:description",
        content: "Connect with SunBERQ about the solar marketplace vendor network.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Partners,
});
function Partners() {
  return (
    <>
      <PageHeader
        eyebrow="Vendor & partner enquiries"
        title="Help build India’s solar ecosystem."
        description="SunBERQ connects energy consumers with solar guidance and relevant professionals. Contact us about participating in the marketplace."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Network className="h-9 w-9 text-primary" />
          <h2 className="mt-5 text-3xl font-bold">
            For installers, EPCs, and solar professionals.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Tell us your company name, service locations, project specialisations, and relevant
            credentials. Participation, approval, and listing details must be confirmed by SunBERQ —
            contacting us does not automatically create a verified listing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="mailto:contact@sunberq.com?subject=SunBERQ%20vendor%20network%20enquiry">
                <Mail className="h-4 w-4" /> Email partner enquiry
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="tel:+919719358578">
                <Phone className="h-4 w-4" /> +91 97193 58578
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
