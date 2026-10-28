import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, CheckCircle2, Target, Lightbulb, Rocket, TrendingUp, Quote, Calendar, MapPin, Layers } from "lucide-react";
import { CtaBanner } from "@/components/site/section";
import { caseStudies, caseStudyDetails } from "@/lib/site-data";

export const Route = createFileRoute("/case-studies_/$slug")({
  loader: ({ params }) => {
    const study = caseStudies.find((c) => c.slug === params.slug);
    const detail = caseStudyDetails[params.slug];
    if (!study || !detail) throw notFound();
    return { study, detail };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Case study not found" }, { name: "robots", content: "noindex" }] };
    const { study, detail } = loaderData;
    const title = `${study.client} — ${detail.tagline} | Concept Crew Agency`;
    return {
      meta: [
        { title },
        { name: "description", content: detail.overview },
        { property: "og:title", content: title },
        { property: "og:description", content: detail.overview },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://getourseo.lovable.app/case-studies/${study.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: detail.overview },
      ],
      links: [{ rel: "canonical", href: `https://getourseo.lovable.app/case-studies/${study.slug}` }],
      scripts: [
        jsonLdScript(pageSchema(`/case-studies/${study.slug}`, title, study.result)),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://getourseo.lovable.app/" },
              { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://getourseo.lovable.app/case-studies" },
              { "@type": "ListItem", position: 3, name: study.client, item: `https://getourseo.lovable.app/case-studies/${study.slug}` },
            ],
          }),
        },
      ],
    };
  },
  component: CaseStudyPage,
});

