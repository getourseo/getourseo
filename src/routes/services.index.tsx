import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Section, CtaBanner } from "@/components/site/section";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Digital Marketing Services | Concept Crew Agency" },
      { name: "twitter:description", content: "Explore SEO, PPC, local SEO, social media, websites, content, email, CRO and analytics services from Concept Crew Agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Digital Marketing Services — SEO, PPC, Social, Web | Concept Crew Agency" },
      { name: "description", content: "Explore SEO, PPC, local SEO, social media, websites, content, email, CRO and analytics services from Concept Crew Agency." },
      { property: "og:title", content: "Services — Concept Crew Agency" },
      { property: "og:description", content: "Explore SEO, PPC, local SEO, social media, websites, content, email, CRO and analytics services from Concept Crew Agency." },
      { property: "og:url", content: "https://getourseo.lovable.app/services" },
    ],
    scripts: [jsonLdScript(pageSchema("/services", "Digital Marketing Services | Concept Crew Agency", "Explore SEO, PPC, local SEO, social media, websites, content, email, CRO and analytics services from Concept Crew Agency.", "CollectionPage"))],
    links: [{ rel: "canonical", href: "https://getourseo.lovable.app/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <section className="py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Services</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">
            Every lever of growth, <span className="text-gradient-brand">delivered by one team.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Ten deep specializations, one strategic team. Choose a service or bundle them into a full-funnel growth program.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group rounded-2xl border bg-card p-7 hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${s.color} text-white grid place-items-center`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold font-display">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
              <div className="mt-5 inline-flex items-center text-sm font-semibold text-brand gap-1 group-hover:gap-2 transition-all">
                Explore {s.short} <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-center">Not sure where to start?</h2>
          <p className="mt-3 text-muted-foreground text-center">Book a free consultation — we'll audit your current setup and recommend the highest-leverage moves.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center rounded-full bg-cta text-cta-foreground font-semibold px-6 py-3 hover:brightness-110">Get Free SEO Audit</Link>
            <Link to="/pricing" className="inline-flex items-center rounded-full border-2 border-brand text-brand font-semibold px-6 py-3 hover:bg-brand hover:text-white transition">View Pricing</Link>
          </div>
        </div>
      </section>

      <InternalLinks keys={["seo","localSeo","ppc","social","web","performance","content","email","cro","analytics","pricing","caseStudies"]} title="Browse every service" subtitle="Keyword-focused deep dives into each growth channel we run." />
      <CtaBanner />
    </>
  );
}
