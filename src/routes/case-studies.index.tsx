import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { ArrowRight } from "lucide-react";
import { Section, CtaBanner } from "@/components/site/section";
import { caseStudies } from "@/lib/site-data";

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Marketing Case Studies | Concept Crew Agency" },
      { name: "twitter:description", content: "Explore SEO, paid media, local search and conversion optimization case studies on the Concept Crew Agency website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Case Studies — Real Growth Results | Concept Crew Agency" },
      { name: "description", content: "Explore SEO, paid media, local search and conversion optimization case studies on the Concept Crew Agency website." },
      { property: "og:title", content: "Case Studies — Concept Crew Agency" },
      { property: "og:description", content: "Explore SEO, paid media, local search and conversion optimization case studies on the Concept Crew Agency website." },
      { property: "og:url", content: "https://conceptcrewagency.com/case-studies" },
    ],
    scripts: [jsonLdScript(pageSchema("/case-studies", "Marketing Case Studies | Concept Crew Agency", "Explore SEO, paid media, local search and conversion optimization case studies on the Concept Crew Agency website.", "CollectionPage"))],
    links: [{ rel: "canonical", href: "https://conceptcrewagency.com/case-studies" }],
  }),
  component: CaseStudies,
});

function CaseStudies() {
  return (
    <>
      <section className="py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Case studies</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">Real clients. <span className="text-gradient-brand">Real revenue.</span></h1>
          <p className="mt-6 text-lg text-muted-foreground">A snapshot of the growth stories we've built with clients across industries and continents.</p>
        </div>
      </section>

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              to="/case-studies/$slug"
              params={{ slug: c.slug }}
              className="group rounded-3xl border bg-card overflow-hidden hover:shadow-xl transition"
            >
              <div className="h-48 gradient-brand relative flex items-end p-6">
                <div>
                  <div className="text-white/70 text-xs uppercase tracking-widest">{c.industry}</div>
                  <div className="text-white font-display font-bold text-2xl mt-1">{c.client}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase text-muted-foreground tracking-widest font-semibold">Challenge</div>
                <p className="mt-1 text-sm">{c.challenge}</p>
                <div className="mt-4 text-xs uppercase text-muted-foreground tracking-widest font-semibold">Result</div>
                <p className="mt-1 font-semibold">{c.result}</p>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {c.metrics.map((m) => (
                    <div key={m.k} className="rounded-xl bg-brand-soft p-3 text-center">
                      <div className="text-lg font-bold text-brand">{m.v}</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">{m.k}</div>
                    </div>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center text-sm font-semibold text-brand group-hover:underline">
                  Read the full story <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <InternalLinks keys={["seo","ppc","performance","industries","services","contact"]} title="Services behind these results" subtitle="The channels and playbooks that produced these outcomes." />
      <CtaBanner />
    </>
  );
}
