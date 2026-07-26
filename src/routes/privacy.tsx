import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, legalPages } from "@/lib/legal";
export const Route = createFileRoute("/privacy")({
  head: legalPages.privacy.head,
  component: () => <LegalLayout title={legalPages.privacy.title} content={legalPages.privacy.content} />,
});
