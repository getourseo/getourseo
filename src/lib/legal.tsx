import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

function makeLegal(title: string, desc: string, path: string, content: { h: string; p: string }[]) {
  return {
    head: () => ({
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title: `${title} | Concept Crew Agency` },
        { name: "description", content: desc },
        { property: "og:title", content: `${title} — Concept Crew Agency` },
        { property: "og:description", content: desc },
        { property: "og:url", content: `https://conceptcrewagency.com${path}` },
        { name: "robots", content: "index, follow" },
      ],
      scripts: [jsonLdScript(pageSchema(path, `${title} | Concept Crew Agency`, desc))],
      links: [{ rel: "canonical", href: `https://conceptcrewagency.com${path}` }],
    }),
    content,
    title,
  };
}

export function LegalLayout({ title, content }: { title: string; content: { h: string; p: string }[] }) {
  return (
    <>
      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x max-w-3xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Legal</span>
          <h1 className="mt-6 text-4xl md:text-5xl font-bold font-display">{title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: January 2026</p>
        </div>
      </section>
      <div className="container-x max-w-3xl py-16 space-y-8">
        {content.map((s, i) => (
          <section key={i}>
            <h2 className="text-xl font-bold font-display mb-2">{s.h}</h2>
            <p className="text-muted-foreground leading-relaxed">{s.p}</p>
          </section>
        ))}
        <p className="text-sm text-muted-foreground pt-6 border-t">
          This page is maintained by Concept Crew Agency. For questions, contact info@conceptcrewagency.com.
        </p>
      </div>
    </>
  );
}

export const legalPages = {
  privacy: makeLegal(
    "Privacy Policy",
    "How Concept Crew Agency collects, uses, stores and protects your personal information.",
    "/privacy",
    [
      { h: "Introduction", p: "Concept Crew Agency (\"we\", \"our\", \"us\") respects your privacy. This policy describes how we collect and use your information when you visit our website or engage our services." },
      { h: "Information we collect", p: "Contact information you submit (name, email, phone, company), usage analytics from cookies and pixels, and any information you share during onboarding or engagement." },
      { h: "How we use information", p: "To respond to inquiries, deliver services, improve our website, send optional marketing communications (with your consent), and comply with legal obligations." },
      { h: "Sharing", p: "We do not sell your personal information. We share limited data with trusted subprocessors (hosting, analytics, CRM, email) under appropriate data-processing agreements." },
      { h: "Your rights", p: "Depending on your jurisdiction (GDPR/CCPA/etc.), you may request access, correction, deletion, portability or objection. Email info@conceptcrewagency.com to exercise rights." },
      { h: "Retention", p: "We retain information only as long as needed for the purposes described or as required by law." },
      { h: "Contact", p: "Questions? Email info@conceptcrewagency.com." },
    ],
  ),
  terms: makeLegal(
    "Terms & Conditions",
    "Terms governing the use of the Concept Crew Agency website and services.",
    "/terms",
    [
      { h: "Acceptance", p: "By accessing our website or engaging our services, you agree to these Terms." },
      { h: "Services", p: "Specific deliverables, timelines and fees are defined in your signed Statement of Work or proposal, which supplements these Terms." },
      { h: "Intellectual property", p: "All content on this website is owned by Concept Crew Agency and protected by copyright and trademark law." },
      { h: "Client responsibilities", p: "Clients agree to provide timely feedback, required access and accurate information necessary for delivery." },
      { h: "Limitation of liability", p: "To the fullest extent permitted by law, Concept Crew Agency's liability shall not exceed fees paid in the prior 3 months." },
      { h: "Governing law", p: "These Terms are governed by the laws of the client's engaging office jurisdiction unless otherwise agreed in writing." },
    ],
  ),
  refund: makeLegal(
    "Refund Policy",
    "Details on refunds, cancellations and money-back terms for Concept Crew Agency services.",
    "/refund",
    [
      { h: "Monthly retainers", p: "Retainer engagements can be cancelled with 15 days' written notice. Fees for the current month are non-refundable once work has commenced." },
      { h: "Project fees", p: "Website and one-time project deposits are non-refundable once work has begun. Milestone payments are non-refundable upon acceptance." },
      { h: "Ad spend", p: "Third-party ad spend is passed through and non-refundable once paid to platforms." },
      { h: "Requesting a refund", p: "Email info@conceptcrewagency.com within 7 days of the disputed charge with your invoice and reason." },
    ],
  ),
  cookies: makeLegal(
    "Cookie Policy",
    "How Concept Crew Agency uses cookies and similar technologies on this website.",
    "/cookies",
    [
      { h: "What are cookies?", p: "Cookies are small text files placed on your device to remember information about your visit and improve your experience." },
      { h: "How we use cookies", p: "We use essential cookies for site functionality, and analytics/marketing cookies to understand usage and (with consent) deliver relevant ads." },
      { h: "Managing cookies", p: "You can control cookies via your browser settings. Blocking some cookies may impact site functionality." },
    ],
  ),
  disclaimer: makeLegal(
    "Disclaimer",
    "General disclaimer regarding results, information and third-party references on the Concept Crew Agency website.",
    "/disclaimer",
    [
      { h: "Results", p: "Marketing results depend on many factors including market, offer, budget and cooperation. Past results do not guarantee future performance." },
      { h: "Information", p: "Content on this site is provided for informational purposes and does not constitute legal, financial or professional advice." },
      { h: "Third parties", p: "References to third-party products, brands and platforms are for identification only and do not imply endorsement." },
    ],
  ),
};
