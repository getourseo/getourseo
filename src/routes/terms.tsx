import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, legalPages } from "@/lib/legal";
export const Route = createFileRoute("/terms")({
  head: legalPages.terms.head,
  component: () => <LegalLayout title={legalPages.terms.title} content={legalPages.terms.content} />,
});
