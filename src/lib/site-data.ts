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

export type CaseStudyDetail = {
  tagline: string;
  duration: string;
  services: string[];
  region: string;
  overview: string;
  challenge: string[];
  strategy: { title: string; desc: string }[];
  execution: string[];
  results: string[];
  timeline: { month: string; traffic: number; conversions: number }[];
  channelSplit: { label: string; value: number }[];
  screenshots: { title: string; caption: string }[];
  testimonial: { quote: string; name: string; role: string };
};

export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  "saas-organic-growth": {
    tagline: "From flat organic to a compounding pipeline engine.",
    duration: "9 months",
    services: ["SEO", "Content Marketing", "CRO"],
    region: "North America + EMEA",
    overview: "NimbusOps, a mid-market DevOps SaaS, was stuck at ~18k monthly organic visits with a shrinking share of voice against well-funded competitors. We rebuilt their topical map, shipped 60+ SEO-briefed articles, and re-architected product and solution pages around intent.",
    challenge: [
      "Flat organic traffic for 4 quarters despite content investment.",
      "Rising paid CAC eating into gross margin.",
      "Thin topical authority against 3 well-funded competitors.",
      "Product pages targeting brand terms only, missing bottom-funnel intent.",
    ],
    strategy: [
      { title: "Topical Authority", desc: "Mapped 14 pillar clusters covering the full buyer journey — problem-aware to product-aware." },
      { title: "Programmatic Pages", desc: "Launched 240+ integration and comparison pages targeting long-tail commercial intent." },
      { title: "Digital PR", desc: "Earned links from TechCrunch, InfoQ and DevOps.com through original research reports." },
      { title: "On-page CRO", desc: "Rebuilt solution pages with intent-matched CTAs and social proof modules." },
    ],
    execution: [
      "Full technical audit + Core Web Vitals remediation (LCP 3.8s → 1.6s).",
      "Schema markup deployed across product, article and FAQ templates.",
      "60 long-form articles authored by subject-matter experts.",
      "Internal linking overhaul across 900+ URLs using a hub-and-spoke model.",
      "Backlink acquisition via data studies, expert roundups and podcast placements.",
    ],
    results: [
      "+312% organic traffic in 9 months (18k → 74k monthly sessions).",
      "+248% MQLs from organic at 41% lower blended CAC.",
      "4.1x sales pipeline attributed to organic + content channels.",
      "Top 3 rankings for 187 commercial-intent keywords.",
      "Domain rating grew from 42 → 61.",
    ],
    timeline: [
      { month: "M1", traffic: 18, conversions: 22 },
      { month: "M2", traffic: 21, conversions: 28 },
      { month: "M3", traffic: 27, conversions: 39 },
      { month: "M4", traffic: 34, conversions: 48 },
      { month: "M5", traffic: 41, conversions: 55 },
      { month: "M6", traffic: 52, conversions: 63 },
      { month: "M7", traffic: 60, conversions: 68 },
      { month: "M8", traffic: 68, conversions: 72 },
      { month: "M9", traffic: 74, conversions: 77 },
    ],
    channelSplit: [
      { label: "Organic Search", value: 62 },
      { label: "Direct", value: 18 },
      { label: "Referral", value: 12 },
      { label: "Social", value: 8 },
    ],
    screenshots: [
      { title: "GSC Performance", caption: "9-month impressions and clicks curve from Search Console." },
      { title: "Rankings Dashboard", caption: "Top-3 keyword coverage across the tracked cluster set." },
      { title: "Pipeline Report", caption: "Organic-attributed pipeline in HubSpot, month over month." },
    ],
    testimonial: {
      quote: "Concept Crew Agency transformed our organic channel from an afterthought into our #1 pipeline source. Genuinely strategic, not just executional.",
      name: "Priya Nair", role: "Head of Growth, NimbusOps",
    },
  },
  "dtc-scale-meta-google": {
    tagline: "Scaled a DTC brand from $50k to $310k/mo — profitably.",
    duration: "6 months",
    services: ["Paid Media", "Creative", "CRO"],
    region: "US + UK",
    overview: "Sable & Co. had product-market fit but couldn't crack the $50k/mo ceiling without ROAS collapsing. We rebuilt account structure, launched a creative testing engine, and layered a full-funnel measurement stack.",
    challenge: [
      "ROAS crashed every time spend crossed $50k/mo.",
      "One over-reliant hero creative running for 90+ days.",
      "No incrementality view — attribution disagreements across platforms.",
      "Landing pages built for desktop; 78% of traffic was mobile.",
    ],
    strategy: [
      { title: "Account Restructure", desc: "Consolidated 40 ad sets into a broad + Advantage+ core with clean CBO." },
      { title: "Creative Engine", desc: "Shipped 12 net-new concepts per week across UGC, static and motion." },
      { title: "Full-Funnel Measurement", desc: "Deployed server-side tracking + Northbeam for incrementality clarity." },
      { title: "LP + Offer Testing", desc: "Redesigned mobile-first PDPs with a 6-week test roadmap." },
    ],
    execution: [
      "Meta CAPI + server-side GTM live in week 2.",
      "New PDPs launched with A/B test on above-the-fold layout.",
      "Weekly creative sprints producing 48 assets/month.",
      "Google Performance Max split by product margin tiers.",
      "Email + SMS flows synced to paid audiences for post-purchase LTV.",
    ],
    results: [
      "Ad spend scaled from $50k → $310k monthly (6.2x).",
      "Blended ROAS held at 4.2x through scale.",
      "AOV lifted from $68 → $80 via bundle offers (+18%).",
      "New customer CAC reduced 27% despite scale.",
      "MER improved from 2.9x → 4.0x.",
    ],
    timeline: [
      { month: "M1", traffic: 50, conversions: 35 },
      { month: "M2", traffic: 88, conversions: 62 },
      { month: "M3", traffic: 140, conversions: 98 },
      { month: "M4", traffic: 200, conversions: 148 },
      { month: "M5", traffic: 260, conversions: 198 },
      { month: "M6", traffic: 310, conversions: 245 },
    ],
    channelSplit: [
      { label: "Meta Ads", value: 55 },
      { label: "Google Ads", value: 30 },
      { label: "TikTok", value: 10 },
      { label: "Email/SMS", value: 5 },
    ],
    screenshots: [
      { title: "Meta Ads Manager", caption: "$310k spend at 4.2 ROAS, weekly view." },
      { title: "Northbeam Dashboard", caption: "Incrementality-adjusted channel ROAS." },
      { title: "Shopify Sales", caption: "Revenue trajectory over 6 months." },
    ],
    testimonial: {
      quote: "The team scaled our paid accounts from $50k to $310k/mo without breaking ROAS. Rare combination of creative and analytical.",
      name: "Daniel Whitfield", role: "Founder, Sable & Co.",
    },
  },
  "local-clinic-google-maps": {
    tagline: "From invisible to #1 in the Google local pack — across 4 cities.",
    duration: "5 months",
    services: ["Local SEO", "Reputation", "GBP"],
    region: "India (multi-city)",
    overview: "BrightSmile Dental operated 4 clinics but wasn't ranking in the Maps 3-pack for any of them. We optimized GBP profiles, built local citations, and launched a compliant review generation flow that 5x'd review volume.",
    challenge: [
      "Zero Maps visibility across 4 cities despite 8+ years in business.",
      "Inconsistent NAP across 90+ directories.",
      "Under 20 reviews per location, no active review flow.",
      "Website not location-segmented.",
    ],
    strategy: [
      { title: "GBP Optimization", desc: "Rebuilt every profile with correct categories, services, photos and weekly posts." },
      { title: "Citation Cleanup", desc: "Fixed NAP across 120 directories and built 40 new local citations." },
      { title: "Review Engine", desc: "Automated post-appointment SMS asking for reviews, fully compliance-safe." },
      { title: "Location Pages", desc: "Launched city-specific service pages with schema markup." },
    ],
    execution: [
      "GBP audit + full rebuild across all 4 profiles.",
      "Geo-grid rank tracking deployed for 60 keywords per location.",
      "Review generation SMS flow live in week 3.",
      "12 city-specific blog articles.",
      "Local link building via community sponsorships and press.",
    ],
    results: [
      "Top 3-pack in 87% of tracked local keywords.",
      "Calls from GBP up 412% across 4 clinics.",
      "Direction requests up 380% quarter over quarter.",
      "Reviews grew 5x (average rating 4.8★).",
      "New patient bookings up 214%.",
    ],
    timeline: [
      { month: "M1", traffic: 12, conversions: 18 },
      { month: "M2", traffic: 22, conversions: 34 },
      { month: "M3", traffic: 41, conversions: 62 },
      { month: "M4", traffic: 58, conversions: 84 },
      { month: "M5", traffic: 72, conversions: 96 },
    ],
    channelSplit: [
      { label: "Google Maps", value: 58 },
      { label: "Local Organic", value: 26 },
      { label: "Direct", value: 10 },
      { label: "Referral", value: 6 },
    ],
    screenshots: [
      { title: "Geo-Grid Rankings", caption: "3-pack coverage across each clinic's service area." },
      { title: "GBP Insights", caption: "Calls, direction requests and website clicks by location." },
      { title: "Reviews Growth", caption: "Review volume and rating trajectory." },
    ],
    testimonial: {
      quote: "We went from invisible on Maps to owning the local pack in 4 cities. Calls have never been higher.",
      name: "Aarav Mehta", role: "Marketing Director, BrightSmile",
    },
  },
  "b2b-linkedin-pipeline": {
    tagline: "$1.9M enterprise pipeline in 4 months via LinkedIn + ABM.",
    duration: "4 months",
    services: ["LinkedIn Ads", "ABM", "Content"],
    region: "US + UK",
    overview: "Axon Analytics needed enterprise pipeline fast to hit a Series B milestone. We built a tight ABM motion targeting 340 accounts, combining LinkedIn ads, executive content and personalized outbound.",
    challenge: [
      "Board pressure to show enterprise pipeline within 90 days.",
      "SDR team burning list without air cover.",
      "No content library speaking to CFO/VP Finance personas.",
      "Attribution invisible — deals credited to 'unknown'.",
    ],
    strategy: [
      { title: "ABM List", desc: "Curated 340 target accounts by ICP fit, tech-stack signals and intent data." },
      { title: "Air Cover", desc: "LinkedIn thought leadership + retargeting sequences per persona." },
      { title: "Content Assets", desc: "3 gated benchmark reports plus 12 executive briefs." },
      { title: "SDR Enablement", desc: "Weekly warm-account lists with engagement scores for outbound." },
    ],
    execution: [
      "LinkedIn Matched Audiences and Company Engagement retargeting live in week 1.",
      "3 gated reports produced in weeks 2-6, driving 1,400 MQLs.",
      "Sales-and-marketing alignment via shared HubSpot dashboards.",
      "Attribution rebuilt in HubSpot with self-reported source + touchpoint model.",
    ],
    results: [
      "$1.9M pipeline generated in 4 months.",
      "SQLs up 286% vs prior quarter baseline.",
      "CPL reduced 41% on LinkedIn.",
      "3 enterprise deals closed at $180k+ ACV.",
      "Sales cycle shortened by 22 days.",
    ],
    timeline: [
      { month: "M1", traffic: 8, conversions: 12 },
      { month: "M2", traffic: 22, conversions: 34 },
      { month: "M3", traffic: 41, conversions: 58 },
      { month: "M4", traffic: 63, conversions: 82 },
    ],
    channelSplit: [
      { label: "LinkedIn Ads", value: 48 },
      { label: "Outbound", value: 28 },
      { label: "Organic", value: 15 },
      { label: "Events", value: 9 },
    ],
    screenshots: [
      { title: "LinkedIn Campaign Manager", caption: "CPL trajectory and audience engagement lift." },
      { title: "HubSpot Pipeline", caption: "$1.9M pipeline by attributed source." },
      { title: "ABM Dashboard", caption: "Account engagement heatmap across 340 targets." },
    ],
    testimonial: {
      quote: "They generated real enterprise pipeline in under 90 days. Their attribution and reporting is best-in-class.",
      name: "Sarah Klein", role: "CMO, Axon Analytics",
    },
  },
  "shopify-cro-uplift": {
    tagline: "Doubled Shopify conversion rate in 12 weeks.",
    duration: "12 weeks",
    services: ["CRO", "UX", "Analytics"],
    region: "US + AU",
    overview: "Vermeil Skin had healthy traffic but a stubborn 1.4% CVR. We ran a rigorous test roadmap grounded in heatmaps, session replay and user surveys — landing on a mobile-first PDP redesign that lifted CVR to 2.9%.",
    challenge: [
      "CVR flat at 1.4% for 6 months despite creative refreshes.",
      "Cart abandonment at 78%.",
      "Slow LCP on PDP (4.6s on mobile).",
      "No structured experimentation program.",
    ],
    strategy: [
      { title: "Diagnostic", desc: "Hotjar heatmaps + 40 user session interviews to identify friction." },
      { title: "PDP Redesign", desc: "New above-the-fold: sticky ATC, trust badges, review snippet, bundle offer." },
      { title: "Checkout Optimization", desc: "One-page checkout, express pay, address auto-complete." },
      { title: "Experimentation Program", desc: "Weekly hypothesis backlog + 2 concurrent tests." },
    ],
    execution: [
      "Baseline analytics rebuilt in GA4 with funnel events.",
      "Mobile LCP dropped from 4.6s → 1.9s.",
      "9 A/B tests run, 6 winners shipped.",
      "Bundle offer added to PDP lifted AOV materially.",
    ],
    results: [
      "CVR +107% (1.4% → 2.9%) in 12 weeks.",
      "Revenue up 156% at flat traffic.",
      "AOV up 22% via bundle offer.",
      "Cart abandonment reduced from 78% → 61%.",
      "6 winning tests documented and shipped site-wide.",
    ],
    timeline: [
      { month: "W2", traffic: 100, conversions: 14 },
      { month: "W4", traffic: 100, conversions: 18 },
      { month: "W6", traffic: 100, conversions: 22 },
      { month: "W8", traffic: 100, conversions: 25 },
      { month: "W10", traffic: 100, conversions: 27 },
      { month: "W12", traffic: 100, conversions: 29 },
    ],
    channelSplit: [
      { label: "PDP Test Wins", value: 45 },
      { label: "Checkout", value: 25 },
      { label: "Speed", value: 18 },
      { label: "Offer/Bundle", value: 12 },
    ],
    screenshots: [
      { title: "Hotjar Heatmaps", caption: "Attention shift after PDP redesign." },
      { title: "GA4 CVR Trend", caption: "Weekly CVR uplift over 12 weeks." },
      { title: "Shopify Revenue", caption: "Revenue growth at flat traffic." },
    ],
    testimonial: {
      quote: "The CRO work paid for a year of retainer in the first month. Precise, hypothesis-driven, and honest about what didn't work.",
      name: "Meera Iyer", role: "Founder, Vermeil Skin",
    },
  },
  "law-firm-local-authority": {
    tagline: "Beat national firms on local intent in 6 months.",
    duration: "6 months",
    services: ["Local SEO", "Content", "Digital PR"],
    region: "UK",
    overview: "Halden & Ross Legal, a boutique UK firm, was buried behind national ad-heavy competitors. We built topical authority through legal guides, secured high-authority press coverage, and dominated 34 high-intent local terms.",
    challenge: [
      "Outspent by national firms on Google Ads.",
      "Weak topical authority for practice-area terms.",
      "Only 2 backlinks from law-relevant domains.",
      "No content strategy for local intent.",
    ],
    strategy: [
      { title: "Practice Area Hubs", desc: "8 pillar pages covering every practice area with cluster guides." },
      { title: "Local Content", desc: "40 city-specific legal guides answering high-intent queries." },
      { title: "Digital PR", desc: "Legal commentary secured in Guardian, Telegraph, LawGazette." },
      { title: "GBP + Reviews", desc: "Optimized profile + review generation for client-facing partners." },
    ],
    execution: [
      "Legal compliance review on every piece of content before publish.",
      "Schema markup for Attorney and LegalService types deployed.",
      "3 press-worthy commentary pieces published monthly.",
      "Internal linking overhaul across 220 URLs.",
    ],
    results: [
      "#1 rankings for 34 high-intent legal keywords.",
      "Leads up 540% vs baseline.",
      "Cases signed up 220%.",
      "Cost per lead down 63% (vs paid channel).",
      "18 authoritative backlinks from top-tier UK press.",
    ],
    timeline: [
      { month: "M1", traffic: 4, conversions: 6 },
      { month: "M2", traffic: 8, conversions: 12 },
      { month: "M3", traffic: 14, conversions: 22 },
      { month: "M4", traffic: 22, conversions: 34 },
      { month: "M5", traffic: 30, conversions: 44 },
      { month: "M6", traffic: 38, conversions: 55 },
    ],
    channelSplit: [
      { label: "Organic Search", value: 66 },
      { label: "Google Maps", value: 18 },
      { label: "Referral", value: 10 },
      { label: "Direct", value: 6 },
    ],
    screenshots: [
      { title: "Ahrefs Rankings", caption: "34 keywords ranking #1 by month 6." },
      { title: "Press Coverage", caption: "Digital PR placements in top-tier UK outlets." },
      { title: "CRM Leads", caption: "Lead volume and cost per lead trajectory." },
    ],
    testimonial: {
      quote: "Concept Crew Agency turned our small firm into the most visible boutique practice in our region. Every partner has a full calendar.",
      name: "James Halden", role: "Partner, Halden & Ross Legal",
    },
  },
};

