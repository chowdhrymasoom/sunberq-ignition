import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const DIRECTORY_URL = "https://vendors.sunberq.com";

type Vendor = {
  id: string | number;
  firm_name: string;
  vendor_code: string | null;
  mobile_number: string | null;
  email: string | null;
  address: string | null;
  approved_date: string | null;
};

export function VendorSearch({
  district,
  onDistrictChange,
}: {
  district: string;
  onDistrictChange: (value: string) => void;
}) {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function search(event: React.FormEvent) {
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
      if (!response.ok || !Array.isArray(data.vendors))
        throw new Error(data.error || "Vendor search unavailable");
      setVendors(data.vendors);
      onDistrictChange(data.district ?? cleanDistrict);
      setStatus("success");
    } catch {
      setVendors([]);
      setMessage(
        "The live directory could not return vendors right now. No listings have been substituted.",
      );
      setStatus("error");
    }
  }

  return (
    <div>
      <form
        onSubmit={search}
        className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-6"
      >
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="vendor-district" className="text-sm font-semibold">
              District
            </label>
            <div className="mt-2 flex h-13 items-center gap-3 rounded-xl border border-input bg-background px-4 focus-within:ring-2 focus-within:ring-primary">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <input
                id="vendor-district"
                value={district}
                onChange={(event) => onDistrictChange(event.target.value)}
                placeholder="Enter your district, e.g. Lucknow"
                autoComplete="address-level2"
                className="h-full min-w-0 flex-1 bg-transparent outline-none"
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={status === "loading"}
            className="mt-auto inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-7 font-semibold text-primary-foreground shadow-soft disabled:opacity-60"
          >
            <Search className="h-4 w-4" /> {status === "loading" ? "Searching…" : "Search vendors"}
          </Button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Search uses the existing SunBERQ directory. District suggestions are unavailable while its
          public district loader is failing; you can still enter a district directly.
        </p>
      </form>

      <div className="mt-8" aria-live="polite" aria-busy={status === "loading"}>
        {status === "error" && (
          <div
            className="rounded-3xl border border-destructive/25 bg-destructive/5 p-6 sm:p-8"
            role="alert"
          >
            <ShieldAlert className="h-7 w-7 text-destructive" />
            <h2 className="mt-4 text-xl font-bold">We can’t show live vendor listings yet.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {message}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={DIRECTORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold"
              >
                Open live directory <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919719358578"
                className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" /> Call for help
              </a>
            </div>
          </div>
        )}

        {status === "success" && vendors.length === 0 && (
          <div className="rounded-3xl border border-border bg-surface p-8 text-center">
            <MapPin className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-4 text-xl font-bold">No vendors returned for {district}.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another district or contact SunBERQ for help with your requirement.
            </p>
          </div>
        )}

        {status === "success" && vendors.length > 0 && (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Live directory results
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  {vendors.length} {vendors.length === 1 ? "vendor" : "vendors"} in {district}
                </h2>
              </div>
              <p className="text-xs text-muted-foreground">
                Details shown exactly as returned by the directory.
              </p>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {vendors.map((vendor) => (
                <article
                  key={vendor.id}
                  className="rounded-3xl border border-border bg-card p-6 shadow-soft"
                >
                  <Building2 className="h-6 w-6 text-primary" />
                  <h3 className="mt-4 text-xl font-bold">{vendor.firm_name}</h3>
                  {vendor.vendor_code && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Vendor code: {vendor.vendor_code}
                    </p>
                  )}
                  <div className="mt-5 space-y-3 text-sm">
                    {vendor.address && (
                      <p className="flex gap-2 text-muted-foreground">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {vendor.address}
                      </p>
                    )}
                    {vendor.mobile_number && (
                      <a
                        href={`tel:${vendor.mobile_number.replace(/[^+\d]/g, "")}`}
                        className="flex min-w-0 gap-2 break-all font-medium hover:text-primary"
                      >
                        <Phone className="h-4 w-4 text-primary" />
                        {vendor.mobile_number}
                      </a>
                    )}
                    {vendor.email && (
                      <a
                        href={`mailto:${vendor.email}`}
                        className="flex min-w-0 gap-2 break-all font-medium hover:text-primary"
                      >
                        <Mail className="h-4 w-4 text-primary" />
                        {vendor.email}
                      </a>
                    )}
                    {vendor.approved_date && (
                      <p className="flex gap-2 text-muted-foreground">
                        <CalendarDays className="h-4 w-4 text-primary" />
                        Approval date listed: {vendor.approved_date}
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
