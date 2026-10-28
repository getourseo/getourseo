import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Section, CtaBanner } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { auditUrl, type AuditResult, type AuditFix } from "@/lib/seo-audit.functions";

export const Route = createFileRoute("/seo-audit")({
  head: () => ({
    meta: [
      { title: "Free AI SEO Audit Tool — Instant Prioritized Fixes | Concept Crew Agency" },
      {
        name: "description",
        content:
          "Analyze a webpage with the Concept Crew Agency AI SEO audit: on-page signals, prioritized recommendations and a downloadable report.",
      },
      { property: "og:title", content: "Free AI SEO Audit Tool — Instant Prioritized Fixes" },
      {
        property: "og:description",
        content:
          "Analyze a webpage with the Concept Crew Agency AI SEO audit: on-page signals, prioritized recommendations and a downloadable report.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://getourseo.lovable.app/seo-audit" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Free AI SEO Audit Tool | Concept Crew Agency" },
      { name: "twitter:description", content: "Get an instant SEO health score and prioritized fixes for any URL." },
    ],
    scripts: [jsonLdScript(pageSchema("/seo-audit", "Free AI SEO Audit | Concept Crew Agency", "Analyze a webpage with the Concept Crew Agency AI SEO audit: on-page signals, prioritized recommendations and a downloadable report.", "WebPage"))],
    links: [{ rel: "canonical", href: "https://getourseo.lovable.app/seo-audit" }],
  }),
  component: SeoAuditPage,
});

const severityStyles: Record<AuditFix["severity"], string> = {
  critical: "bg-red-500/10 text-red-600 border-red-500/30",
  high: "bg-accent/10 text-accent border-accent/30",
  medium: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  low: "bg-muted text-muted-foreground border-border",
};

function scoreTone(score: number) {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-red-600";
}

function buildReport(result: AuditResult) {
  const s = result.signals;
  const lines: string[] = [
    "Concept Crew Agency — AI SEO AUDIT REPORT",
    "=".repeat(60),
    `URL:        ${s.finalUrl}`,
    `Generated:  ${new Date(result.generatedAt).toLocaleString()}`,
    `SEO score:  ${result.score}/100`,
    "",
    "EXECUTIVE SUMMARY",
    "-".repeat(60),
    result.summary,
    "",
    "QUICK WINS",
    "-".repeat(60),
    ...result.quickWins.map((w, i) => `${i + 1}. ${w}`),
    "",
    "PRIORITIZED FIXES",
    "-".repeat(60),
  ];

  result.fixes.forEach((f, i) => {
    lines.push(
      `${i + 1}. ${f.title}`,
      `   Category: ${f.category} | Severity: ${f.severity} | Effort: ${f.effort}`,
      `   Impact score: ${f.impactScore}/100 | Estimated lift: ${f.estimatedTrafficLift}`,
      `   Problem: ${f.problem}`,
      `   Fix: ${f.recommendation}`,
      "",
    );
  });

  lines.push(
    "CRAWLED ON-PAGE SIGNALS",
    "-".repeat(60),
    `HTTP status:        ${s.status}`,
    `Title (${s.titleLength} chars): ${s.title || "(missing)"}`,
    `Meta description (${s.metaDescriptionLength} chars): ${s.metaDescription || "(missing)"}`,
    `Canonical:          ${s.canonical || "(missing)"}`,
    `Robots meta:        ${s.robots || "(none)"}`,
    `H1 tags:            ${s.h1.length ? s.h1.join(" | ") : "(none)"}`,
    `H2 count:           ${s.h2Count}`,
    `Word count:         ${s.wordCount}`,
    `Images:             ${s.imgCount} (missing alt: ${s.imgMissingAlt})`,
    `Links:              ${s.internalLinks} internal / ${s.externalLinks} external`,
    `Viewport meta:      ${s.hasViewport ? "yes" : "no"}`,
    `Open Graph:         title ${s.hasOgTitle ? "yes" : "no"}, image ${s.hasOgImage ? "yes" : "no"}`,
    `Twitter card:       ${s.hasTwitterCard ? "yes" : "no"}`,
    `JSON-LD blocks:     ${s.jsonLdBlocks}`,
    `HTML size:          ${(s.htmlBytes / 1024).toFixed(1)} KB`,
    `HTML lang:          ${s.lang || "(not set)"}`,
    "",
    "Want these fixes implemented for you? info@conceptcrewagency.com | +91 93198 36773",
  );

  return lines.join("\n");
}

function SeoAuditPage() {
  const [url, setUrl] = useState("");
  const runAudit = useServerFn(auditUrl);

  const mutation = useMutation<AuditResult, Error, string>({
    mutationFn: (value) => runAudit({ data: { url: value } }),
  });

  const result = mutation.data;

  const download = () => {
    if (!result) return;
    const blob = new Blob([buildReport(result)], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `seo-audit-${new URL(result.signals.finalUrl).hostname}.txt`;
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <>
      <Section
        eyebrow="Free tool"
        title={
          <>
            AI-powered <span className="text-brand">SEO audit</span>
          </>
        }
        subtitle="Paste any URL. Our AI crawls the page, scores its SEO health, and returns prioritized fixes with estimated traffic impact — plus a downloadable report."
        center
        className="pt-16 pb-10"
      >
        <form
          className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (url.trim().length >= 4) mutation.mutate(url.trim());
          }}
        >
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://yourwebsite.com/page"
            aria-label="Website URL to audit"
            maxLength={300}
            className="h-12"
          />
          <Button type="submit" size="lg" disabled={mutation.isPending || url.trim().length < 4}>
            {mutation.isPending ? "Analyzing…" : "Run free audit"}
          </Button>
        </form>

        {mutation.isError && (
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-red-600">
            {mutation.error.message}
          </p>
        )}
        {mutation.isPending && (
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground">
            Crawling the page and generating prioritized recommendations…
          </p>
        )}
      </Section>

      {result && (
        <Section className="pt-0">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <div className="rounded-2xl border border-border bg-card p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                SEO health score
              </p>
              <p className={`mt-3 text-6xl font-bold font-display ${scoreTone(result.score)}`}>
                {result.score}
              </p>
              <p className="text-sm text-muted-foreground">out of 100</p>
              <Button className="mt-6 w-full" onClick={download}>
                Download report
              </Button>
              <p className="mt-4 break-all text-xs text-muted-foreground">{result.signals.finalUrl}</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-xl font-semibold font-display">Executive summary</h2>
              <p className="mt-3 text-muted-foreground">{result.summary}</p>
              {result.quickWins.length > 0 && (
                <>
                  <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                    Quick wins
                  </h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {result.quickWins.map((win: string) => (
                      <li key={win} className="flex gap-2 text-sm">
                        <span className="text-brand">✓</span>
                        <span>{win}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          <h2 className="mt-12 text-2xl font-bold font-display">Prioritized fixes</h2>
          <div className="mt-5 grid gap-4">
            {result.fixes.map((fix: AuditFix, i: number) => (
              <article key={fix.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold">{fix.title}</h3>
                  <Badge variant="outline" className={severityStyles[fix.severity]}>
                    {fix.severity}
                  </Badge>
                  <Badge variant="outline">{fix.category}</Badge>
                  <span className="ml-auto text-sm font-semibold text-emerald-600">
                    {fix.estimatedTrafficLift}
                  </span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{fix.problem}</p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold">Fix: </span>
                  {fix.recommendation}
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-muted">
                    <div className="h-full gradient-brand" style={{ width: `${fix.impactScore}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Impact {fix.impactScore}/100 · {fix.effort} effort
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      <InternalLinks keys={["seo","localSeo","content","cro","analytics","pricing"]} title="Fix what the audit found" subtitle="Hand the heavy lifting to our specialists." />
      <CtaBanner />
    </>
  );
}
