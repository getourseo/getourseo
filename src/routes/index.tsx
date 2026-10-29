import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Check, Search, MousePointerClick, Code2, ChartNoAxesCombined, Globe2, MapPin, ShieldCheck } from "lucide-react";
import studioImage from "@/assets/agency-studio.jpg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section, CtaBanner } from "@/components/site/section";
import { services, process6 } from "@/lib/site-data";
import { pageSchema, jsonLdScript } from "@/lib/seo";

const title = "Digital Marketing Agency in India | Concept Crew Agency";
const description = "Concept Crew Agency is a New Delhi digital marketing agency with seven years of experience in SEO, paid ads, content and conversion-focused websites.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: "https://conceptcrewagency.com/" }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title }, { name: "twitter:description", content: description }],
    links: [{ rel: "canonical", href: "https://conceptcrewagency.com/" }],
    scripts: [jsonLdScript(pageSchema("/", title, description))],
  }),
  component: Home,
});

const pillars = [
  { icon: Search, number: "01", title: "Be found.", text: "Connect with customers searching for what you do through technical SEO, local search and useful content.", slug: "seo" },
  { icon: MousePointerClick, number: "02", title: "Build demand.", text: "Reach the right audiences with focused Google and social advertising, creative and landing pages.", slug: "ppc" },
  { icon: Code2, number: "03", title: "Turn clicks into action.", text: "Give every visitor a clear next step with fast websites and conversion-focused experiences.", slug: "website-development" },
  { icon: ChartNoAxesCombined, number: "04", title: "Know what works.", text: "Connect your campaigns to meaningful conversions with GA4, tracking and straightforward reporting.", slug: "analytics" },
];
const faqs = [
  { q: "What does Concept Crew Agency do?", a: "We are a digital marketing agency based in New Delhi, India. Our services include SEO, local SEO, paid advertising, social media, website development, performance marketing, content, email marketing, conversion optimization and analytics." },
  { q: "How experienced is your agency?", a: "Concept Crew Agency has seven years of digital marketing agency experience. We combine search, advertising, content and website work in one coordinated strategy." },
  { q: "Can SEO help a business appear in AI search?", a: "Clear, crawlable pages, accurate business information, useful original content and descriptive structured data help search systems understand your website. These foundations also support AI search discovery, but no agency can guarantee rankings or AI citations." },
  { q: "How much do digital marketing services cost?", a: "Our pricing page lists the available service plans and their deliverables. The right investment depends on your goals, channels and project scope. Advertising media budgets are separate from management fees." },
  { q: "How do I get started?", a: "Try our AI SEO audit for prioritized website recommendations, or email info@conceptcrewagency.com to discuss your business and the services you need." },
];

