import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  Star,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { rankVendors, type Vendor } from "@/lib/vendor-ranking";

export function VendorSearch({
  district,
  onDistrictChange,
}: {
  district: string;
  onDistrictChange: (value: string) => void;
}) {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [resultDistrict, setResultDistrict] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => setHydrated(true), []);

  async function search(event: FormEvent) {
    event.preventDefault();
    const cleanDistrict = district.trim();
    if (cleanDistrict.length < 2) {
      setMessage("Enter a district name using at least 2 characters.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/vendors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ district: cleanDistrict }),
      });
      const data = (await response.json()) as {
        vendors?: Vendor[];
        district?: string;
        error?: string;
      };
      if (!response.ok || !Array.isArray(data.vendors)) {
        throw new Error(data.error || "Vendor search is unavailable right now.");
      }

      setVendors(rankVendors(data.vendors));
      setResultDistrict(data.district ?? cleanDistrict);
      onDistrictChange(data.district ?? cleanDistrict);
      setStatus("success");
    } catch (error) {
      setVendors([]);
      setResultDistrict("");
      setMessage(
        error instanceof Error
          ? error.message
          : "The vendor directory could not return listings right now. Please try again.",
      );
      setStatus("error");
    }
  }

  return (
    <div data-testid="vendor-search" data-hydrated={hydrated ? "true" : undefined}>
      <form
        onSubmit={search}
        className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-6"
      >
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="vendor-district" className="text-sm font-semibold">
              Your district
            </label>
            <div className="mt-2 flex h-13 items-center gap-3 rounded-xl border border-input bg-background px-4 focus-within:ring-2 focus-within:ring-primary">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <input
                id="vendor-district"
                value={district}
                onChange={(event) => onDistrictChange(event.target.value)}
                placeholder="Enter your district, e.g. Lucknow"
                autoComplete="address-level2"
                className="h-full min-w-0 flex-1 bg-transparent outline-hidden"
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={status === "loading"}
            className="mt-auto inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-7 font-semibold text-primary-foreground shadow-soft disabled:opacity-60"
          >
            <Search className="h-4 w-4" />
            {status === "loading" ? "Finding vendors…" : "Find up to 3 vendors"}
          </Button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          We show a maximum of three real vendors per district. Without Google review data, listings
          are alphabetical and are not review-ranked.
        </p>
      </form>

      <div className="mt-8" aria-live="polite" aria-busy={status === "loading"}>
        {status === "error" && (
          <div
            className="rounded-3xl border border-destructive/25 bg-destructive/5 p-6 sm:p-8"
            role="alert"
          >
            <ShieldAlert className="h-7 w-7 text-destructive" />
            <h2 className="mt-4 text-xl font-bold">We can’t show vendor listings right now.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {message}
            </p>
            <a
              href="tel:+919719358578"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold"
            >
              <Phone className="h-4 w-4 text-primary" /> Call +91 97193 58578
            </a>
          </div>
        )}

        {status === "success" && vendors.length === 0 && (
          <div className="rounded-3xl border border-border bg-surface p-8 text-center">
            <MapPin className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-4 text-xl font-bold">No vendors found for {resultDistrict}.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Check the district spelling, try another district, or call SunBERQ for help.
            </p>
          </div>
        )}

        {status === "success" && vendors.length > 0 && (
          <div data-testid="vendor-results">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {vendors.some((vendor) => vendor.googleRating !== null) ? "Top" : "Showing"}{" "}
                  {vendors.length} in {resultDistrict}
                </p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  {vendors.some((vendor) => vendor.googleRating !== null)
                    ? "Highest-rated solar vendors near you."
                    : "Solar vendors near you."}
                </h2>
              </div>
              {vendors.some((vendor) => vendor.googleRating !== null) && (
                <div className="hidden items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-medium text-muted-foreground sm:flex">
                  <Star className="h-4 w-4 fill-sunlight text-sunlight" /> Google ranked
                </div>
              )}
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {vendors.some((vendor) => vendor.googleRating !== null)
                ? "Highest Google rating first, with review count used to break ties. Ratings and review counts are shown only when supplied by the vendor database."
                : "Google ratings are not available in the vendor source. These are real directory listings shown alphabetically, not a Google-reviewed top-three ranking."}
            </p>

            <div className="mt-7 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
              {vendors.map((vendor, index) => (
                <article
                  key={vendor.id}
                  data-testid="vendor-card"
                  className="relative flex min-w-0 flex-col rounded-3xl border border-border bg-card p-6 shadow-soft"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className="rounded-full bg-graphite px-3 py-1 text-xs font-bold text-graphite-foreground">
                      #{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 break-words text-xl font-bold leading-snug">
                    {vendor.firmName}
                  </h3>
                  {vendor.vendorCode && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Vendor code: {vendor.vendorCode}
                    </p>
                  )}

                  <div className="mt-5 rounded-2xl bg-surface p-4">
                    {vendor.googleRating === null ? (
                      <p className="text-sm font-medium text-muted-foreground">
                        No Google rating listed
                      </p>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 shrink-0 fill-sunlight text-sunlight" />
                        <span className="text-2xl font-bold">{vendor.googleRating.toFixed(1)}</span>
                        <span className="text-xs text-muted-foreground">out of 5</span>
                      </div>
                    )}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {vendor.googleReviewCount === null
                        ? "Google review count not listed"
                        : `${vendor.googleReviewCount.toLocaleString("en-IN")} Google ${
                            vendor.googleReviewCount === 1 ? "review" : "reviews"
                          }`}
                    </p>
                    {vendor.googleMapsUrl && (
                      <a
                        href={vendor.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        View on Google <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="mt-5 flex-1 space-y-3 text-sm">
                    {(vendor.district || vendor.address) && (
                      <p className="flex gap-2 text-muted-foreground">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="min-w-0 break-words">
                          {vendor.address || vendor.district}
                        </span>
                      </p>
                    )}
                    {vendor.mobileNumber && (
                      <a
                        href={`tel:${vendor.mobileNumber.replace(/[^+\d]/g, "")}`}
                        className="flex min-w-0 gap-2 break-all font-medium hover:text-primary"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-primary" />
                        {vendor.mobileNumber}
                      </a>
                    )}
                    {vendor.email && (
                      <a
                        href={`mailto:${vendor.email}`}
                        className="flex min-w-0 gap-2 break-all font-medium hover:text-primary"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-primary" />
                        {vendor.email}
                      </a>
                    )}
                    {vendor.approvedDate && (
                      <p className="flex gap-2 text-xs text-muted-foreground">
                        <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
                        Approval date listed: {vendor.approvedDate}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
