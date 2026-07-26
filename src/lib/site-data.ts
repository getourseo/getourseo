import {
  Search, MapPin, MousePointerClick, Share2, Code2, TrendingUp,
  FileText, Mail, Target, LineChart, HeartPulse, Home as HomeIcon,
  ShoppingBag, Cloud, Landmark, GraduationCap, Plane, UtensilsCrossed,
  Scale, Factory, Rocket, Store, Building2,
} from "lucide-react";

export const services = [
  { slug: "seo", name: "Search Engine Optimization", short: "SEO", icon: Search, tagline: "Rank higher on Google and drive qualified organic traffic.", color: "from-blue-500 to-indigo-600" },
  { slug: "local-seo", name: "Local SEO", short: "Local SEO", icon: MapPin, tagline: "Dominate local search and Google Maps in your target cities.", color: "from-emerald-500 to-teal-600" },
  { slug: "ppc", name: "PPC Advertising", short: "PPC", icon: MousePointerClick, tagline: "High-ROAS Google, Meta and LinkedIn ad campaigns.", color: "from-orange-500 to-red-500" },
  { slug: "social-media", name: "Social Media Marketing", short: "Social Media", icon: Share2, tagline: "Build audience, engagement and conversions across platforms.", color: "from-pink-500 to-fuchsia-600" },
  { slug: "website-development", name: "Website Development", short: "Websites", icon: Code2, tagline: "Fast, SEO-friendly, high-converting websites & storefronts.", color: "from-cyan-500 to-blue-600" },
  { slug: "performance-marketing", name: "Performance Marketing", short: "Performance", icon: TrendingUp, tagline: "Full-funnel growth: leads, sales and measurable ROI.", color: "from-violet-500 to-purple-600" },
  { slug: "content-marketing", name: "Content Marketing", short: "Content", icon: FileText, tagline: "SEO content, blogs and copy that ranks and converts.", color: "from-amber-500 to-orange-600" },
  { slug: "email-marketing", name: "Email Marketing", short: "Email", icon: Mail, tagline: "Automated flows and newsletters that drive repeat revenue.", color: "from-sky-500 to-blue-600" },
  { slug: "cro", name: "Conversion Rate Optimization", short: "CRO", icon: Target, tagline: "Turn more of your existing traffic into paying customers.", color: "from-lime-500 to-emerald-600" },
  { slug: "analytics", name: "Analytics & Reporting", short: "Analytics", icon: LineChart, tagline: "GA4, GTM, Looker Studio dashboards and clear reporting.", color: "from-slate-500 to-gray-700" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceDetails: Record<string, {
  hero: string;
  benefits: string[];
  deliverables: string[];
  process: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}> = {
  seo: {
    hero: "Our SEO team combines technical, on-page and off-page expertise to deliver sustainable rankings, qualified organic traffic and pipeline that compounds month over month.",
    benefits: ["Higher rankings for high-intent keywords", "Sustainable, compounding organic traffic", "Improved Core Web Vitals & UX", "Authoritative backlink profile", "Transparent monthly reporting"],
    deliverables: ["Technical SEO audit", "On-page optimization (title, meta, schema, internal linking)", "Off-page & digital PR link building", "Content optimization & briefs", "Keyword research & mapping", "Competitor gap analysis", "Core Web Vitals fixes", "International & enterprise SEO", "Monthly performance reports"],
    process: [
      { title: "Discovery", desc: "Business goals, ICP, target keywords, competitors and technical baseline." },
      { title: "Audit & Strategy", desc: "Full technical/on-page/off-page audit and a 90-day growth roadmap." },
      { title: "Implementation", desc: "Fixes, content, link building and ongoing on-page optimization." },
      { title: "Reporting", desc: "Transparent monthly reports with rankings, traffic and revenue impact." },
    ],
    faqs: [
      { q: "How long until I see SEO results?", a: "Most clients see meaningful traction in 3–4 months, with compounding results from month 6 onward. Local and niche keywords can move within weeks." },
      { q: "Do you use white-hat SEO only?", a: "Yes. 100% white-hat, Google-guideline compliant. We never touch PBNs or spammy tactics." },
      { q: "Do you work with global clients?", a: "Yes — we serve clients across India, the UK, US, UAE, Australia and the EU." },
    ],
  },
  "local-seo": { hero: "Own your city on Google Maps and local search. We help service businesses, clinics, restaurants and multi-location brands dominate their local market.", benefits: ["Top 3-pack Google Maps rankings", "More calls, direction requests and store visits", "Consistent citations across the web", "Higher review volume and star rating"], deliverables: ["Google Business Profile optimization", "Local citations & directory submissions", "Maps ranking & geo-grid tracking", "Review generation & management", "Local landing pages / location pages", "NAP consistency audit", "Local link building"], process: [{ title: "Local Audit", desc: "GBP, citations, reviews and local rank baseline." }, { title: "Optimization", desc: "Profile optimization, categories, services, posts, photos." }, { title: "Authority", desc: "Citations, local links and review generation." }, { title: "Track", desc: "Geo-grid rank tracking and monthly reporting." }], faqs: [{ q: "Do you handle multi-location brands?", a: "Yes — from 1 to 500+ locations, with per-location dashboards." }, { q: "Will you help us get more Google reviews?", a: "Absolutely. We set up a compliant review generation flow tuned to your business." }] },
  ppc: { hero: "Profitable, scalable paid media across Google, Meta, LinkedIn and beyond — engineered around your unit economics, not vanity metrics.", benefits: ["Predictable pipeline & sales", "Lower CPA, higher ROAS", "Full-funnel attribution", "Rapid experimentation velocity"], deliverables: ["Google Search, Display, Shopping, YouTube", "Meta (Facebook + Instagram) Ads", "LinkedIn Ads", "Remarketing & audience strategy", "Conversion tracking & GA4", "Landing pages & CRO", "A/B testing framework"], process: [{ title: "Account Audit", desc: "Existing accounts, tracking, unit economics and offer review." }, { title: "Strategy", desc: "Channel mix, campaign structure, creative & landing page plan." }, { title: "Launch", desc: "Build, QA, launch and stabilize campaigns within 7–14 days." }, { title: "Scale", desc: "Weekly optimization, creative refresh and budget scaling." }], faqs: [{ q: "What's the minimum ad spend to work with you?", a: "We recommend a minimum media budget of $2,000/month per channel for meaningful data velocity." }] },
  "social-media": { hero: "Beautiful, on-brand social content and community management that grows audience, engagement and pipeline — not just followers.", benefits: ["On-brand creative every week", "Higher engagement & saves", "Consistent posting cadence", "Community that converts"], deliverables: ["Profile optimization across platforms", "Monthly content calendar", "Creative design (posts, reels, carousels)", "Copywriting & captions", "Community management", "Hashtag & trend research", "Monthly performance reporting"], process: [{ title: "Brand Audit", desc: "Voice, visual identity, audience and competitor benchmark." }, { title: "Content Strategy", desc: "Pillars, formats, calendar and posting cadence." }, { title: "Production", desc: "Design, copy and scheduling every month." }, { title: "Grow", desc: "Community management, insights and iteration." }], faqs: [{ q: "Which platforms do you cover?", a: "Facebook, Instagram, LinkedIn, X/Twitter, Pinterest, Threads and YouTube Shorts." }] },
  "website-development": { hero: "Blazing-fast, SEO-friendly websites and storefronts built to convert — from marketing sites to complex e-commerce.", benefits: ["90+ PageSpeed & Core Web Vitals", "Built-in SEO best practices", "Conversion-optimized UX", "Easy-to-manage CMS"], deliverables: ["Business, corporate & landing pages", "WordPress, Shopify, WooCommerce", "Custom development (React, Next, TanStack)", "Speed & Core Web Vitals optimization", "Security hardening & maintenance", "Analytics & conversion tracking setup"], process: [{ title: "Discovery", desc: "Goals, sitemap, content strategy and design references." }, { title: "Design", desc: "Wireframes and high-fidelity UI in Figma." }, { title: "Build", desc: "Development, QA, SEO baseline and content." }, { title: "Launch", desc: "Go-live, analytics, and post-launch optimization." }], faqs: [{ q: "How long does a website take?", a: "Typical marketing sites: 4–8 weeks. E-commerce and custom builds: 8–14 weeks." }] },
  "performance-marketing": { hero: "Full-funnel growth engineering — lead gen, sales funnels, paid media and CRO working together to hit predictable revenue targets.", benefits: ["Predictable lead & sales pipeline", "Better ROAS across channels", "Marketing automation that scales", "Executive-ready dashboards"], deliverables: ["Lead generation & sales funnels", "Meta, Google, TikTok, LinkedIn Ads", "Landing pages & CRO", "Marketing automation (email/SMS)", "Attribution & analytics", "ROAS optimization"], process: [{ title: "Diagnose", desc: "Funnel, offer, tracking and unit economics." }, { title: "Design", desc: "Full-funnel plan: acquisition → nurture → conversion." }, { title: "Deploy", desc: "Launch campaigns, funnels and automations." }, { title: "Scale", desc: "Weekly optimization loops focused on ROAS." }], faqs: [{ q: "Do you sign performance-based contracts?", a: "For qualifying accounts, yes — we offer hybrid retainer + performance models." }] },
  "content-marketing": { hero: "Search-optimized content that ranks, educates your audience and drives them into your funnel — without the fluff.", benefits: ["Content that ranks and converts", "Consistent editorial cadence", "Topical authority in your niche", "Repurposable across channels"], deliverables: ["SEO content & blog articles", "Landing page & sales copy", "Email content", "Case studies & whitepapers", "Press releases", "Editorial calendar & briefs"], process: [{ title: "Research", desc: "Keyword clusters, SERP intent, topical map." }, { title: "Briefs", desc: "Detailed SEO briefs with outlines and internal links." }, { title: "Production", desc: "Writing, editing, media, SEO on-page." }, { title: "Distribute", desc: "Publishing, repurposing and link building." }], faqs: [{ q: "Is content written by humans or AI?", a: "Written by expert human writers, then edited and SEO-optimized. AI is used only for research assistance." }] },
  "email-marketing": { hero: "Email & SMS flows that turn subscribers into repeat buyers — from welcome journeys to abandoned cart, winback and lifecycle campaigns.", benefits: ["Higher LTV & repeat revenue", "Recovered lost carts & sessions", "Better deliverability", "Segmented, personalized comms"], deliverables: ["Klaviyo / Mailchimp / HubSpot setup", "Welcome & onboarding series", "Abandoned cart & browse flows", "Newsletter & campaign design", "Segmentation & personalization", "Reporting & A/B testing"], process: [{ title: "Audit", desc: "Deliverability, list health, current flows and revenue." }, { title: "Strategy", desc: "Flow map, segmentation and campaign calendar." }, { title: "Build", desc: "Design, copy, automation and A/B tests." }, { title: "Optimize", desc: "Monthly reporting and continuous testing." }], faqs: [{ q: "Which platforms do you work with?", a: "Klaviyo, Mailchimp, ActiveCampaign, HubSpot, Brevo and more." }] },
  cro: { hero: "Turn more of your existing traffic into revenue with rigorous experimentation, heatmaps, session replay and UX-led optimization.", benefits: ["Higher conversion rate", "Lower CAC & better ROAS", "Data-informed UX decisions", "Compounding lifts month over month"], deliverables: ["Landing page audit & redesign", "Heatmaps & session recordings", "A/B & multivariate testing", "Funnel analytics", "UX & UI improvements", "Test roadmap & documentation"], process: [{ title: "Baseline", desc: "Analytics, heatmaps and user research." }, { title: "Hypothesize", desc: "Prioritized test roadmap by impact & effort." }, { title: "Test", desc: "Design, build and run experiments." }, { title: "Learn & Scale", desc: "Document wins and ship them site-wide." }], faqs: [{ q: "What traffic volume do I need for CRO?", a: "Roughly 5,000+ monthly visits on the target page for statistically valid tests." }] },
  analytics: { hero: "Clean data, honest reporting. We set up GA4, GTM and Looker Studio dashboards so you always know what's working and what to fix.", benefits: ["Reliable, first-party tracking", "Executive-ready dashboards", "Actionable, jargon-free reports", "Full-funnel visibility"], deliverables: ["GA4 setup & configuration", "Google Tag Manager implementation", "Server-side tracking (when needed)", "Looker Studio dashboards", "Custom event & conversion tracking", "Monthly performance reports"], process: [{ title: "Audit", desc: "Current tracking, gaps and data quality." }, { title: "Plan", desc: "Measurement plan tied to business KPIs." }, { title: "Implement", desc: "GA4, GTM, server-side, dashboards." }, { title: "Report", desc: "Ongoing reporting and insights." }], faqs: [{ q: "Do you help with server-side tracking?", a: "Yes — we deploy server-side GTM for iOS 14+/cookie-loss resilient tracking." }] },
};

export const industries = [
  { slug: "healthcare", name: "Healthcare", icon: HeartPulse, blurb: "Clinics, hospitals, wellness brands." },
  { slug: "real-estate", name: "Real Estate", icon: HomeIcon, blurb: "Developers, brokers, marketplaces." },
  { slug: "ecommerce", name: "E-commerce", icon: ShoppingBag, blurb: "DTC brands, marketplaces, Shopify." },
  { slug: "saas", name: "SaaS", icon: Cloud, blurb: "B2B & B2C SaaS growth." },
  { slug: "finance", name: "Finance", icon: Landmark, blurb: "Fintech, insurance, wealth." },
  { slug: "education", name: "Education", icon: GraduationCap, blurb: "Edtech, coaching, universities." },
  { slug: "travel", name: "Travel", icon: Plane, blurb: "OTAs, tour operators, hospitality." },
  { slug: "restaurants", name: "Restaurants", icon: UtensilsCrossed, blurb: "Chains, cloud kitchens, cafés." },
  { slug: "law-firms", name: "Law Firms", icon: Scale, blurb: "Legal practices & consultants." },
  { slug: "manufacturing", name: "Manufacturing", icon: Factory, blurb: "B2B industrial & exporters." },
  { slug: "startups", name: "Startups", icon: Rocket, blurb: "Seed to Series B growth." },
  { slug: "local", name: "Local Businesses", icon: Store, blurb: "Multi-location & franchises." },
  { slug: "enterprise", name: "Enterprise", icon: Building2, blurb: "Global brands & corporates." },
] as const;

export const caseStudies = [
  { slug: "saas-organic-growth", client: "NimbusOps (SaaS)", industry: "SaaS", challenge: "Flat organic traffic and rising CAC.", result: "+312% organic traffic, 4.1x pipeline in 9 months.", metrics: [{ k: "Organic Traffic", v: "+312%" }, { k: "MQLs", v: "+248%" }, { k: "ROAS", v: "6.8x" }] },
  { slug: "dtc-scale-meta-google", client: "Sable & Co. (DTC)", industry: "E-commerce", challenge: "Scale paid ads profitably beyond $50k/mo.", result: "Scaled to $310k/mo ad spend at 4.2 ROAS.", metrics: [{ k: "Ad Spend", v: "6.2x" }, { k: "ROAS", v: "4.2x" }, { k: "AOV", v: "+18%" }] },
  { slug: "local-clinic-google-maps", client: "BrightSmile Dental", industry: "Healthcare", challenge: "Invisible on Google Maps in 4 cities.", result: "Top 3-pack in 87% of tracked local keywords.", metrics: [{ k: "Calls", v: "+412%" }, { k: "Direction Req.", v: "+380%" }, { k: "Reviews", v: "5x" }] },
  { slug: "b2b-linkedin-pipeline", client: "Axon Analytics (B2B)", industry: "SaaS", challenge: "Needed enterprise pipeline within 90 days.", result: "$1.9M pipeline generated in the first 4 months.", metrics: [{ k: "Pipeline", v: "$1.9M" }, { k: "SQLs", v: "+286%" }, { k: "CPL", v: "-41%" }] },
  { slug: "shopify-cro-uplift", client: "Vermeil Skin", industry: "E-commerce", challenge: "Traffic growing but CVR stuck at 1.4%.", result: "Doubled CVR to 2.9% in 12 weeks with CRO.", metrics: [{ k: "CVR", v: "+107%" }, { k: "Revenue", v: "+156%" }, { k: "AOV", v: "+22%" }] },
  { slug: "law-firm-local-authority", client: "Halden & Ross Legal", industry: "Law", challenge: "Compete with national firms on local intent.", result: "#1 rankings for 34 high-intent keywords.", metrics: [{ k: "Leads", v: "+540%" }, { k: "Cases Signed", v: "+220%" }, { k: "Cost/Lead", v: "-63%" }] },
];

export const testimonials = [
  { name: "Priya Nair", role: "Head of Growth, NimbusOps", quote: "GetOurSEO transformed our organic channel from an afterthought into our #1 pipeline source. Genuinely strategic, not just executional." },
  { name: "Daniel Whitfield", role: "Founder, Sable & Co.", quote: "The team scaled our paid accounts from $50k to $310k/mo without breaking ROAS. Rare combination of creative and analytical." },
  { name: "Aarav Mehta", role: "Marketing Director, BrightSmile", quote: "We went from invisible on Maps to owning the local pack in 4 cities. Calls have never been higher." },
  { name: "Sarah Klein", role: "CMO, Axon Analytics", quote: "They generated real enterprise pipeline in under 90 days. Their attribution and reporting is best-in-class." },
  { name: "Meera Iyer", role: "Founder, Vermeil Skin", quote: "The CRO work paid for a year of retainer in the first month. Precise, hypothesis-driven, and honest about what didn't work." },
];

export const stats = [
  { v: "500+", k: "Projects Delivered" },
  { v: "250+", k: "Happy Clients" },
  { v: "7+", k: "Years Experience" },
  { v: "40+", k: "Industries Served" },
  { v: "95%", k: "Client Retention" },
  { v: "4.9★", k: "Average Rating" },
];

export const pricingPlans = {
  seo: {
    title: "SEO Plans",
    tiers: [
      { name: "Starter", price: "$299", tag: "Perfect for small businesses", features: ["Website SEO audit", "20 keywords research", "On-page SEO (10 pages)", "Technical SEO basics", "Search Console & GA4 setup", "Monthly SEO report", "Email support"] },
      { name: "Gold", price: "$599", popular: true, tag: "Growing businesses", features: ["Everything in Starter", "50 keywords", "30 pages optimization", "Advanced technical SEO", "Competitor analysis", "Link building", "Content optimization", "Local SEO + GBP", "Biweekly reports", "Dedicated account manager"] },
      { name: "Premium", price: "$999", tag: "Scale-ups & enterprise", features: ["Everything in Gold", "Unlimited pages", "100+ keywords", "Advanced link building & digital PR", "International SEO", "CRO recommendations", "Monthly strategy call", "Priority support", "AI SEO optimization", "Quarterly growth roadmap"] },
    ],
  },
  ppc: { title: "PPC Plans", tiers: [
    { name: "Starter", price: "$399", tag: "1 channel, up to $5k ad spend", features: ["Google Ads OR Meta Ads", "Up to 3 campaigns", "Conversion tracking", "Weekly optimization", "Monthly report"] },
    { name: "Gold", price: "$799", popular: true, tag: "Multi-channel growth", features: ["Google + Meta Ads", "Up to $25k ad spend", "Landing page recommendations", "A/B testing", "Biweekly reports", "Dedicated manager"] },
    { name: "Premium", price: "$1,499", tag: "Scale & full funnel", features: ["Unlimited channels", "$25k–$250k+ ad spend", "Creative production", "Advanced attribution", "CRO recommendations", "Weekly strategy call"] },
  ] },
  local: { title: "Local SEO Plans", tiers: [
    { name: "Starter", price: "$249", tag: "1 location", features: ["GBP optimization", "20 citations", "5 location keywords", "Review generation setup", "Monthly report"] },
    { name: "Gold", price: "$499", popular: true, tag: "Up to 3 locations", features: ["Everything in Starter", "50 citations / location", "Geo-grid rank tracking", "Local link building", "Local landing pages"] },
    { name: "Premium", price: "$899", tag: "Multi-location", features: ["Up to 10 locations", "Advanced local link building", "Reputation management", "Priority support"] },
  ] },
  social: { title: "Social Media Plans", tiers: [
    { name: "Starter", price: "$349", tag: "2 platforms", features: ["12 posts / month", "Profile optimization", "Basic engagement", "Monthly report"] },
    { name: "Gold", price: "$699", popular: true, tag: "3 platforms", features: ["20 posts + 4 reels", "Community management", "Content calendar", "Biweekly report"] },
    { name: "Premium", price: "$1,199", tag: "4+ platforms", features: ["30+ posts + reels", "Creative design & video", "Influencer coordination", "Weekly strategy call"] },
  ] },
  web: { title: "Website Development", tiers: [
    { name: "Starter", price: "$999", tag: "Landing / small business", features: ["Up to 5 pages", "Responsive design", "Basic SEO setup", "Contact form", "1 revision round"] },
    { name: "Gold", price: "$2,499", popular: true, tag: "Business & corporate", features: ["Up to 15 pages", "Custom design", "Blog / CMS", "Advanced SEO setup", "Speed optimization", "3 revision rounds"] },
    { name: "Premium", price: "$4,999+", tag: "E-commerce & custom", features: ["Shopify / Woo / custom", "Custom integrations", "Payment gateway", "Advanced analytics", "Ongoing maintenance"] },
  ] },
  performance: { title: "Performance Marketing", tiers: [
    { name: "Starter", price: "$799", tag: "Lead-gen focus", features: ["1 funnel", "Meta or Google Ads", "1 landing page", "Basic automation", "Monthly report"] },
    { name: "Gold", price: "$1,499", popular: true, tag: "Multi-channel", features: ["Up to 3 funnels", "Meta + Google + LinkedIn", "3 landing pages", "Advanced automation", "Biweekly strategy"] },
    { name: "Premium", price: "$2,999+", tag: "Full-stack growth", features: ["Unlimited funnels", "All channels", "Custom creative", "CRO + attribution", "Weekly strategy"] },
  ] },
  content: { title: "Content Marketing", tiers: [
    { name: "Starter", price: "$399", tag: "Content essentials", features: ["4 SEO blog articles", "Keyword research", "On-page optimization", "Monthly report"] },
    { name: "Gold", price: "$799", popular: true, tag: "Content engine", features: ["8 SEO articles", "1 case study / month", "Landing page copy", "Editorial calendar"] },
    { name: "Premium", price: "$1,499", tag: "Authority builder", features: ["12+ articles", "Whitepapers & guides", "PR & outreach", "Content distribution"] },
  ] },
};

export const clientLogos = [
  "Nimbus", "Sable & Co.", "Axon", "BrightSmile", "Vermeil", "Halden Legal",
  "Northwind", "Kite", "Orbit", "Solstice", "Meridian", "Cascade",
];

export const process6 = [
  { n: "01", t: "Discovery", d: "Understand your business, goals, ICP and current performance." },
  { n: "02", t: "Research", d: "Market, competitor, keyword and technical research." },
  { n: "03", t: "Strategy", d: "A 90-day growth roadmap with clear KPIs." },
  { n: "04", t: "Implementation", d: "Execution across SEO, ads, content and web." },
  { n: "05", t: "Optimization", d: "Weekly testing, iteration and scaling of what works." },
  { n: "06", t: "Reporting", d: "Transparent monthly reports tied to revenue." },
];