function Home() {
  return <>
    <section className="agency-hero">
      <img src={studioImage} alt="Illustrative creative team collaborating on a website project" width={1920} height={1088} fetchPriority="high" className="agency-hero-image" />
      <div className="agency-hero-shade" />
      <div className="container-x agency-hero-content">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-hero-muted"><span className="h-2 w-2 bg-cta" /> Independent agency. Connected thinking.</div>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] text-hero-foreground md:text-7xl">Concept Crew<br /><span className="text-cta">Agency.</span></h1>
        <p className="mt-6 max-w-xl text-xl font-medium text-hero-foreground md:text-2xl">More visibility. Better leads.<br />Marketing that moves your business.</p>
        <p className="mt-4 max-w-md text-base leading-relaxed text-hero-muted">Seven years of connecting SEO, paid media, content and websites into one focused growth strategy.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-cta text-cta-foreground hover:bg-cta/90"><Link to="/seo-audit">Get my free SEO audit <ArrowUpRight className="ml-3 h-4 w-4" /></Link></Button>
          <Button asChild size="lg" variant="outline" className="border-hero-muted/50 bg-transparent text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"><Link to="/contact">Let's talk growth <ArrowRight className="ml-3 h-4 w-4" /></Link></Button>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-hero-muted"><span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-cta" /> New Delhi, India</span><span className="flex items-center gap-2"><Globe2 className="h-3.5 w-3.5 text-cta" /> Working worldwide</span><span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-cta" /> Transparent reporting</span></div>
      </div>
      <div className="agency-hero-bottom container-x"><span>SEARCH → STRATEGY → CREATIVE → CONVERSION</span><span className="hidden md:block">ONE CREW. EVERY CHANNEL.</span></div>
    </section>

    <section className="border-b bg-background py-8"><div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><p className="max-w-xs text-sm text-muted-foreground">Built around the platforms<br /><strong className="font-medium text-foreground">your customers already use.</strong></p><div className="flex flex-wrap items-center gap-x-8 gap-y-4 font-display text-xl font-semibold"><span>Google Ads</span><span>Meta</span><span>Shopify</span><span>WordPress</span><span className="text-muted-foreground">GA4</span></div></div></section>

    <Section eyebrow="The connected advantage" title={<>Not more marketing.<br /><span className="text-brand">Better-connected marketing.</span></>} subtitle="Your search strategy, ads and website shouldn't work in silos. We bring the pieces together around your business goals.">
      <div className="grid gap-0 md:grid-cols-2 lg:grid-cols-4">{pillars.map(({ icon: Icon, number, title: name, text, slug }) => <Link key={slug} to="/services/$slug" params={{ slug }} className="growth-pillar group"><div className="flex items-center justify-between"><Icon className="h-7 w-7 text-brand" /><span className="font-mono text-xs text-muted-foreground">/{number}</span></div><h3 className="mt-8 text-xl font-semibold">{name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p><ArrowUpRight className="mt-6 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></Link>)}</div>
    </Section>

    <section className="bg-surface py-20"><div className="container-x"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><span className="section-eyebrow">Our expertise</span><h2 className="mt-4 text-4xl font-semibold md:text-5xl">Every channel.<br />One clear direction.</h2></div><Button asChild variant="outline"><Link to="/services">Explore our services <ArrowUpRight className="ml-3 h-4 w-4" /></Link></Button></div><div className="mt-12 grid gap-x-12 md:grid-cols-2">{services.map((service, index) => <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }} className="service-line group"><span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span><div className="min-w-0"><h3 className="text-lg font-semibold group-hover:text-brand">{service.name}</h3><p className="mt-1 text-sm text-muted-foreground">{service.tagline}</p></div><ArrowUpRight className="h-5 w-5 shrink-0 text-brand" /></Link>)}</div></div></section>

    <section className="search-section py-20"><div className="container-x grid gap-12 lg:grid-cols-2"><div><span className="section-eyebrow text-cta">Search is changing</span><h2 className="mt-5 text-4xl font-semibold text-hero-foreground md:text-5xl">Be understood.<br />Not just indexed.</h2><p className="mt-6 max-w-lg leading-relaxed text-hero-muted">From Google results to AI-generated answers, discovery starts with a website that clearly explains who you are, what you do and how you help.</p><Button asChild className="mt-8 bg-cta text-cta-foreground hover:bg-cta/90"><Link to="/seo-audit">Check your website <ArrowUpRight className="ml-3 h-4 w-4" /></Link></Button></div><div className="divide-y divide-hero-muted/20">{[{ n: "01", t: "A strong technical foundation", d: "Crawlable pages, fast experiences, clear page titles and logical internal links." }, { n: "02", t: "Content with a clear answer", d: "Helpful explanations, focused service pages and answers to genuine customer questions." }, { n: "03", t: "An identity search can connect", d: "Consistent business information and structured data that reflects the content on your pages." }].map(item => <div key={item.n} className="flex gap-5 py-6 first:pt-0"><span className="pt-1 font-mono text-xs text-cta">{item.n}</span><div><h3 className="text-xl font-medium text-hero-foreground">{item.t}</h3><p className="mt-2 text-sm leading-relaxed text-hero-muted">{item.d}</p></div></div>)}<p className="pt-5 text-xs leading-relaxed text-hero-muted">Rankings and AI citations depend on the search platform and competition; neither is guaranteed.</p></div></div></section>

    <Section eyebrow="How we work" title="Good growth starts with a plan." subtitle="A clear process from the first conversation to the next improvement."><div className="grid gap-x-10 gap-y-8 md:grid-cols-3">{process6.map(p => <div key={p.n} className="border-t pt-5"><span className="font-mono text-sm text-brand">{p.n}</span><h3 className="mt-3 text-xl font-semibold">{p.t}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p></div>)}</div></Section>

    <section className="border-y bg-surface py-14"><div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:items-center"><div className="flex items-end gap-4"><span className="font-display text-7xl font-semibold text-brand">7</span><span className="pb-2 text-sm text-muted-foreground">years of agency<br />experience</span></div><div><h2 className="text-3xl font-semibold">A crew invested in your next chapter.</h2><p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Based in New Delhi and working with businesses in India and worldwide, we bring search, creative and performance marketing together.</p><Link to="/about" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand">Meet Concept Crew Agency <ArrowUpRight className="h-4 w-4" /></Link></div></div></section>

    <Section eyebrow="Before we begin" title="Questions? Let's clear them up."><div className="grid gap-10 lg:grid-cols-[1fr_2fr]"><div><p className="text-muted-foreground">A straightforward starting point for your next marketing decision.</p><Link to="/pricing" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">See service pricing <ArrowRight className="h-4 w-4" /></Link></div><Accordion type="single" collapsible>{faqs.map((faq, index) => <AccordionItem key={faq.q} value={`faq-${index}`}><AccordionTrigger className="text-left text-base font-semibold">{faq.q}</AccordionTrigger><AccordionContent className="leading-relaxed text-muted-foreground">{faq.a}</AccordionContent></AccordionItem>)}</Accordion></div></Section>
    <CtaBanner />
  </>;
}
