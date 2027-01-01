import { createFileRoute, Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home as HomeIcon,
  Building2,
  Factory,
  Sprout,
  Phone,
  IndianRupee,
  Sun,
  Battery,
  MapPin,
  User,
} from "lucide-react";
import { AIText } from "@/components/AIBrand";
import { Logo } from "@/components/Logo";
import { quoteContextSchema } from "@/lib/sunberq-ai-context";
import { buildEstimate, type PropertyType } from "@/lib/solar-estimate";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Get Your Free Solar Estimate — 2 Minutes | SunBERQ" },
      {
        name: "description",
        content:
          "Answer a few quick questions and get an instant solar estimate — illustrative system size, subsidy, savings and payback with stated assumptions. Free, no obligation.",
      },
      { property: "og:title", content: "Get Your Free Solar Estimate — SunBERQ" },
      {
        property: "og:description",
        content: "Instant system size, subsidy and payback estimate in under 2 minutes.",
      },
      { property: "og:url", content: "/quote" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/quote" }],
  }),
  component: Quote,
});

const PHONE = "+91 97193 58578";
const PHONE_HREF = "tel:+919719358578";

// ---- Wizard content ----
const propertyOptions = [
  { key: "Residential" as const, icon: HomeIcon, label: "Home", desc: "House, villa or apartment" },
  {
    key: "Commercial" as const,
    icon: Building2,
    label: "Business",
    desc: "Office, retail or warehouse",
  },
  {
    key: "Industrial" as const,
    icon: Factory,
    label: "Factory",
    desc: "Manufacturing or processing",
  },
  {
    key: "Agriculture" as const,
    icon: Sprout,
    label: "Farm",
    desc: "Solar pumps, farm-edge power",
  },
];

const billRanges = [
  { label: "Under ₹1,000", mid: 700 },
  { label: "₹1,000 – ₹2,000", mid: 1500 },
  { label: "₹2,000 – ₹4,000", mid: 3000 },
  { label: "₹4,000 – ₹8,000", mid: 6000 },
  { label: "Over ₹8,000", mid: 12000 },
  { label: "I'm not sure", mid: null },
];

