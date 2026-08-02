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
    return { service, details };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    }
    const { service } = loaderData;
    return {
      meta: [
        { title: `${service.name} Services | GetOurSEO` },
        { name: "description", content: service.tagline },
        { property: "og:title", content: `${service.name} — GetOurSEO` },
        { property: "og:description", content: service.tagline },
        { property: "og:url", content: `/services/${service.slug}` },
      ],
      links: [{ rel: "canonical", href: `/services/${service.slug}` }],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service, details } = Route.useLoaderData();
  const Icon = service.icon;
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

      <CtaBanner />
    </>
  );
}
