import { organizationId, pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Check } from "lucide-react";
import { Section, CtaBanner } from "@/components/site/section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services, serviceDetails, pricingPlans, servicePricingKey } from "@/lib/site-data";


export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    const details = serviceDetails[params.slug];
    if (!service || !details) throw notFound();
    const { icon: _icon, ...serializableService } = service;
    return { service: serializableService, details };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    }
    const { service } = loaderData;
    const url = `https://conceptcrewagency.com/services/${service.slug}`;
    const title = `${service.name} Services — ${service.short} Agency | Concept Crew Agency`;
    return {
      meta: [
        { title },
        { name: "description", content: `${service.tagline} Expert ${service.name} (${service.short}) services from Concept Crew Agency — transparent pricing, senior specialists and measurable ROI.` },
        { property: "og:title", content: `${service.name} — Concept Crew Agency` },
        { property: "og:description", content: service.tagline },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${service.name} — Concept Crew Agency` },
        { name: "twitter:description", content: service.tagline },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        jsonLdScript({ ...pageSchema(`/services/${service.slug}`, `${service.name} | Concept Crew Agency`, service.tagline), mainEntity: { "@id": `${url}#service` } }),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://conceptcrewagency.com/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "https://conceptcrewagency.com/services" },
              { "@type": "ListItem", position: 3, name: service.name, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: service.name,
            serviceType: service.short,
            description: service.tagline,
            url,
            provider: { "@id": organizationId },
            areaServed: ["IN", "US", "GB", "AE", "AU", "EU"],
          }),
        },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service, details } = Route.useLoaderData();
  const Icon = services.find((candidate) => candidate.slug === service.slug)?.icon;
  if (!Icon) return null;
  const planKey = servicePricingKey[service.slug];
  const plans = planKey ? pricingPlans[planKey] : undefined;

  return (
    <>
      <section className="relative overflow-hidden py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand/10 blur-3xl -z-10" />
        <div className="container-x max-w-5xl grid md:grid-cols-[auto_1fr] gap-8 items-center">
          <div className={`h-24 w-24 rounded-3xl bg-gradient-to-br ${service.color} text-white grid place-items-center shrink-0 shadow-xl`}>
            <Icon className="h-12 w-12" />
          </div>
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Service</span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold font-display leading-tight">{service.name}</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{details.hero}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center rounded-full bg-cta text-cta-foreground font-semibold px-6 py-3 hover:brightness-110">
                Get proposal <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center rounded-full border-2 border-brand text-brand font-semibold px-6 py-3 hover:bg-brand hover:text-white transition">
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-12">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-semibold">What does {service.name.toLowerCase()} include?</h2>
          <p className="mt-4 text-muted-foreground">Concept Crew Agency’s {service.short} service includes {details.deliverables.slice(0, 3).join(", ")}. The work follows a process of {details.process.map((step) => step.title.toLowerCase()).join(", ")}.</p>
          <Link to="/contact" className="mt-4 inline-flex items-center gap-2 font-semibold text-brand">Discuss your {service.short} requirements <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <Section eyebrow="Benefits" title="Why this matters">
        <div className="grid md:grid-cols-2 gap-4">
          {details.benefits.map((b: string) => (
            <div key={b} className="flex gap-3 items-start rounded-xl border bg-card p-5">
              <CheckCircle2 className="h-5 w-5 text-cta shrink-0 mt-0.5" />
              <p className="text-sm">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">What's included</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display">Deliverables</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {details.deliverables.map((d: string) => (
              <div key={d} className="rounded-xl bg-white border p-4 text-sm flex gap-2 items-start">
                <span className="text-accent">◆</span> {d}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section eyebrow="Process" title="How we deliver">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {details.process.map((p: { title: string; desc: string }, i: number) => (
            <div key={p.title} className="rounded-2xl border bg-card p-6 relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-7xl font-black font-display text-brand/5">0{i + 1}</span>
              <div className="text-sm font-semibold text-accent">Step 0{i + 1}</div>
              <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {plans && (
        <Section eyebrow="Pricing" title={plans.title} subtitle="Market-rate monthly retainers. No lock-in, cancel anytime.">
          <div className="grid md:grid-cols-3 gap-5">
            {plans.tiers.map((t) => (
              <div key={t.name} className={`relative rounded-3xl border p-7 bg-card ${"popular" in t && t.popular ? "ring-2 ring-brand shadow-xl md:scale-[1.02]" : ""}`}>
                {"popular" in t && t.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <div className="text-sm font-semibold text-muted-foreground">{t.name}</div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold font-display text-brand">{t.price}</span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{t.tag}</p>
                <ul className="mt-6 space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm">
                      <Check className="h-4 w-4 text-cta shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-6 block text-center rounded-full py-3 font-semibold transition ${
                    "popular" in t && t.popular ? "bg-brand text-white hover:bg-brand/90" : "border-2 border-brand text-brand hover:bg-brand hover:text-white"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prices in USD, billed monthly. Ad spend billed separately at cost.{" "}
            <Link to="/pricing" className="text-brand font-semibold hover:underline">Compare all plans</Link>
          </p>
        </Section>
      )}

      <section className="py-20 bg-[color:var(--surface)]">

        <div className="container-x max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold font-display">FAQs</h2>
          <Accordion type="single" collapsible className="w-full mt-6">
            {details.faqs.map((f: { q: string; a: string }, i: number) => (
              <AccordionItem key={i} value={`i${i}`}>
                <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 border-t">
        <div className="container-x">
          <h2 className="text-2xl md:text-3xl font-bold font-display">Related services & resources</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">Most clients combine {service.short} with these channels for compounding growth.</p>
          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.filter((s) => s.slug !== service.slug).slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col rounded-2xl border bg-card p-5 hover:shadow-lg hover:-translate-y-0.5 transition"
                >
                  <span className="font-semibold group-hover:text-brand">{s.name}</span>
                  <span className="mt-1 text-sm text-muted-foreground">{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-brand">
            <Link to="/pricing" className="hover:underline">{service.short} pricing plans</Link>
            <Link to="/case-studies" className="hover:underline">{service.short} case studies</Link>
            <Link to="/industries" className="hover:underline">Industries we serve</Link>
            <Link to="/seo-audit" className="hover:underline">Free AI SEO audit</Link>
            <Link to="/blog" className="hover:underline">Latest {service.short} insights</Link>
            <Link to="/contact" className="hover:underline">Talk to a {service.short} strategist</Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>

  );
}
