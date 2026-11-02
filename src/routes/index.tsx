import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { ArrowRight, CheckCircle2, Star, Sparkles, ShieldCheck, Users, Award, Globe2, TrendingUp } from "lucide-react";
import hero640 from "@/assets/hero-640.webp";
import hero1024 from "@/assets/hero-1024.webp";
import hero1600 from "@/assets/hero-1600.webp";
const heroSrcSet = `${hero640} 640w, ${hero1024} 1024w, ${hero1600} 1600w`;
const heroSizes = "(min-width: 1024px) 50vw, 100vw";
import { Section, CtaBanner } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services, stats, testimonials, clientLogos, process6, caseStudies } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Concept Crew Agency | SEO & Digital Marketing" },
      { name: "twitter:description", content: "Concept Crew Agency provides SEO, PPC, content, social media and website services for businesses in India and worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Concept Crew Agency | SEO & Digital Marketing" },
      { name: "description", content: "Concept Crew Agency provides SEO, PPC, content, social media and website services for businesses in India and worldwide." },
      { property: "og:title", content: "Concept Crew Agency | SEO & Digital Marketing" },
      { property: "og:description", content: "Concept Crew Agency provides SEO, PPC, content, social media and website services for businesses in India and worldwide." },
      { property: "og:url", content: "https://conceptcrewagency.com/" },
    ],
    scripts: [jsonLdScript(pageSchema("/", "Concept Crew Agency | SEO & Digital Marketing", "Concept Crew Agency provides SEO, PPC, content, social media and website services for businesses in India and worldwide.", "WebPage"))],
    links: [
      { rel: "canonical", href: "https://conceptcrewagency.com/" },
      { rel: "preload", as: "image", href: hero1024, imageSrcSet: heroSrcSet, imageSizes: heroSizes, fetchPriority: "high" },
    ],
  }),
  component: Home,
});

const whyUs = [
  { icon: Award, t: "7+ Years Experience", d: "Battle-tested playbooks across 40+ industries." },
  { icon: ShieldCheck, t: "White-hat, Google-safe", d: "Sustainable strategies, no shortcuts or PBNs." },
  { icon: Users, t: "Dedicated Account Manager", d: "One point of contact, weekly syncs, always-on Slack." },
  { icon: TrendingUp, t: "ROI-Focused Reporting", d: "Reports tied to revenue, not vanity metrics." },
  { icon: Globe2, t: "Global Client Support", d: "Teams across IN, UK, US, UAE, AU and EU timezones." },
  { icon: Sparkles, t: "Affordable & Transparent", d: "Clear pricing, flexible contracts, no surprises." },
];

