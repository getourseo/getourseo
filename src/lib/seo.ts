import logoAsset from "@/assets/concept-crew-agency-logo.png.asset.json";
import { company } from "@/lib/site-data";

export const siteOrigin = "https://conceptcrewagency.com";
export const organizationId = `${siteOrigin}/#organization`;
export const websiteId = `${siteOrigin}/#website`;
export const agencyDescription = "Concept Crew Agency provides SEO, PPC, content, social media and website services for businesses in India and worldwide.";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: "Concept Crew Agency",
  url: `${siteOrigin}/`,
  logo: `${siteOrigin}${logoAsset.url}`,
  description: agencyDescription,
  email: "info@conceptcrewagency.com",
  telephone: "+91-9319836773",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
    postalCode: "110043",
  },
  contactPoint: [{
    "@type": "ContactPoint",
    telephone: "+91-9319836773",
    email: "info@conceptcrewagency.com",
    contactType: "customer service",
    availableLanguage: ["en", "hi"],
  }],
  sameAs: Object.values(company.social),
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  url: `${siteOrigin}/`,
  name: "Concept Crew Agency",
  publisher: { "@id": organizationId },
  inLanguage: "en",
};

export function pageSchema(path: string, name: string, description: string, type = "WebPage") {
  const url = `${siteOrigin}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}

export function jsonLdScript(data: object) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}