function LineChart({ data }: { data: { month: string; traffic: number; conversions: number }[] }) {
  const w = 640, h = 260, pad = 36;
  const maxT = Math.max(...data.map(d => d.traffic));
  const maxC = Math.max(...data.map(d => d.conversions));
  const max = Math.max(maxT, maxC);
  const step = (w - pad * 2) / (data.length - 1);
  const y = (v: number) => h - pad - (v / max) * (h - pad * 2);
  const pathT = data.map((d, i) => `${i === 0 ? "M" : "L"} ${pad + i * step} ${y(d.traffic)}`).join(" ");
  const pathC = data.map((d, i) => `${i === 0 ? "M" : "L"} ${pad + i * step} ${y(d.conversions)}`).join(" ");
  const areaT = `${pathT} L ${pad + (data.length - 1) * step} ${h - pad} L ${pad} ${h - pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <defs>
        <linearGradient id="grad-t" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--brand))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="hsl(var(--brand))" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <line key={t} x1={pad} x2={w - pad} y1={pad + t * (h - pad * 2)} y2={pad + t * (h - pad * 2)} stroke="currentColor" className="text-border" strokeDasharray="3 4" />
      ))}
      <path d={areaT} fill="url(#grad-t)" />
      <path d={pathT} fill="none" stroke="hsl(var(--brand))" strokeWidth="2.5" strokeLinecap="round" />
      <path d={pathC} fill="none" stroke="hsl(var(--accent))" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
      {data.map((d, i) => (
        <g key={d.month}>
          <circle cx={pad + i * step} cy={y(d.traffic)} r="4" fill="hsl(var(--brand))" />
          <circle cx={pad + i * step} cy={y(d.conversions)} r="4" fill="hsl(var(--accent))" />
          <text x={pad + i * step} y={h - 12} textAnchor="middle" className="fill-muted-foreground text-[10px]">{d.month}</text>
        </g>
      ))}
    </svg>
  );
}

function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="space-y-4">
      {data.map((d) => {
        const pct = Math.round((d.value / total) * 100);
        return (
          <div key={d.label}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium">{d.label}</span>
              <span className="text-muted-foreground">{pct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full gradient-brand rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CaseStudyPage() {
  const { study, detail } = Route.useLoaderData();
  const others = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand/10 blur-3xl -z-10" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl -z-10" />
        <div className="container-x max-w-5xl">
          <Link to="/case-studies" className="inline-flex items-center text-sm text-muted-foreground hover:text-brand transition mb-6">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> All case studies
          </Link>
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">
            {study.industry} · Case Study
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">
            {study.client}
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gradient-brand font-semibold font-display">
            {detail.tagline}
          </p>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl">{detail.overview}</p>

          <div className="mt-8 grid sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border bg-card p-4 flex items-center gap-3">
              <Calendar className="h-5 w-5 text-brand" />
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Duration</div><div className="font-semibold text-sm">{detail.duration}</div></div>
            </div>
            <div className="rounded-2xl border bg-card p-4 flex items-center gap-3">
              <Layers className="h-5 w-5 text-brand" />
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Services</div><div className="font-semibold text-sm">{detail.services.join(", ")}</div></div>
            </div>
            <div className="rounded-2xl border bg-card p-4 flex items-center gap-3">
              <MapPin className="h-5 w-5 text-brand" />
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Region</div><div className="font-semibold text-sm">{detail.region}</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Headline metrics */}
      <section className="py-14">
        <div className="container-x max-w-5xl">
          <div className="grid sm:grid-cols-3 gap-5">
            {study.metrics.map((m: { k: string; v: string }) => (
              <div key={m.k} className="rounded-3xl gradient-brand text-white p-8 text-center shadow-xl">
                <div className="text-5xl md:text-6xl font-black font-display">{m.v}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-white/80">{m.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-16 bg-[color:var(--surface)]">
        <div className="container-x max-w-5xl grid md:grid-cols-[auto_1fr] gap-8">
          <div className="h-14 w-14 rounded-2xl bg-destructive/10 text-destructive grid place-items-center shrink-0">
            <Target className="h-7 w-7" />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-destructive">The challenge</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display">Where they were stuck</h2>
            <ul className="mt-6 space-y-3">
              {detail.challenge.map((c: string) => (
                <li key={c} className="flex gap-3 items-start rounded-xl border bg-card p-4">
                  <span className="mt-1 h-2 w-2 rounded-full bg-destructive shrink-0" />
                  <p className="text-sm">{c}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section className="py-16">
        <div className="container-x max-w-5xl">
          <div className="flex gap-4 items-center mb-8">
            <div className="h-14 w-14 rounded-2xl bg-brand/10 text-brand grid place-items-center">
              <Lightbulb className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-brand">Our strategy</span>
              <h2 className="mt-1 text-3xl md:text-4xl font-bold font-display">How we approached it</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {detail.strategy.map((s: { title: string; desc: string }, i: number) => (
              <div key={s.title} className="rounded-2xl border bg-card p-6 relative overflow-hidden hover:shadow-lg transition">
                <span className="absolute -top-4 -right-2 text-7xl font-black font-display text-brand/5">0{i + 1}</span>
                <div className="text-sm font-semibold text-accent">Pillar 0{i + 1}</div>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Execution */}
      <section className="py-16 bg-[color:var(--surface)]">
        <div className="container-x max-w-5xl grid md:grid-cols-[auto_1fr] gap-8">
          <div className="h-14 w-14 rounded-2xl bg-accent/10 text-accent grid place-items-center shrink-0">
            <Rocket className="h-7 w-7" />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-accent">Execution</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display">What we shipped</h2>
            <div className="mt-6 grid md:grid-cols-2 gap-3">
              {detail.execution.map((e: string) => (
                <div key={e} className="flex gap-3 items-start rounded-xl bg-card border p-4">
                  <CheckCircle2 className="h-5 w-5 text-cta shrink-0 mt-0.5" />
                  <p className="text-sm">{e}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="py-16">
        <div className="container-x max-w-5xl">
          <div className="flex gap-4 items-center mb-8">
            <div className="h-14 w-14 rounded-2xl bg-cta/10 text-cta grid place-items-center">
              <TrendingUp className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-cta">Growth curve</span>
              <h2 className="mt-1 text-3xl md:text-4xl font-bold font-display">The numbers over time</h2>
            </div>
          </div>
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
            <div className="rounded-3xl border bg-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Traffic & conversions</h3>
                <div className="flex gap-4 text-xs">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-brand" /> Traffic</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-accent" /> Conversions</span>
                </div>
              </div>
              <LineChart data={detail.timeline} />
            </div>
            <div className="rounded-3xl border bg-card p-6">
              <h3 className="font-semibold mb-5">Channel contribution</h3>
              <BarChart data={detail.channelSplit} />
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-16 bg-[color:var(--surface)]">
        <div className="container-x max-w-5xl">
          <span className="text-xs font-semibold tracking-widest uppercase text-brand">Proof</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display">Dashboards & screenshots</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {detail.screenshots.map((s: { title: string; caption: string }, i: number) => (
              <figure key={s.title} className="rounded-2xl border bg-card overflow-hidden group">
                <div className="aspect-[4/3] gradient-brand relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,.3)_1px,transparent_1px)] bg-[length:24px_24px]" />
                  <div className="absolute inset-x-6 bottom-6 top-16 rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4 flex flex-col justify-end">
                    <div className="h-1.5 w-3/4 rounded-full bg-white/60 mb-2" />
                    <div className="h-1.5 w-1/2 rounded-full bg-white/40 mb-3" />
                    <div className="flex items-end gap-1.5 h-16">
                      {[40, 55, 45, 70, 65, 85, 78, 95].map((h, idx) => (
                        <div key={idx} className="flex-1 rounded-t bg-white/70" style={{ height: `${h}%`, opacity: 0.4 + (idx / 20) }} />
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  </div>
                  <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest text-white/80 font-semibold">#{i + 1}</div>
                </div>
                <figcaption className="p-5">
                  <div className="font-semibold text-sm">{s.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.caption}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16">
        <div className="container-x max-w-5xl">
          <div className="rounded-3xl border-2 border-cta/30 bg-cta/5 p-8 md:p-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-cta">The results</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display">What changed</h2>
            <ul className="mt-6 grid md:grid-cols-2 gap-3">
              {detail.results.map((r: string) => (
                <li key={r} className="flex gap-3 items-start">
                  <CheckCircle2 className="h-5 w-5 text-cta shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base font-medium">{r}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <div className="rounded-3xl bg-card border p-8 md:p-12 relative">
            <Quote className="absolute top-6 left-6 h-10 w-10 text-brand/20" />
            <p className="pl-14 text-xl md:text-2xl font-display leading-relaxed">
              "{detail.testimonial.quote}"
            </p>
            <div className="pl-14 mt-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full gradient-brand grid place-items-center text-white font-bold">
                {detail.testimonial.name.split(" ").map((n: string) => n[0]).slice(0, 2).join("")}
              </div>
              <div>
                <div className="font-semibold">{detail.testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{detail.testimonial.role}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16">
        <div className="container-x max-w-6xl">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display">More client stories</h2>
            <Link to="/case-studies" className="inline-flex items-center text-sm font-semibold text-brand hover:underline">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {others.map((c: typeof caseStudies[number]) => (
              <Link
                key={c.slug}
                to="/case-studies/$slug"
                params={{ slug: c.slug }}
                className="group rounded-2xl border bg-card overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-32 gradient-brand p-5 flex flex-col justify-end">
                  <div className="text-white/70 text-[10px] uppercase tracking-widest">{c.industry}</div>
                  <div className="text-white font-display font-bold text-lg mt-1">{c.client}</div>
                </div>
                <div className="p-5">
                  <p className="text-sm font-semibold">{c.result}</p>
                  <span className="inline-flex items-center text-xs font-semibold text-brand mt-3 group-hover:underline">
                    Read story <ArrowRight className="ml-1 h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>


      <section className="py-16 border-t">
        <div className="container-x max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold font-display">Services used in this project</h2>
          <p className="mt-2 text-muted-foreground">Explore the growth channels behind these results.</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-brand">
            <Link to="/services/$slug" params={{ slug: "seo" }} className="hover:underline">SEO services</Link>
            <Link to="/services/$slug" params={{ slug: "ppc" }} className="hover:underline">PPC advertising</Link>
            <Link to="/services/$slug" params={{ slug: "cro" }} className="hover:underline">Conversion rate optimization</Link>
            <Link to="/services/$slug" params={{ slug: "content-marketing" }} className="hover:underline">Content marketing</Link>
            <Link to="/case-studies" className="hover:underline">All case studies</Link>
            <Link to="/industries" className="hover:underline">Industries we serve</Link>
            <Link to="/pricing" className="hover:underline">Pricing plans</Link>
            <Link to="/contact" className="hover:underline">Book a free consultation</Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
