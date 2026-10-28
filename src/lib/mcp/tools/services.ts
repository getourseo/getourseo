import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { services, serviceDetails, pricingPlans, servicePricingKey } from "@/lib/site-data";

export const listServices = defineTool({
  name: "list_services",
  title: "List services",
  description: "List all digital marketing services Concept Crew Agency offers.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const list = services.map((s) => ({ slug: s.slug, name: s.name, tagline: s.tagline }));
    return {
      content: [{ type: "text", text: list.map((s) => `${s.slug}: ${s.name} — ${s.tagline}`).join("\n") }],
      structuredContent: { services: list },
    };
  },
});

export const getService = defineTool({
  name: "get_service",
  title: "Get service details and pricing",
  description: "Get details, deliverables, process, FAQs and pricing tiers for one service by slug.",
  inputSchema: { slug: z.string().min(1).describe("Service slug from list_services, e.g. 'seo'.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const s = services.find((x) => x.slug === slug);
    if (!s) throw new ToolError(`Unknown service '${slug}'. Use list_services.`);
    const d = serviceDetails[slug];
    const key = servicePricingKey[slug];
    const tiers = key ? pricingPlans[key].tiers.map((t) => ({ name: t.name, price: t.price, tag: t.tag, features: [...t.features] })) : [];
    const result = {
      slug: s.slug, name: s.name, tagline: s.tagline,
      overview: d?.hero ?? "",
      benefits: d ? [...d.benefits] : [],
      deliverables: d ? [...d.deliverables] : [],
      process: d ? d.process.map((p) => ({ title: p.title, desc: p.desc })) : [],
      faqs: d ? d.faqs.map((f) => ({ q: f.q, a: f.a })) : [],
      pricing: tiers,
      url: `https://conceptcrewagency.com/services/${s.slug}`,
    };
    const text = [`${s.name}: ${result.overview}`, ...tiers.map((t) => `${t.name} ${t.price}: ${t.features.join(", ")}`), result.url].join("\n");
    return { content: [{ type: "text", text }], structuredContent: { service: result } };
  },
});
