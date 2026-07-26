import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, legalPages } from "@/lib/legal";
export const Route = createFileRoute("/cookies")({
  head: legalPages.cookies.head,
  component: () => <LegalLayout title={legalPages.cookies.title} content={legalPages.cookies.content} />,
});