export const testimonials = [
  { name: "Priya Nair", role: "Head of Growth, NimbusOps", quote: "Concept Crew Agency transformed our organic channel from an afterthought into our #1 pipeline source. Genuinely strategic, not just executional." },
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
  email: { title: "Email Marketing Plans", tiers: [
    { name: "Starter", price: "$299", tag: "Up to 10k contacts", features: ["ESP setup & audit", "2 automated flows", "2 campaigns / month", "List hygiene", "Monthly report"] },
    { name: "Gold", price: "$599", popular: true, tag: "Up to 50k contacts", features: ["Everything in Starter", "6 lifecycle flows", "4 campaigns / month", "Segmentation strategy", "A/B subject & creative testing", "Biweekly reports"] },
    { name: "Premium", price: "$1,099", tag: "High-volume & DTC", features: ["Everything in Gold", "Unlimited flows", "8+ campaigns / month", "SMS + email orchestration", "Deliverability management", "Revenue attribution dashboard"] },
  ] },
  cro: { title: "CRO Plans", tiers: [
    { name: "Starter", price: "$499", tag: "Diagnose & fix", features: ["Full CRO audit", "Heatmaps & session recordings", "2 A/B tests / month", "Funnel analysis", "Monthly report"] },
    { name: "Gold", price: "$999", popular: true, tag: "Continuous testing", features: ["Everything in Starter", "4–6 A/B tests / month", "Landing page redesigns", "Checkout / form optimization", "Test roadmap & backlog", "Biweekly reviews"] },
    { name: "Premium", price: "$1,999+", tag: "Enterprise experimentation", features: ["Everything in Gold", "Unlimited experiments", "Personalization & segmentation", "Server-side testing support", "Dedicated CRO strategist", "Weekly strategy call"] },
  ] },
  analytics: { title: "Analytics & Reporting Plans", tiers: [
    { name: "Starter", price: "$349", tag: "Get tracking right", features: ["GA4 + GTM setup", "Up to 10 conversion events", "Looker Studio dashboard", "Data accuracy audit", "Monthly report"] },
    { name: "Gold", price: "$699", popular: true, tag: "Full measurement stack", features: ["Everything in Starter", "Server-side GTM", "Ecommerce / SaaS event tracking", "Multi-channel attribution", "Custom KPI dashboards", "Biweekly reviews"] },
    { name: "Premium", price: "$1,299", tag: "Data warehouse ready", features: ["Everything in Gold", "BigQuery export & modeling", "Cross-platform data blending", "Consent Mode v2 & compliance", "Executive reporting", "Dedicated analyst"] },
  ] },
};

