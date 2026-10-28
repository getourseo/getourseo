import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { ArrowRight } from "lucide-react";
import { Section, CtaBanner } from "@/components/site/section";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Digital Marketing Insights | Concept Crew Agency" },
      { name: "twitter:description", content: "SEO, PPC, AI search, content and analytics topics from Concept Crew Agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Blog — SEO, PPC, AI & Digital Marketing Insights | Concept Crew Agency" },
      { name: "description", content: "SEO, PPC, AI search, content and analytics topics from Concept Crew Agency." },
      { property: "og:title", content: "Blog — Concept Crew Agency" },
      { property: "og:description", content: "SEO, PPC, AI search, content and analytics topics from Concept Crew Agency." },
      { property: "og:url", content: "https://conceptcrewagency.com/blog" },
    ],
    scripts: [jsonLdScript(pageSchema("/blog", "Digital Marketing Insights | Concept Crew Agency", "SEO, PPC, AI search, content and analytics topics from Concept Crew Agency.", "CollectionPage"))],
    links: [{ rel: "canonical", href: "https://conceptcrewagency.com/blog" }],
  }),
  component: Blog,
});

const posts = [
  { title: "The 2026 SEO Playbook: What's Actually Working", cat: "SEO", read: "12 min read", excerpt: "AI Overviews, entity optimization and the new topical authority — a complete framework." },
  { title: "How Google's Latest Core Update Changed Ranking Signals", cat: "Google Updates", read: "8 min read", excerpt: "Winners, losers and what to do next based on 500+ tracked sites." },
  { title: "AI SEO: Prompting, LLM Retrieval and Structured Data", cat: "AI", read: "10 min read", excerpt: "How to make your content the source LLMs cite — with real examples." },
  { title: "Local SEO in 2026: Beyond the 3-Pack", cat: "SEO", read: "9 min read", excerpt: "New Maps ranking factors and how multi-location brands should adapt." },
  { title: "Building a High-Converting PPC Landing Page", cat: "PPC", read: "7 min read", excerpt: "The 12 elements every high-performing landing page needs." },
  { title: "The Complete GA4 + Server-Side Tracking Setup", cat: "Analytics", read: "14 min read", excerpt: "Ship first-party, iOS-resilient tracking in a weekend." },
  { title: "Social Commerce: The New Distribution Layer", cat: "Social Media", read: "6 min read", excerpt: "How DTC brands are turning Reels and TikToks into revenue." },
  { title: "Content Velocity vs. Content Quality: The Right Balance", cat: "Content Marketing", read: "8 min read", excerpt: "Why volume without quality is dead in a post-AI world." },
  { title: "Building Websites for Core Web Vitals", cat: "Website", read: "11 min read", excerpt: "A pragmatic guide to hitting 90+ PageSpeed and passing CWV." },
];

const categories = ["All", "SEO", "PPC", "Google Updates", "AI", "Social Media", "Content Marketing", "Analytics", "Website"];

function Blog() {
  return (
    <>
      <section className="py-20 md:py-28 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Blog</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">Marketing insights <span className="text-gradient-brand">that compound.</span></h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">Frameworks, playbooks and updates from our senior team.</p>
        </div>
      </section>

      <Section>
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button key={c} className="rounded-full border px-4 py-1.5 text-sm hover:bg-brand hover:text-white hover:border-brand transition">
              {c}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <article key={i} className="group rounded-2xl border bg-card overflow-hidden hover:shadow-xl transition cursor-pointer">
              <div className="h-40 gradient-brand relative">
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-brand text-[10px] font-semibold uppercase tracking-widest px-2 py-1 rounded-full">
                  {p.cat}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs text-muted-foreground">{p.read}</div>
                <h3 className="mt-2 font-semibold text-lg leading-snug group-hover:text-brand transition">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                <div className="mt-4 inline-flex items-center text-sm font-semibold text-brand gap-1 group-hover:gap-2 transition-all">
                  Read post <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display">Get the newsletter</h2>
          <p className="mt-3 text-muted-foreground">One growth playbook, in your inbox, every Sunday.</p>
          <form className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input type="email" required placeholder="you@company.com" className="flex-1 rounded-full border px-5 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-brand" />
            <button className="rounded-full bg-brand text-white font-semibold px-6 py-3 hover:bg-brand/90">Subscribe</button>
          </form>
        </div>
      </section>
          <InternalLinks keys={["seo","content","ppc","analytics","audit","services"]} title="Put these insights to work" subtitle="Related services and tools to action what you just read." />
</>
  );
}
