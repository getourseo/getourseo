import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

type InternalLink = { label: string; to: string; params?: Record<string, string>; desc: string };

/** Keyword-rich internal links used to spread link equity across the site. */
export const linkHub: Record<string, InternalLink> = {
  seo: { label: "SEO services for organic growth", to: "/services/$slug", params: { slug: "seo" }, desc: "Technical SEO, on-page and link building that grows qualified organic traffic." },
  localSeo: { label: "Local SEO & Google Maps ranking", to: "/services/$slug", params: { slug: "local-seo" }, desc: "Win the local 3-pack in every city you serve." },
  ppc: { label: "PPC advertising with high ROAS", to: "/services/$slug", params: { slug: "ppc" }, desc: "Google, Meta and LinkedIn campaigns built around profit, not clicks." },
  social: { label: "Social media marketing services", to: "/services/$slug", params: { slug: "social-media" }, desc: "Content, community and paid social that converts followers into customers." },
  web: { label: "SEO-friendly website development", to: "/services/$slug", params: { slug: "website-development" }, desc: "Fast, Core Web Vitals-ready websites and storefronts." },
  performance: { label: "Performance marketing agency", to: "/services/$slug", params: { slug: "performance-marketing" }, desc: "Full-funnel lead and revenue growth with measurable ROI." },
  content: { label: "SEO content marketing", to: "/services/$slug", params: { slug: "content-marketing" }, desc: "Search-first content that ranks and earns links." },
  email: { label: "Email marketing automation", to: "/services/$slug", params: { slug: "email-marketing" }, desc: "Lifecycle flows that lift repeat revenue." },
  cro: { label: "Conversion rate optimization (CRO)", to: "/services/$slug", params: { slug: "cro" }, desc: "Turn more of your existing traffic into paying customers." },
  analytics: { label: "Analytics, GA4 & reporting", to: "/services/$slug", params: { slug: "analytics" }, desc: "GA4, GTM and Looker Studio dashboards you can act on." },
  services: { label: "All digital marketing services", to: "/services", desc: "Ten specialisms, one senior growth team." },
  pricing: { label: "Digital marketing pricing & plans", to: "/pricing", desc: "Transparent monthly retainers from $249/month." },
  caseStudies: { label: "SEO & PPC case studies", to: "/case-studies", desc: "Real clients, real traffic and revenue results." },
  industries: { label: "Industries we serve", to: "/industries", desc: "Sector-specific playbooks for 40+ industries." },
  blog: { label: "SEO & marketing insights blog", to: "/blog", desc: "Playbooks on SEO, PPC, AI search and analytics." },
  audit: { label: "Free AI SEO audit tool", to: "/seo-audit", desc: "Score any URL and get prioritized fixes instantly." },
  about: { label: "About our marketing agency", to: "/about", desc: "The team, mission and process behind Concept Crew Agency." },
  contact: { label: "Contact Concept Crew Agency", to: "/contact", desc: "Book a free consultation with a senior strategist." },
};

export function InternalLinks({
  keys,
  title = "Explore more",
  subtitle = "Keep going — these pages are the most useful next steps.",
}: {
  keys: (keyof typeof linkHub)[];
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-16 border-t bg-[color:var(--surface)]">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-bold font-display">{title}</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">{subtitle}</p>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {keys.map((k) => {
            const l = linkHub[k];
            if (!l) return null;
            return (
              <li key={k}>
                <Link
                  to={l.to}
                  params={l.params as never}
                  className="group flex h-full flex-col rounded-2xl border bg-card p-5 transition hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span className="font-semibold text-foreground group-hover:text-brand">{l.label}</span>
                  <span className="mt-1 text-sm text-muted-foreground">{l.desc}</span>
                  <span className="mt-3 inline-flex items-center text-sm font-semibold text-brand">
                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
