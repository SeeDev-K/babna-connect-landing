import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";

const TITLE = "Babna Connect — La super-app marocaine";
const DESCRIPTION = "Babna Connect est une super-app marocaine qui réunit messagerie, marketplace, réservation, paiement via partenaires agréés, wallet, fidélité et espace commerçants dans une seule application.";

const queryClient = new QueryClient();

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "GovMind Systems" },
      { name: "theme-color", content: "#004D35" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:image", content: "https://preview--ivory-parade-321.higgsfield.app/assets/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@GovMindSystems" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      // JSON-LD structured data injected via script tag below
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" },
      { rel: "canonical", href: "https://babna-connect.higgsfield.app" },
      { rel: "icon", href: "/assets/logo-circle.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Babna Connect",
          url: "https://babna-connect.higgsfield.app",
          logo: "https://preview--ivory-parade-321.higgsfield.app/assets/logo-horizontal.png",
          description: DESCRIPTION,
          founder: { "@type": "Organization", name: "GovMind Systems" },
          sameAs: [
            "https://linkedin.com/company/babna-connect",
            "https://twitter.com/babnaconnect",
            "https://facebook.com/babnaconnect",
            "https://instagram.com/babnaconnect",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" style={{ colorScheme: "light" }}>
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
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}

