import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { AIBrand } from "./AIBrand";

const solutionLinks = [
  {
    to: "/residential-solar" as const,
    label: "Residential Solar",
    desc: "Homes and residential properties",
  },
  {
    to: "/commercial-solar" as const,
    label: "Commercial Solar",
    desc: "Businesses and commercial buildings",
  },
  {
    to: "/industrial-solar" as const,
    label: "Industrial Solar",
    desc: "Factories and large energy users",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${open ? "h-dvh bg-background" : "bg-background/90 backdrop-blur-xl"} ${scrolled ? "border-border/70 shadow-soft" : "border-transparent"}`}
    >
      <nav
        className="relative z-10 mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:h-28 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          aria-label="SunBERQ home"
          className="z-50 shrink-0"
        >
          <Logo variant="dark" size="lg" showWordmark={false} />
        </Link>
        <div className="hidden items-center gap-1 xl:flex">
          <Link
            to="/sunberq-ai"
            className="ai-callout rounded-full border border-ai-border bg-ai-surface px-3 py-2 text-sm font-semibold transition hover:border-ai focus-visible:outline-2 focus-visible:outline-ai"
            activeProps={{ className: "ring-2 ring-ai/25" }}
          >
            <AIBrand />
          </Link>
          <Link
            to="/vendors"
            className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 hover:text-primary"
            activeProps={{ className: "rounded-full px-3 py-2 text-sm font-semibold text-primary" }}
          >
            Find Vendors
          </Link>
          <div className="group relative">
            <Button
              variant="ghost"
              type="button"
              aria-haspopup="true"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-foreground/75 group-hover:text-primary group-focus-within:text-primary"
            >
              Solutions <ChevronDown className="h-3.5 w-3.5" />
            </Button>
            <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-2xl border border-border bg-card p-2 shadow-elevated">
                {solutionLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block rounded-xl px-4 py-3 hover:bg-surface"
                  >
                    <span className="block text-sm font-semibold">{link.label}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{link.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link
            to="/how-it-works"
            className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 hover:text-primary"
            activeProps={{ className: "rounded-full px-3 py-2 text-sm font-semibold text-primary" }}
          >
            How It Works
          </Link>
          <Link
            to="/about"
            className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 hover:text-primary"
            activeProps={{ className: "rounded-full px-3 py-2 text-sm font-semibold text-primary" }}
          >
            About
          </Link>
        </div>
        <div className="hidden items-center gap-3 xl:flex">
          <a
            href="tel:+919719358578"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary"
          >
            <Phone className="h-4 w-4" /> +91 97193 58578
          </a>
          <Link
            to="/quote"
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft"
          >
            Find My System
          </Link>
        </div>
        <Button
          variant="ghost"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="z-50 -mr-2 p-2 text-foreground xl:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </nav>
      <div
        className={`fixed inset-0 overflow-y-auto bg-background xl:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="px-6 pb-10 pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            India’s Solar Marketplace
          </p>
          <div className="mt-5 flex flex-col">
            <Link
              to="/sunberq-ai"
              onClick={() => setOpen(false)}
              className="ai-callout mb-2 rounded-2xl border border-ai-border bg-ai-surface px-4 py-4 font-display text-2xl font-semibold"
            >
              <AIBrand />
            </Link>
            <Link
              to="/vendors"
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-display text-2xl font-semibold"
            >
              Find Solar Vendors
            </Link>
            {solutionLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-display text-2xl font-semibold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/how-it-works"
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-display text-2xl font-semibold"
            >
              How It Works
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-display text-2xl font-semibold"
            >
              About SunBERQ
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-display text-2xl font-semibold"
            >
              Contact
            </Link>
          </div>
          <Link
            to="/quote"
            onClick={() => setOpen(false)}
            className="mt-7 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
          >
            Find My Solar System
          </Link>
          <a
            href="tel:+919719358578"
            className="mt-5 flex items-center justify-center gap-2 text-sm font-medium"
          >
            <Phone className="h-4 w-4 text-primary" /> +91 97193 58578
          </a>
        </div>
      </div>
    </header>
  );
}