/** Which pricing block belongs to each service slug. */
export const servicePricingKey: Record<string, keyof typeof pricingPlans> = {
  seo: "seo",
  "local-seo": "local",
  ppc: "ppc",
  "social-media": "social",
  "website-development": "web",
  "performance-marketing": "performance",
  "content-marketing": "content",
  "email-marketing": "email",
  cro: "cro",
  analytics: "analytics",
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

// ============= Company / contact details (Concept Crew Agency) =============
export const company = {
  name: "Concept Crew Agency",
  legalName: "Concept Crew Agency",
  shortName: "Concept Crew Agency",
  tagline: "Concept Crew Agency",
  url: "https://conceptcrewagency.com",
  email: "info@conceptcrewagency.com",
  phone: "+91 93198 36773",
  phoneHref: "tel:+919319836773",
  phoneAlt: "+91 85868 20224",
  phoneAltHref: "tel:+918586820224",
  whatsapp: "https://wa.me/919319836773",
  address: "New Delhi, India - 110043",
  addressShort: "New Delhi, India",
  hours: "Mon–Sat · 10:00 AM – 7:00 PM IST",
  social: {
    facebook: "https://www.facebook.com/getourseo",
    instagram: "https://www.instagram.com/conceptcrewagency/",
    linkedin: "https://www.linkedin.com/in/getourseo/",
    twitter: "https://twitter.com/getourseo",
    youtube: "https://www.youtube.com/channel/UC1D12Qsl-aBoALl6L6uVkwQ",
  },
};
