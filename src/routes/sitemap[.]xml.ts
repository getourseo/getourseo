import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { services, caseStudies } from "@/lib/site-data";

const BASE_URL = "https://getourseo.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: string;
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          ...services.map((s) => ({ path: `/services/${s.slug}`, changefreq: "monthly", priority: "0.8" })),
          { path: "/pricing", changefreq: "monthly", priority: "0.9" },
          { path: "/case-studies", changefreq: "weekly", priority: "0.8" },
          ...caseStudies.map((c) => ({ path: `/case-studies/${c.slug}`, changefreq: "monthly", priority: "0.7" })),
          { path: "/industries", changefreq: "monthly", priority: "0.7" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/seo-audit", changefreq: "monthly", priority: "0.9" },
          { path: "/contact", changefreq: "monthly", priority: "0.9" },
          { path: "/privacy", priority: "0.3" },
          { path: "/terms", priority: "0.3" },
          { path: "/refund", priority: "0.3" },
          { path: "/cookies", priority: "0.3" },
          { path: "/disclaimer", priority: "0.3" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ].filter(Boolean).join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
