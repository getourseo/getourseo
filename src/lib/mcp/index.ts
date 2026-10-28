import { defineMcp } from "@lovable.dev/mcp-js";
import { listServices, getService } from "./tools/services";
import { listCaseStudies, getCaseStudy } from "./tools/case-studies";
import contactTool from "./tools/contact";

export default defineMcp({
  name: "growth-engine-pro",
  title: "Growth Engine Pro",
  version: "0.1.0",
  instructions:
    "Public information about Concept Crew Agency, a digital marketing agency: services with pricing tiers, client case studies, and contact details. Start with list_services or list_case_studies, then fetch details by slug.",
  tools: [listServices, getService, listCaseStudies, getCaseStudy, contactTool],
});
