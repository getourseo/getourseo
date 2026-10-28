import { defineTool } from "@lovable.dev/mcp-js";
import { company } from "@/lib/site-data";

export default defineTool({
  name: "get_contact_info",
  title: "Get contact info",
  description: "Get Concept Crew Agency's public contact details, address and business hours.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const social = Object.entries(company.social).map(([network, url]) => `${network}=${url}`).join("; ");
    const info = {
      name: company.name, email: company.email, phone: company.phone, whatsapp: company.whatsapp,
      address: company.address, hours: company.hours, contactPage: "https://conceptcrewagency.com/contact",
      social,
    };
    return {
      content: [{ type: "text", text: Object.entries(info).map(([k, v]) => `${k}: ${v}`).join("\n") }],
      structuredContent: { contact: info, socialProfiles: company.social },
    };
  },
});