const faqs = [
  { q: "How is Concept Crew Agency different from other agencies?", a: "We combine senior-level strategy with in-house execution across SEO, ads, content and web — with transparent, revenue-tied reporting. Most clients stay with us 2+ years." },
  { q: "How long until I see results?", a: "PPC & CRO can move the needle within 30 days. SEO and content typically compound from months 3–6 onward." },
  { q: "Do you sign contracts?", a: "Yes, standard engagements are 3–6 months to give strategies time to work. No long lock-ins." },
  { q: "Do you work with global clients?", a: "Yes — India, UK, US, UAE, Australia and Europe. We staff across timezones for real-time collaboration." },
  { q: "What's included in the free SEO audit?", a: "A full technical, on-page and off-page review, competitor gap analysis and a prioritized 90-day roadmap." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[color:var(--surface)]" />
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand/20 blur-3xl" />
          <div className="absolute top-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent/20 blur-3xl" />
        </div>

        <div className="container-x pt-14 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold text-brand shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> Trusted by 250+ brands worldwide
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-[1.05] tracking-tight">
              Concept Crew <span className="text-gradient-brand">Agency</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Concept Crew Agency is a global digital marketing agency helping businesses generate more leads,
              scale revenue and dominate search with data-driven SEO, ads, websites and content.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-cta hover:bg-cta/90 text-cta-foreground rounded-full font-semibold px-6">
                <Link to="/contact">Get Free SEO Audit <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <Link to="/contact">Book Free Consultation</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background gradient-brand" />
                ))}
              </div>
              <div>
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="text-xs">4.9/5 · 180+ reviews</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 animate-float">
              <img src={hero1024} srcSet={heroSrcSet} sizes={heroSizes} alt="Digital marketing growth dashboard visualization" width={1600} height={1200} fetchPriority="high" decoding="async" className="w-full h-auto aspect-[4/3]" />
            </div>
            <div className="absolute -left-6 bottom-8 glass rounded-2xl p-4 shadow-xl hidden md:block">
              <div className="text-xs text-muted-foreground">Organic Traffic</div>
              <div className="text-2xl font-bold text-brand">+312%</div>
              <div className="text-[10px] text-cta font-semibold">↑ month-over-month</div>
            </div>
            <div className="absolute -right-4 top-8 glass rounded-2xl p-4 shadow-xl hidden md:block">
              <div className="text-xs text-muted-foreground">Avg. ROAS</div>
              <div className="text-2xl font-bold text-accent">6.8x</div>
              <div className="text-[10px] text-cta font-semibold">↑ across paid channels</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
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

      {/* CLIENT LOGOS MARQUEE */}
      <section className="py-10 overflow-hidden bg-[color:var(--surface)]">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">Trusted by growth-focused teams worldwide</p>
        <div className="relative">
          <div className="flex marquee gap-14 w-max whitespace-nowrap">
            {[...clientLogos, ...clientLogos].map((l, i) => (
              <span key={i} className="text-2xl font-display font-bold text-foreground/40 hover:text-foreground/80 transition">
                {l}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Section
        eyebrow="What we do"
        title={<>Full-stack growth, <span className="text-gradient-brand">under one roof</span></>}
        subtitle="From ranking on Google to running profitable ads and building fast websites — we handle every lever of digital growth."
        center
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group rounded-2xl border bg-card p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${s.color} text-white grid place-items-center`}>
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
              <div className="mt-4 inline-flex items-center text-sm font-semibold text-brand group-hover:gap-2 transition-all gap-1">
                Explore {s.short} services <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* WHY US */}
      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Why Concept Crew Agency</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display">Everything you need. Nothing you don't.</h2>
            <p className="mt-4 text-muted-foreground">A senior team, a proven process, and reporting that ties everything back to revenue.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl border bg-white p-6 hover:shadow-lg transition">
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

      {/* PROCESS */}
      <Section
        eyebrow="Our process"
        title={<>A proven 6-step growth engine</>}
        subtitle="Predictable, transparent and repeatable. Here's exactly how we deliver results."
        center
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {process6.map((p) => (
            <div key={p.n} className="rounded-2xl border bg-card p-6 relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-7xl font-black font-display text-brand/5">{p.n}</span>
              <div className="text-sm font-semibold text-accent">{p.n}</div>
              <h3 className="mt-2 text-xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CASE STUDIES PREVIEW */}
      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Case studies</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display">Real results, real revenue.</h2>
            </div>
            <Button asChild variant="outline" className="rounded-full self-start">
              <Link to="/case-studies">View all case studies <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {caseStudies.slice(0, 3).map((c) => (
              <Card key={c.slug} className="overflow-hidden group hover:shadow-xl transition">
                <div className="h-40 gradient-brand relative">
                  <div className="absolute inset-0 grid place-items-center text-white/90 font-display font-bold text-xl px-6 text-center">{c.client}</div>
                </div>
                <CardContent className="p-6">
                  <div className="text-xs text-muted-foreground">{c.industry}</div>
                  <p className="mt-2 font-semibold">{c.result}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.metrics.map((m) => (
                      <span key={m.k} className="text-xs bg-brand-soft text-brand rounded-full px-2.5 py-1 font-semibold">
                        {m.k}: {m.v}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Section eyebrow="Testimonials" title="What our clients say" center>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.slice(0, 3).map((t) => (
            <div key={t.name} className="rounded-2xl border bg-card p-6">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-foreground">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gradient-brand" />
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PRICING TEASER */}
      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Simple pricing</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display">Plans built for every stage</h2>
          <p className="mt-4 text-muted-foreground">From $249/month for local businesses to enterprise growth programs — pick a plan and start scaling.</p>
          <Button asChild size="lg" className="mt-8 rounded-full bg-brand hover:bg-brand/90 text-brand-foreground">
            <Link to="/pricing">View all pricing <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <Section eyebrow="FAQ" title="Frequently asked questions" center>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`i${i}`}>
                <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <InternalLinks keys={["seo","ppc","localSeo","caseStudies","pricing","audit"]} title="Popular services & resources" subtitle="Start with the pages our clients visit most before booking a call." />
      <CtaBanner />
    </>
  );
}
