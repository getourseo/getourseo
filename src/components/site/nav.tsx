import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/concept-crew-agency-logo.png.asset.json";

const services = [
  { name: "Search Engine Optimization", slug: "seo" },
  { name: "Local SEO", slug: "local-seo" },
  { name: "PPC Advertising", slug: "ppc" },
  { name: "Social Media Marketing", slug: "social-media" },
  { name: "Website Development", slug: "website-development" },
  { name: "Performance Marketing", slug: "performance-marketing" },
  { name: "Content Marketing", slug: "content-marketing" },
  { name: "Email Marketing", slug: "email-marketing" },
  { name: "Conversion Rate Optimization", slug: "cro" },
  { name: "Analytics & Reporting", slug: "analytics" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex shrink-0 items-center gap-2 group" aria-label="Concept Crew Agency home">
          <img src={logoAsset.url} alt="Concept Crew Agency logo" width={1512} height={497} className="h-auto w-40 object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          <Link to="/" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }} activeOptions={{ exact: true }}>Home</Link>
          <div className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button className="px-3 py-2 rounded-md hover:bg-secondary inline-flex items-center gap-1">
              Services <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {mega && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px]">
                <div className="rounded-2xl border bg-card shadow-xl p-4 grid grid-cols-2 gap-1">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="rounded-lg px-3 py-2 text-sm hover:bg-secondary"
                    >
                      {s.name}
                    </Link>
                  ))}
                  <Link to="/services" className="col-span-2 mt-2 rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-soft">
                    View all services →
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link to="/pricing" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }}>Pricing</Link>
          <Link to="/case-studies" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }}>Case Studies</Link>
          <Link to="/industries" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }}>Industries</Link>
          <Link to="/blog" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }}>Blog</Link>
          <Link to="/seo-audit" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }}>Free Audit</Link>
          <Link to="/about" className="px-3 py-2 rounded-md hover:bg-secondary" activeProps={{ className: "text-brand" }}>About</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/contact">Let's Talk</Link>
          </Button>
          <Button asChild size="sm" className="bg-cta hover:bg-cta/90 text-cta-foreground">
            <Link to="/contact">Get Free SEO Audit</Link>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 rounded-md hover:bg-secondary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-background">
          <div className="container-x py-4 flex flex-col gap-1 text-sm font-medium">
            <Link to="/" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Home</Link>
            <Link to="/services" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Services</Link>
            <Link to="/pricing" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Pricing</Link>
            <Link to="/case-studies" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Case Studies</Link>
            <Link to="/industries" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Industries</Link>
            <Link to="/blog" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Blog</Link>
            <Link to="/seo-audit" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Free SEO Audit</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">About</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary">Contact</Link>
            <Button asChild size="sm" className="mt-2 bg-cta hover:bg-cta/90 text-cta-foreground">
              <Link to="/contact" onClick={() => setOpen(false)}>Get Free SEO Audit</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
