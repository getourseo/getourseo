import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { Section, CtaBanner } from "@/components/site/section";
import { industries } from "@/lib/site-data";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Industries | Concept Crew Agency" },
      { name: "twitter:description", content: "Explore digital marketing services for healthcare, SaaS, ecommerce, real estate and other industries from Concept Crew Agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Industries We Serve — Healthcare, SaaS, E-commerce & More | Concept Crew Agency" },
      { name: "description", content: "Explore digital marketing services for healthcare, SaaS, ecommerce, real estate and other industries from Concept Crew Agency." },
      { property: "og:title", content: "Industries — Concept Crew Agency" },
      { property: "og:description", content: "Explore digital marketing services for healthcare, SaaS, ecommerce, real estate and other industries from Concept Crew Agency." },
      { property: "og:url", content: "https://getourseo.lovable.app/industries" },
    ],
    scripts: [jsonLdScript(pageSchema("/industries", "Industries | Concept Crew Agency", "Explore digital marketing services for healthcare, SaaS, ecommerce, real estate and other industries from Concept Crew Agency.", "CollectionPage"))],
    links: [{ rel: "canonical", href: "https://getourseo.lovable.app/industries" }],
  }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <section className="py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Industries</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">40+ industries. <span className="text-gradient-brand">One growth engine.</span></h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">Sector-specific playbooks tuned for the buyer behavior, regulations and economics of your industry.</p>
        </div>
      </section>

      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map(({ slug, name, icon: Icon, blurb }) => (
            <div key={slug} className="rounded-2xl border bg-card p-6 hover:shadow-lg hover:-translate-y-0.5 transition">
              <div className="h-11 w-11 grid place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{blurb}</p>
            </div>
          ))}
        </div>
      </Section>

      <InternalLinks keys={["seo","localSeo","ppc","web","caseStudies","pricing"]} title="Services for your industry" subtitle="Pair your sector playbook with the right growth channels." />
      <CtaBanner />
    </>
  );
}
