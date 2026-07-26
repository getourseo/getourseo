import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, legalPages } from "@/lib/legal";
export const Route = createFileRoute("/disclaimer")({
  head: legalPages.disclaimer.head,
  component: () => <LegalLayout title={legalPages.disclaimer.title} content={legalPages.disclaimer.content} />,
});
