import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { caseStudies, caseStudyDetails } from "@/lib/site-data";

export const listCaseStudies = defineTool({
  name: "list_case_studies",
  title: "List case studies",
  description: "List client case studies with industry, challenge, headline result and key metrics.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const list = caseStudies.map((c) => ({
      slug: c.slug, client: c.client, industry: c.industry, challenge: c.challenge, result: c.result,
      metrics: c.metrics.map((m) => ({ label: m.k, value: m.v })),
    }));
    return {
      content: [{ type: "text", text: list.map((c) => `${c.slug}: ${c.client} (${c.industry}) — ${c.result}`).join("\n") }],
      structuredContent: { caseStudies: list },
    };
  },
});

export const getCaseStudy = defineTool({
  name: "get_case_study",
  title: "Get case study",
  description: "Get the full story of one case study by slug: challenge, strategy, execution and results.",
  inputSchema: { slug: z.string().min(1).describe("Case study slug from list_case_studies.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const c = caseStudies.find((x) => x.slug === slug);
    const d = caseStudyDetails[slug];
    if (!c || !d) throw new ToolError(`Unknown case study '${slug}'. Use list_case_studies.`);
    const story = {
      slug, client: c.client, industry: c.industry, region: d.region, duration: d.duration,
      services: [...d.services], overview: d.overview, challenge: [...d.challenge],
      strategy: d.strategy.map((s) => ({ title: s.title, desc: s.desc })),
      execution: [...d.execution], results: [...d.results],
      url: `https://conceptcrewagency.com/case-studies/${slug}`,
    };
    const text = [`${c.client} — ${d.overview}`, "Results:", ...d.results.map((r) => `- ${r}`), story.url].join("\n");
    return { content: [{ type: "text", text }], structuredContent: { caseStudy: story } };
  },
});
