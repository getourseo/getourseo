import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { CheckCircle2, Check } from "lucide-react";
import { Section, CtaBanner } from "@/components/site/section";
import { pricingPlans } from "@/lib/site-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Digital Marketing Pricing | Concept Crew Agency" },
      { name: "twitter:description", content: "Compare Concept Crew Agency plans for SEO, PPC, local SEO, social media, websites, performance marketing and content." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Pricing — SEO, PPC, Social, Web Plans | Concept Crew Agency" },
      { name: "description", content: "Compare Concept Crew Agency plans for SEO, PPC, local SEO, social media, websites, performance marketing and content." },
      { property: "og:title", content: "Pricing — Concept Crew Agency" },
      { property: "og:description", content: "Compare Concept Crew Agency plans for SEO, PPC, local SEO, social media, websites, performance marketing and content." },
      { property: "og:url", content: "https://conceptcrewagency.com/pricing" },
    ],
    scripts: [jsonLdScript(pageSchema("/pricing", "Digital Marketing Pricing | Concept Crew Agency", "Compare Concept Crew Agency plans for SEO, PPC, local SEO, social media, websites, performance marketing and content.", "WebPage"))],
    links: [{ rel: "canonical", href: "https://conceptcrewagency.com/pricing" }],
  }),
  component: Pricing,
});

const faqs = [
  { q: "Can I change plans later?", a: "Yes — you can upgrade, downgrade or pause at any time with 15 days' notice." },
  { q: "Do you offer custom plans?", a: "Absolutely. For enterprise, multi-brand or multi-market needs we build custom retainers." },
  { q: "Is ad spend included?", a: "No, ad spend is billed separately and passed through to Google/Meta/LinkedIn at cost." },
  { q: "How do payments work?", a: "Monthly billing via Stripe, wire or local invoicing. Net 15 for enterprise." },
  { q: "Are there setup fees?", a: "One-time setup fees only apply to Gold and Premium plans and are waived for 6-month commitments." },
];

function PlanBlock({ block }: { block: (typeof pricingPlans)[keyof typeof pricingPlans] }) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold font-display mb-8">{block.title}</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {block.tiers.map((t) => (
          <div key={t.name} className={`relative rounded-3xl border p-7 bg-card ${t.popular ? "ring-2 ring-brand shadow-xl scale-[1.02]" : ""}`}>
            {t.popular && (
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
                t.popular ? "bg-brand text-white hover:bg-brand/90" : "border-2 border-brand text-brand hover:bg-brand hover:text-white"
              }`}
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pricing() {
  return (
    <>
      <section className="py-20 md:py-24 bg-[color:var(--surface)] text-center">
        <div className="container-x max-w-3xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Pricing</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">Simple plans. <span className="text-gradient-brand">Serious growth.</span></h1>
          <p className="mt-4 text-lg text-muted-foreground">Transparent monthly pricing across every service. No hidden fees. Cancel anytime.</p>
        </div>
      </section>

      <div className="container-x py-20 space-y-20">
        <PlanBlock block={pricingPlans.seo} />
        <PlanBlock block={pricingPlans.ppc} />
        <PlanBlock block={pricingPlans.local} />
        <PlanBlock block={pricingPlans.social} />
        <PlanBlock block={pricingPlans.web} />
        <PlanBlock block={pricingPlans.performance} />
        <PlanBlock block={pricingPlans.content} />
      </div>

      <Section eyebrow="FAQs" title="Pricing questions">
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`i${i}`}>
                <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <InternalLinks keys={["seo","ppc","localSeo","web","caseStudies","audit"]} title="See what each plan covers" subtitle="Compare services and proof before choosing a plan." />
      <CtaBanner />
    </>
  );
}
