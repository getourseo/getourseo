import { describe, expect, test } from "bun:test";
import { jsonLdScript, organizationId, organizationSchema, pageSchema, siteOrigin, websiteId, websiteSchema } from "./seo.ts";
import { company } from "./site-data.ts";

describe("public search entity relationships", () => {
  test("page URLs self-reference and resolve to the shared website and publisher", () => {
    const page = pageSchema("/services/seo", "SEO", "Service description");
    expect(page.url).toBe(`${siteOrigin}/services/seo`);
    expect(page.isPartOf["@id"]).toBe(websiteId);
    expect(page.publisher["@id"]).toBe(organizationId);
    expect(websiteSchema.publisher["@id"]).toBe(organizationSchema["@id"]);
  });

  test("structured data cannot terminate its enclosing script element", () => {
    const value = { description: "</script><script>alert(1)</script>" };
    const script = jsonLdScript(value);
    expect(script.children.includes("</script>")).toBe(false);
    expect(JSON.parse(script.children)).toEqual(value);
  });

  test("organization lists the official Instagram profile among its social profiles", () => {
    expect(company.social.instagram).toBe("https://www.instagram.com/conceptcrewagency/");
    expect(organizationSchema.sameAs).toContain(company.social.instagram);
  });

  test("public contact email is the official agency mailbox", () => {
    expect(company.email).toBe("info@conceptcrewagency.com");
    expect(organizationSchema.email).toBe("info@conceptcrewagency.com");
    expect(organizationSchema.contactPoint[0].email).toBe("info@conceptcrewagency.com");
  });
});