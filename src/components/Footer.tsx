import { Link } from "@tanstack/react-router";
import { Building2, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { AIBrand } from "./AIBrand";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border/70 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="SunBERQ home">
              <Logo variant="dark" size="lg" showWordmark={false} />
            </Link>
            <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-primary">
              India’s Solar Marketplace
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your complete solar solution, simplified. Intelligent guidance and vendor discovery
              for homes, businesses, and industries.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
              <li>
                <Link to="/residential-solar" className="hover:text-primary">
                  Residential Solar
                </Link>
              </li>
              <li>
                <Link to="/commercial-solar" className="hover:text-primary">
                  Commercial Solar
                </Link>
              </li>
              <li>
                <Link to="/industrial-solar" className="hover:text-primary">
                  Industrial Solar
                </Link>
              </li>
              <li>
                <Link to="/quote" className="hover:text-primary">
                  Find My Solar System
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
              Marketplace
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
              <li>
                <Link
                  to="/sunberq-ai"
                  className="inline-flex rounded-full border border-ai-border bg-ai-surface px-3 py-2 hover:border-ai"
                >
                  <AIBrand />
                </Link>
              </li>
              <li>
                <Link to="/vendors" className="hover:text-primary">
                  Find Solar Vendors
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-primary">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary">
                  About SunBERQ
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary">
                  Solar Insights
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
              Reach us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground/80">
              <li className="flex gap-2">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <span className="block font-semibold text-foreground/90">Corporate Office</span>
                  DPT 808B, F 79-80, 8th Floor, DLF Prime Tower, Okhla, New Delhi 110020
                </span>
              </li>
              <li>
                <a href="tel:+919719358578" className="flex gap-2 hover:text-primary">
                  <Phone className="h-4 w-4 shrink-0 text-primary" /> +91 97193 58578
                </a>
              </li>
              <li>
                <a href="mailto:contact@sunberq.com" className="flex gap-2 hover:text-primary">
                  <Mail className="h-4 w-4 shrink-0 text-primary" /> contact@sunberq.com
                </a>
              </li>
            </ul>
            <Link to="/contact" className="mt-5 inline-flex text-sm font-semibold text-primary">
              Contact SunBERQ
            </Link>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SunBERQ. All rights reserved.</p>
          <p>Independent guidance · Real vendor data · Free for customers for now</p>
        </div>
      </div>
    </footer>
  );
}
