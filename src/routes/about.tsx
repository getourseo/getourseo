import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { CheckCircle2, Target, Users, Globe2, Heart, Zap } from "lucide-react";
import { Section, CtaBanner } from "@/components/site/section";
import { stats } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "About Concept Crew Agency" },
      { name: "twitter:description", content: "Meet Concept Crew Agency: our digital marketing approach, mission, values and services for businesses in India and worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Concept Crew Agency — Global Digital Marketing Agency" },
      { name: "description", content: "Meet Concept Crew Agency: our digital marketing approach, mission, values and services for businesses in India and worldwide." },
      { property: "og:title", content: "About Concept Crew Agency" },
      { property: "og:description", content: "Meet Concept Crew Agency: our digital marketing approach, mission, values and services for businesses in India and worldwide." },
      { property: "og:url", content: "https://conceptcrewagency.com/about" },
    ],
    scripts: [jsonLdScript(pageSchema("/about", "About Concept Crew Agency", "Meet Concept Crew Agency: our digital marketing approach, mission, values and services for businesses in India and worldwide.", "AboutPage"))],
    links: [{ rel: "canonical", href: "https://conceptcrewagency.com/about" }],
  }),
  component: About,
});

const values = [
  { icon: Target, t: "Outcomes over outputs", d: "We measure ourselves on revenue, not deliverables." },
  { icon: Heart, t: "Honest by default", d: "Transparent reporting. If something isn't working, we'll say so." },
  { icon: Zap, t: "Move fast, learn faster", d: "Weekly iteration cycles. No 6-month waterfall plans." },
  { icon: Users, t: "Client-first", d: "One dedicated team, always-on communication." },
  { icon: Globe2, t: "Global mindset", d: "Local nuance, global playbooks. Any market, any language." },
  { icon: CheckCircle2, t: "White-hat only", d: "Sustainable growth that survives every Google update." },
];

const timeline = [
  { y: "2018", t: "Founded", d: "Concept Crew Agency opens with 3 founders and a passion for SEO." },
  { y: "2019", t: "First 50 clients", d: "Cross India, UK and the US. Introduced our 6-step process." },
  { y: "2021", t: "Full-service pivot", d: "Added PPC, content, web dev and analytics under one roof." },
  { y: "2023", t: "Global expansion", d: "New teams in UAE, Australia and Europe." },
  { y: "2025", t: "AI-first workflows", d: "Integrated AI-assisted SEO, creative and reporting." },
];

function About() {
  return (
    <>
      <section className="relative overflow-hidden py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand/10 blur-3xl -z-10" />
        <div className="container-x max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">About us</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">
            We don't sell marketing. <span className="text-gradient-brand">We build growth.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Concept Crew Agency is a global digital marketing & growth agency helping businesses generate more leads,
            increase revenue and dominate search. We work with startups, DTC brands, SaaS companies and enterprises
            across 40+ industries and 6 continents.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white border-y">
        <div className="container-x grid grid-cols-2 md:grid-cols-6 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.k}>
              <div className="text-3xl md:text-4xl font-bold font-display text-brand">{s.v}</div>
              <div className="mt-1 text-xs md:text-sm text-muted-foreground">{s.k}</div>
            </div>
          ))}
        </div>
      </section>

      <Section title="Mission & Vision" eyebrow="What drives us">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-card p-8">
            <div className="text-sm font-semibold text-accent uppercase tracking-widest">Mission</div>
            <h3 className="mt-3 text-2xl font-bold font-display">Help every business grow.</h3>
            <p className="mt-3 text-muted-foreground">
              Help businesses generate more leads, increase revenue, improve online visibility and scale
              using modern digital marketing strategies — without the guesswork.
            </p>
          </div>
          <div className="rounded-2xl border bg-card p-8">
            <div className="text-sm font-semibold text-accent uppercase tracking-widest">Vision</div>
            <h3 className="mt-3 text-2xl font-bold font-display">The most trusted growth partner.</h3>
            <p className="mt-3 text-muted-foreground">
              To become the most trusted growth partner for ambitious brands worldwide — combining human
              craft with AI-augmented execution.
            </p>
          </div>
        </div>
      </Section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Core values</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display">What we stand for</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-white border p-6">
                <div className="h-11 w-11 grid place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section title="Our journey" eyebrow="Timeline" center>
        <div className="max-w-3xl mx-auto space-y-6">
          {timeline.map((t) => (
            <div key={t.y} className="flex gap-6 items-start rounded-2xl border bg-card p-6">
              <div className="text-2xl font-bold font-display text-brand w-20 shrink-0">{t.y}</div>
              <div>
                <div className="font-semibold text-lg">{t.t}</div>
                <p className="text-sm text-muted-foreground mt-1">{t.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl text-center">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Global presence</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display">Local teams. Global reach.</h2>
          <p className="mt-4 text-muted-foreground">Serving clients from six continents with dedicated teams across time zones.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["🇮🇳 India", "🇬🇧 United Kingdom", "🇺🇸 United States", "🇦🇪 UAE / Dubai", "🇦🇺 Australia", "🇪🇺 Europe"].map((c) => (
              <span key={c} className="rounded-full bg-white border px-4 py-2 font-medium text-sm">{c}</span>
            ))}
          </div>
        </div>
      </section>

      <InternalLinks keys={["services","caseStudies","industries","pricing","blog","contact"]} title="Get to know Concept Crew Agency" subtitle="More about how we work and the results we deliver." />
      <CtaBanner />
    </>
  );
}
