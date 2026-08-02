import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { FloatingActions } from "@/components/site/floating";
import { ScrollProgress } from "@/components/site/scroll-progress";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Try again
          </button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "GetOurSEO — Rank Higher. Grow Faster. Digital Marketing Agency" },
      { name: "description", content: "Full-service digital marketing agency: SEO, PPC, social media, websites, performance marketing. Trusted by 250+ businesses across India, UK, US, UAE, Australia and Europe." },
      { name: "author", content: "GetOurSEO" },
      { property: "og:site_name", content: "GetOurSEO" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@getourseo" },
      { name: "theme-color", content: "#0F52BA" },
      { property: "og:title", content: "GetOurSEO — Rank Higher. Grow Faster. Digital Marketing Agency" },
      { name: "twitter:title", content: "GetOurSEO — Rank Higher. Grow Faster. Digital Marketing Agency" },
      { property: "og:description", content: "Full-service digital marketing agency: SEO, PPC, social media, websites, performance marketing. Trusted by 250+ businesses across India, UK, US, UAE, Australia and Europe." },
      { name: "twitter:description", content: "Full-service digital marketing agency: SEO, PPC, social media, websites, performance marketing. Trusted by 250+ businesses across India, UK, US, UAE, Australia and Europe." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ac156787-c45e-41c5-8346-9c04a04ce787/id-preview-9f8a3c45--940889e6-d497-4ec8-8e81-e17c5c22c2cb.lovable.app-1785086025676.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ac156787-c45e-41c5-8346-9c04a04ce787/id-preview-9f8a3c45--940889e6-d497-4ec8-8e81-e17c5c22c2cb.lovable.app-1785086025676.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "GetOurSEO",
          url: "https://getourseo.com",
          logo: "https://getourseo.com/wp-content/uploads/2024/12/Untitled-design-3.png",
          email: "getourseo@gmail.com",
          telephone: "+91-9319836773",
          address: {
            "@type": "PostalAddress",
            addressLocality: "New Delhi",
            addressCountry: "IN",
            postalCode: "110043",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+91-9319836773",
              email: "getourseo@gmail.com",
              contactType: "customer service",
              areaServed: "Worldwide",
              availableLanguage: ["en", "hi"],
            },
          ],
          description: "Global digital marketing agency: SEO, PPC, social media, websites, performance marketing.",
          sameAs: [
            "https://www.facebook.com/getourseo",
            "https://www.instagram.com/getourseo/",
            "https://www.linkedin.com/in/getourseo/",
            "https://twitter.com/getourseo",
            "https://www.youtube.com/channel/UC1D12Qsl-aBoALl6L6uVkwQ",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ScrollProgress />
      <SiteNav />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <FloatingActions />
    </QueryClientProvider>
  );
}
