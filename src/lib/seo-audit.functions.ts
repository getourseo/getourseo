import { createServerFn } from "@tanstack/react-start";
import { generateText, Output, NoObjectGeneratedError } from "ai";
import { z } from "zod";

const InputSchema = z.object({
  url: z.string().trim().min(4).max(300),
});

export type PageSignals = {
  finalUrl: string;
  status: number;
  title: string;
  titleLength: number;
  metaDescription: string;
  metaDescriptionLength: number;
  canonical: string;
  robots: string;
  h1: string[];
  h2Count: number;
  wordCount: number;
  imgCount: number;
  imgMissingAlt: number;
  internalLinks: number;
  externalLinks: number;
  hasViewport: boolean;
  hasOgTitle: boolean;
  hasOgImage: boolean;
  hasTwitterCard: boolean;
  jsonLdBlocks: number;
  htmlBytes: number;
  lang: string;
};

export type AuditFix = {
  title: string;
  category: string;
  severity: "critical" | "high" | "medium" | "low";
  effort: "low" | "medium" | "high";
  impactScore: number;
  estimatedTrafficLift: string;
  problem: string;
  recommendation: string;
};

export type AuditResult = {
  signals: PageSignals;
  score: number;
  summary: string;
  quickWins: string[];
  fixes: AuditFix[];
  generatedAt: string;
};

function normalizeUrl(raw: string) {
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  const parsed = new URL(withProtocol);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Only http and https URLs can be audited.");
  }
  assertPublicHost(parsed);
  return parsed;
}

function isPrivateIPv4(host: string) {
  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return false;
  const [a, b] = [Number(m[1]), Number(m[2])];
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19))
  );
}

function assertPublicHost(url: URL) {
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  const blocked =
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal" ||
    !host.includes(".") && !host.includes(":") ||
    isPrivateIPv4(host) ||
    /^\d+$/.test(host) ||
    (host.includes(":") &&
      (host === "::" || host === "::1" || /^(fc|fd|fe8|fe9|fea|feb)/.test(host) || host.startsWith("::ffff:")));
  if (blocked || (url.port && !["80", "443"].includes(url.port))) {
    throw new Error("Only public websites can be audited.");
  }
}

async function safeFetch(start: URL): Promise<Response> {
  let current = start;
  for (let i = 0; i < 5; i++) {
    assertPublicHost(current);
    const res = await fetch(current.toString(), {
      headers: { "user-agent": "ConceptCrewAgency-Audit-Bot/1.0", accept: "text/html,*/*" },
      redirect: "manual",
    });
    const loc = res.status >= 300 && res.status < 400 ? res.headers.get("location") : null;
    if (!loc) return res;
    const next = new URL(loc, current);
    if (next.protocol !== "https:" && next.protocol !== "http:") throw new Error("bad redirect");
    current = next;
  }
  throw new Error("Too many redirects");
}

const attr = (tag: string, name: string) => {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return (m?.[2] ?? m?.[3] ?? "").trim();
};

function extractSignals(html: string, finalUrl: string, status: number): PageSignals {
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");
  const text = stripped.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
  const anchors = html.match(/<a\b[^>]*>/gi) ?? [];
  const host = new URL(finalUrl).host;

  const metaByName = (name: string) =>
    metaTags.find((t) => attr(t, "name").toLowerCase() === name.toLowerCase()) ?? "";
  const metaByProp = (prop: string) =>
    metaTags.find((t) => attr(t, "property").toLowerCase() === prop.toLowerCase()) ?? "";

  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
  const description = attr(metaByName("description"), "content");
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(0, 5);

  let internal = 0;
  let external = 0;
  for (const a of anchors) {
    const href = attr(a, "href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    if (/^https?:\/\//i.test(href)) {
      try {
        new URL(href).host === host ? internal++ : external++;
      } catch {
        /* ignore */
      }
    } else internal++;
  }

  return {
    finalUrl,
    status,
    title,
    titleLength: title.length,
    metaDescription: description,
    metaDescriptionLength: description.length,
    canonical: attr(
      linkTags.find((t) => attr(t, "rel").toLowerCase() === "canonical") ?? "",
      "href",
    ),
    robots: attr(metaByName("robots"), "content"),
    h1,
    h2Count: (html.match(/<h2[^>]*>/gi) ?? []).length,
    wordCount: text ? text.split(" ").length : 0,
    imgCount: imgTags.length,
    imgMissingAlt: imgTags.filter((t) => !attr(t, "alt")).length,
    internalLinks: internal,
    externalLinks: external,
    hasViewport: Boolean(attr(metaByName("viewport"), "content")),
    hasOgTitle: Boolean(attr(metaByProp("og:title"), "content")),
    hasOgImage: Boolean(attr(metaByProp("og:image"), "content")),
    hasTwitterCard: Boolean(attr(metaByName("twitter:card"), "content")),
    jsonLdBlocks: (html.match(/application\/ld\+json/gi) ?? []).length,
    htmlBytes: html.length,
    lang: attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang"),
  };
}

