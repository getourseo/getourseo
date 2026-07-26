import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, legalPages } from "@/lib/legal";
export const Route = createFileRoute("/refund")({
  head: legalPages.refund.head,
  component: () => <LegalLayout title={legalPages.refund.title} content={legalPages.refund.content} />,
});