function Quote() {
  const navigate = useNavigate({ from: "/quote" });
  const location = useLocation();
  const [step, setStep] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const [propertyType, setPropertyType] = useState<PropertyType | null>(null);
  const [owns, setOwns] = useState<string | null>(null);
  const [billMid, setBillMid] = useState<number | null>(null);
  const [pincode, setPincode] = useState("");
  const [backup, setBackup] = useState("Critical loads only");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const advance = useRef<number | null>(null);
  useEffect(() => {
    const parsed = quoteContextSchema.safeParse(Reflect.get(location.state, "quoteContext"));
    if (!parsed.success) return;
    const saved = parsed.data;
    setPropertyType(saved.propertyType);
    setOwns(saved.owns);
    setBillMid(saved.billRupees);
    setPincode(saved.pincode);
    setBackup(saved.backup ?? "No backup");
  }, [location.state]);

  useEffect(
    () => () => {
      if (advance.current) window.clearTimeout(advance.current);
    },
    [],
  );

  // Flow: 0 property · 1 ownership (home only) · 2 backup · 3 bill · 4 location · 5 contact
  const flowLength = propertyType === "Residential" ? 6 : 5;
  const billIndex = propertyType === "Residential" ? 3 : 2;
  const contactIndex = flowLength - 1;

  const estimate = useMemo(
    () => (billMid ? buildEstimate(billMid, propertyType ?? "Residential", backup) : null),
    [billMid, propertyType, backup],
  );

  function goNext() {
    setStep((s) => Math.min(s + 1, contactIndex));
  }
  function goBack() {
    setStep((s) => Math.max(0, s - 1));
  }

  function pickAndAdvance<T>(setter: (v: T) => void, value: T, delay = 280) {
    setter(value);
    if (advance.current) window.clearTimeout(advance.current);
    advance.current = window.setTimeout(goNext, delay);
  }

  async function submitContact(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const parsedContext = quoteContextSchema.safeParse({
      propertyType,
      owns,
      billRupees: billMid,
      pincode: pincode.trim(),
      backup,
      estimate,
    });
    if (!parsedContext.success) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          quoteContext: parsedContext.data,
          source: "quote",
        }),
      });
      if (!response.ok) throw new Error("Enquiry unavailable");
      await navigate({ to: "/sunberq-ai/chat", state: { quoteContext: parsedContext.data } });
    } catch {
      setSubmitError(
        "Your enquiry could not be submitted. Please check your phone number and try again, or call +91 97193 58578.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const progress = Math.round(((step + 1) / flowLength) * 100);

  return (
    <section
      data-testid={hydrated ? "assessment-ready" : undefined}
      className="min-h-screen pt-28 sm:pt-32 pb-20 bg-surface-cream/60"
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header: logo + progress */}
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="SunBERQ home" className="shrink-0">
            <Logo variant="dark" size="sm" showWordmark={false} />
          </Link>
          <div className="text-xs font-semibold text-muted-foreground">
            Step {step + 1} of {flowLength}
          </div>
        </div>
        <div className="mt-4 h-1.5 w-full rounded-full bg-border overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Card */}
        <div className="mt-8 rounded-3xl bg-card border border-border shadow-soft p-6 sm:p-10">
          {step > 0 && (
            <Button
              variant="ghost"
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
          )}

          {/* 0 — Property type */}
          {step === 0 && (
            <Question
              q="What kind of property is this?"
              hint="This helps us size the right system and apply the correct subsidy rules."
            >
              <div className="grid grid-cols-2 gap-3">
                {propertyOptions.map((o) => (
                  <OptionCard
                    key={o.key}
                    selected={propertyType === o.key}
                    onClick={() => pickAndAdvance(setPropertyType, o.key)}
                    icon={<o.icon className="w-6 h-6" />}
                    label={o.label}
                    desc={o.desc}
                  />
                ))}
              </div>
            </Question>
          )}

          {/* 1 — Ownership (residential only) */}
          {step === 1 && propertyType === "Residential" && (
            <Question
              q="Do you own the property?"
              hint="Ownership and roof access affect permission requirements. Subsidy eligibility must be confirmed separately."
            >
              <div className="grid grid-cols-2 gap-3">
                <OptionCard
                  selected={owns === "own"}
                  onClick={() => pickAndAdvance(setOwns, "own")}
                  icon={<CheckCircle2 className="w-6 h-6" />}
                  label="Yes, I own it"
                  desc="Permission and eligibility still need review"
                />
                <OptionCard
                  selected={owns === "rent"}
                  onClick={() => pickAndAdvance(setOwns, "rent")}
                  icon={<User className="w-6 h-6" />}
                  label="No, I rent"
                  desc="We'll suggest options with your landlord"
                />
              </div>
              {owns === "rent" && (
                <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground bg-surface-cream border border-border rounded-xl p-3">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  Rented properties can still go solar — ask your landlord about roof access and
                  installation permission.
                </div>
              )}
            </Question>
          )}

          {/* 2 (non-residential) / 3 (residential) — Backup preference */}
          {step === billIndex - 1 && (
            <Question
              q="Do you want battery backup with your system?"
              hint="Backup keeps critical loads running during grid cuts. You can skip this."
            >
              <div className="grid gap-3">
                {[
                  {
                    key: "No backup",
                    icon: Sun,
                    label: "Grid-tied only",
                    desc: "Lowest cost — no battery",
                  },
                  {
                    key: "Critical loads only",
                    icon: Battery,
                    label: "Critical loads",
                    desc: "Lights, fans, Wi-Fi & fridge stay on",
                  },
                  {
                    key: "Whole home",
                    icon: Battery,
                    label: "Whole property",
                    desc: "Everything runs through the battery",
                  },
                  {
                    key: "Industrial backup",
                    icon: Factory,
                    label: "Industrial backup",
                    desc: "Large-capacity storage for machinery",
                  },
                ].map((o) => (
                  <OptionCard
                    key={o.key}
                    selected={backup === o.key}
                    onClick={() => pickAndAdvance(setBackup, o.key)}
                    icon={<o.icon className="w-6 h-6" />}
                    label={o.label}
                    desc={o.desc}
                    wide
                  />
                ))}
              </div>
            </Question>
          )}

          {/* Bill range */}
          {step === billIndex && (
            <Question
              q="What's your average monthly electricity bill?"
              hint="A ballpark is fine — this is the single biggest factor in sizing your system."
            >
              <div className="grid grid-cols-2 gap-3">
                {billRanges.map((r) => (
                  <OptionCard
                    key={r.label}
                    selected={billMid !== null && billMid === r.mid}
                    onClick={() => pickAndAdvance(setBillMid, r.mid)}
                    icon={<IndianRupee className="w-5 h-5" />}
                    label={r.label}
                    compact
                  />
                ))}
              </div>
            </Question>
          )}

          {/* Location */}
          {step === contactIndex - 1 && (
            <Question
              q="Where is the property located?"
              hint="Your location helps frame the assessment and district-based vendor search. Local rules still need confirmation."
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (pincode.replace(/\D/g, "").length >= 5) goNext();
                }}
                className="mt-6"
              >
                <label className="text-sm font-medium" htmlFor="pincode">
                  City, town or PIN code
                </label>
                <input
                  id="pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="e.g. 110020 — Okhla, Delhi"
                  autoFocus
                  className="mt-2 w-full h-12 px-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none text-base"
                />
                <Button
                  type="submit"
                  disabled={pincode.replace(/\D/g, "").length < 5}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-primary-foreground font-semibold shadow-soft disabled:opacity-40"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </Button>
                <p className="mt-3 text-xs text-muted-foreground text-center">
                  Your details stay private — used only to prepare your estimate.
                </p>
              </form>
            </Question>
          )}

          {/* Contact */}
          {step === contactIndex && (
            <Question
              q="Submit your requirement and explore it with SunBERQ AI."
              hint={
                estimate
                  ? "Your instant estimate is ready — continue to SunBERQ AI to explore the system and storage options."
                  : "Almost done — add your details to continue to SunBERQ AI."
              }
            >
              {estimate && (
                <div className="mb-6 p-4 rounded-2xl bg-surface-cream border border-border">
                  <div className="text-xs font-semibold tracking-wider uppercase text-primary">
                    Your instant estimate
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-3 text-sm">
                    <Mini k="System" v={`${estimate.systemKw} kW`} />
                    <Mini k="Subsidy estimate*" v={`₹${(estimate.subsidy / 1000).toFixed(0)}k`} />
                    <Mini k="Payback*" v={`${estimate.paybackYears} yrs`} />
                  </div>
                </div>
              )}
              <p className="mb-5 text-xs leading-relaxed text-muted-foreground">
                * Initial illustration only: ₹8/kWh tariff, 4.5 peak sun-hours, 90% bill offset, and
                an assumed cost per kW. Battery cost is not included. No site, tariff, subsidy,
                roof, or load validation has been performed.
              </p>
              {submitError && (
                <p role="alert" className="mb-4 text-sm text-destructive">
                  {submitError}
                </p>
              )}
              <form onSubmit={submitContact} className="grid sm:grid-cols-2 gap-4 mt-2">
                <div>
                  <label className="text-sm font-medium" htmlFor="cname">
                    Full name
                  </label>
                  <input
                    id="cname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="mt-1.5 w-full h-11 px-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium" htmlFor="cphone">
                    Phone number
                  </label>
                  <input
                    id="cphone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="mt-1.5 w-full h-11 px-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium" htmlFor="cemail">
                    Email (optional)
                  </label>
                  <input
                    id="cemail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full h-11 px-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="ai-on-solid sm:col-span-2 inline-flex items-center justify-center gap-2 h-12 rounded-full bg-ai text-ai-foreground hover:bg-ai/90 font-semibold shadow-soft hover:-translate-y-0.5 transition-transform"
                >
                  {submitting ? "Submitting…" : <AIText text="Continue to SunBERQ AI" />}{" "}
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <p className="sm:col-span-2 text-xs text-muted-foreground text-center">
                  By continuing, you agree that SunBERQ may store this enquiry and contact you about
                  your requirement. Your contact details are not sent to the AI.
                </p>
              </form>
            </Question>
          )}
        </div>

        {/* Assurances */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> 100% free
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> No obligation
          </span>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4 text-primary" /> {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}

function Question({ q, hint, children }: { q: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
        <AIText text={q} />
      </h1>
      {hint && (
        <p className="mt-2 text-sm text-muted-foreground">
          <AIText text={hint} />
        </p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function OptionCard({
  selected,
  onClick,
  icon,
  label,
  desc,
  wide,
  compact,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  desc?: string;
  wide?: boolean;
  compact?: boolean;
}) {
  return (
    <Button
      variant="outline"
      type="button"
      onClick={onClick}
      className={`h-auto whitespace-normal items-start justify-start text-foreground text-left rounded-2xl border-2 p-4 sm:p-5 transition-all duration-150 ${
        selected
          ? "border-primary bg-primary/5 shadow-soft"
          : "border-border bg-background hover:border-primary/50 hover:shadow-soft"
      } ${wide ? "flex-row items-center gap-4" : "flex-col"}`}
    >
      {!wide && (
        <div
          className={`${compact ? "w-8 h-8" : "w-10 h-10"} rounded-xl bg-primary/10 text-primary inline-flex items-center justify-center`}
        >
          {icon}
        </div>
      )}
      <div className={wide ? "" : "mt-3"}>
        <div className="flex items-center gap-2">
          {wide && <span className="text-primary">{icon}</span>}
          <span className="font-semibold">{label}</span>
        </div>
        {desc && <div className="mt-0.5 text-sm text-muted-foreground">{desc}</div>}
      </div>
    </Button>
  );
}

function Mini({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {k}
      </div>
      <div className="mt-0.5 font-bold">{v}</div>
    </div>
  );
}