const AuditSchema = z.object({
  score: z.number(),
  summary: z.string(),
  quickWins: z.array(z.string()),
  fixes: z.array(
    z.object({
      title: z.string(),
      category: z.string(),
      severity: z.enum(["critical", "high", "medium", "low"]),
      effort: z.enum(["low", "medium", "high"]),
      impactScore: z.number(),
      estimatedTrafficLift: z.string(),
      problem: z.string(),
      recommendation: z.string(),
    }),
  ),
});

export const auditUrl = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }): Promise<AuditResult> => {
    const target = normalizeUrl(data.url);

    let response: Response;
    try {
      response = await safeFetch(target);
    } catch {
      throw new Error("We couldn't reach that URL. Check the address and try again.");
    }

    const html = (await response.text()).slice(0, 400_000);
    const signals = extractSignals(html, response.url || target.toString(), response.status);

    const key = process.env["LOVABLE_API_KEY"];
    if (!key) throw new Error("AI is not configured for this project.");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key, undefined, {
      structuredOutputs: true,
    });

    const prompt = [
      "You are a senior technical SEO consultant. Audit this page using the crawled on-page signals below.",
      "Return an overall SEO health score from 0-100, a 2-3 sentence executive summary,",
      "up to 4 quick wins (each under 100 characters), and 6-10 prioritized fixes.",
      "Each fix needs: short title, category (e.g. Metadata, Content, Technical, Structured Data, Links, Performance, Mobile),",
      "severity, effort, an impactScore between 1 and 100 (higher = bigger expected organic gain),",
      "estimatedTrafficLift as a short range string like '+8-15% organic sessions',",
      "a specific problem statement referencing the real signals, and a concrete recommendation.",
      "Order fixes by impactScore descending. Be specific, never generic.",
      "",
      `URL: ${signals.finalUrl}`,
      JSON.stringify(signals),
      "",
      "First 3000 characters of visible page text:",
      html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 3000),
    ].join("\n");

    const clamp = (result: z.infer<typeof AuditSchema>): AuditResult => ({
      signals,
      score: Math.max(0, Math.min(100, Math.round(result.score))),
      summary: result.summary.slice(0, 800),
      quickWins: result.quickWins.slice(0, 4).map((w) => w.slice(0, 140)),
      fixes: result.fixes
        .slice(0, 12)
        .map((f) => ({ ...f, impactScore: Math.max(1, Math.min(100, Math.round(f.impactScore))) }))
        .sort((a, b) => b.impactScore - a.impactScore),
      generatedAt: new Date().toISOString(),
    });

    try {
      const { output } = await generateText({
        model: gateway("google/gemini-3.6-flash"),
        output: Output.object({ schema: AuditSchema }),
        prompt,
      });
      return clamp(output);
    } catch (error) {
      if (NoObjectGeneratedError.isInstance(error)) {
        const raw = error.text ?? "";
        const match = raw.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = AuditSchema.safeParse(JSON.parse(match[0]));
          if (parsed.success) return clamp(parsed.data);
        }
        throw new Error("The audit couldn't be generated. Please try again.");
      }
      throw error;
    }
  });
