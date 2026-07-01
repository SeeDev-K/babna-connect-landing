import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import { FooterInfoPage, FOOTER_PAGE_SLUGS } from "./footer-pages";
import { TeamPanel } from "./team-panel";
import "./lib/lead-capture";
import "./styles.css";
import "./layout-fix.css";
import "./premium-assets.css";

const router = getRouter();
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root not found");
}

type SeoEntry = { title: string; description: string; image?: string; noIndex?: boolean };

const SITE_URL = "https://babna-connect.vercel.app";
const DEFAULT_IMAGE = `${SITE_URL}/assets/og-image.png`;
const PANEL_PATHS = new Set(["/panel", "/dashboard", "/team", "/admin", "/regin-panel"]);

const SEO: Record<string, SeoEntry> = {
  "/": { title: "Babna Connect — La super-app marocaine locale et premium", description: "Babna Connect réunit messagerie, marketplace, réservation, paiement via partenaires agréés, fidélité et espace business dans une expérience marocaine premium." },
  "/panel": { title: "Babna Connect Panel — Accès équipe", description: "Accès privé à l'espace équipe Babna Connect pour suivre le lancement, la waitlist, les partenaires et les demandes professionnelles.", noIndex: true },
  "/dashboard": { title: "Babna Connect Dashboard — Pilotage équipe", description: "Dashboard privé Babna Connect pour piloter les leads, partenaires, demandes et priorités du lancement.", noIndex: true },
  "/team": { title: "Babna Connect Team — Espace interne", description: "Espace interne Babna Connect réservé à l'équipe et aux rôles autorisés.", noIndex: true },
  "/admin": { title: "Babna Connect Admin — Back-office", description: "Back-office privé Babna Connect pour l'administration de la plateforme.", noIndex: true },
  "/regin-panel": { title: "Regin Panel — Babna Connect", description: "Accès direction et pilotage du lancement Babna Connect.", noIndex: true },
  "/vision": { title: "Vision Babna Connect — La porte digitale du Maroc connecté", description: "Découvrez la vision Babna Connect : une super-app marocaine qui connecte citoyens, commerces, marques, institutions et services locaux.", image: `${SITE_URL}/assets/pages/page-vision.webp` },
  "/modules": { title: "Modules Babna Connect — Social, Market, Booking, Pay et Business", description: "Explorez les modules Babna Connect : social local, marketplace, réservation, paiement via partenaires agréés, dashboard business et fidélité.", image: `${SITE_URL}/assets/pages/page-modules.webp` },
  "/application": { title: "Application Babna Connect — Expérience mobile-first premium", description: "L'application Babna Connect centralise recherche locale, offres, réservation, messages, suivi d'activité et services connectés dans une interface mobile claire.", image: `${SITE_URL}/assets/pages/page-application.webp` },
  "/roadmap": { title: "Roadmap Babna Connect — Lancement, MVP et croissance locale", description: "Suivez la roadmap Babna Connect : pré-lancement, MVP, partenaires pilotes, lancement public et croissance commerciale progressive au Maroc.", image: `${SITE_URL}/assets/pages/page-roadmap.webp` },
  "/babna-social": { title: "Babna Social — Messages, groupes et communautés locales", description: "Babna Social rapproche utilisateurs, commerçants et communautés grâce aux messages, groupes, notifications et échanges locaux utiles.", image: `${SITE_URL}/assets/pages/page-babna-social.webp` },
  "/babna-market": { title: "Babna Market — Marketplace locale premium au Maroc", description: "Babna Market met en avant produits marocains, offres flash, commerçants vérifiés, avis et parcours d'achat local dans une expérience premium.", image: `${SITE_URL}/assets/pages/page-babna-market.webp` },
  "/babna-booking": { title: "Babna Booking — Réservation locale de services, tables et séjours", description: "Babna Booking simplifie la réservation locale : restaurants, hôtels, services, disponibilités, confirmations, rappels et suivi mobile.", image: `${SITE_URL}/assets/pages/page-babna-booking.webp` },
  "/babna-pay": { title: "Babna Pay — Paiement clair via partenaires agréés", description: "Babna Pay prépare un parcours de paiement lisible avec QR, wallet, reçu numérique, traçabilité et partenaires agréés.", image: `${SITE_URL}/assets/pages/page-babna-pay.webp` },
  "/babna-business": { title: "Babna Business — Dashboard commerçant, CRM et commandes", description: "Babna Business offre aux commerçants un cockpit pour gérer produits, ventes, commandes, messages, clients, campagnes et performance.", image: `${SITE_URL}/assets/pages/page-babna-business.webp` },
  "/commercants": { title: "Babna Connect pour commerçants — Vitrine, commandes et fidélité", description: "Une solution premium pour aider les commerçants locaux à gagner en visibilité, recevoir des commandes et fidéliser leurs clients.", image: `${SITE_URL}/assets/pages/page-commercants.webp` },
  "/hotels": { title: "Babna Connect pour hôtels et riads — Réservation et avis clients", description: "Hôtels, riads et maisons d'hôtes peuvent présenter chambres, disponibilités, check-in, services et avis dans une vitrine premium.", image: `${SITE_URL}/assets/pages/page-hotels.webp` },
  "/restaurants": { title: "Babna Connect pour restaurants — Menu digital et réservation", description: "Restaurants et cafés peuvent présenter menus digitaux, offres, réservations, avis et informations pratiques dans une expérience locale premium.", image: `${SITE_URL}/assets/pages/page-restaurants.webp` },
  "/marques": { title: "Babna Connect pour marques — Campagnes locales et analytics", description: "Les marques peuvent lancer des campagnes locales, mesurer la portée, l'engagement, la conversion et activer une audience marocaine qualifiée.", image: `${SITE_URL}/assets/pages/page-marques.webp` },
  "/institutions": { title: "Babna Connect pour institutions — Services citoyens et proximité", description: "Institutions et associations peuvent moderniser demandes, rendez-vous, documents, annonces et communication locale avec Babna Connect.", image: `${SITE_URL}/assets/pages/page-institutions.webp` },
  "/contact": { title: "Contact Babna Connect — Support, partenariats et demandes professionnelles", description: "Contactez Babna Connect pour le support, les partenariats, les demandes commerciales, administratives, juridiques ou publicitaires.", image: `${SITE_URL}/assets/pages/page-contact.webp` },
  "/faq": { title: "FAQ Babna Connect — Questions sur l'application, les modules et le lancement", description: "Retrouvez les réponses essentielles sur les comptes, commerces, réservations, paiements, support, confidentialité et lancement Babna Connect.", image: `${SITE_URL}/assets/pages/page-faq.webp` },
  "/privacy": { title: "Confidentialité Babna Connect — Données, sécurité et transparence", description: "Découvrez les engagements Babna Connect pour la protection des données, la minimisation, le contrôle d'accès, la traçabilité et la transparence.", image: `${SITE_URL}/assets/pages/page-privacy.webp` },
  "/terms": { title: "Conditions Babna Connect — Cadre d'utilisation clair et sécurisé", description: "Consultez les conditions d'utilisation Babna Connect : accès, responsabilités, services, paiements via partenaires agréés et transparence.", image: `${SITE_URL}/assets/pages/page-terms.webp` },
};

function upsertMeta(selector: string, attrs: Record<string, string>, value: string) {
  let node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) {
    node = document.createElement("meta");
    Object.entries(attrs).forEach(([key, attrValue]) => node?.setAttribute(key, attrValue));
    document.head.appendChild(node);
  }
  node.setAttribute("content", value);
}

function upsertLinkCanonical(url: string) {
  let node = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", "canonical");
    document.head.appendChild(node);
  }
  node.setAttribute("href", url);
}

function setPageSeo(path: string) {
  const normalizedPath = path.replace(/\/$/, "") || "/";
  const seo = SEO[normalizedPath] ?? SEO["/"];
  const canonical = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
  const image = seo.image ?? DEFAULT_IMAGE;

  document.title = seo.title;
  upsertMeta('meta[name="description"]', { name: "description" }, seo.description);
  upsertMeta('meta[name="robots"]', { name: "robots" }, seo.noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
  upsertMeta('meta[property="og:title"]', { property: "og:title" }, seo.title);
  upsertMeta('meta[property="og:description"]', { property: "og:description" }, seo.description);
  upsertMeta('meta[property="og:url"]', { property: "og:url" }, canonical);
  upsertMeta('meta[property="og:image"]', { property: "og:image" }, image);
  upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, seo.title);
  upsertMeta('meta[name="twitter:description"]', { name: "twitter:description" }, seo.description);
  upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, image);
  upsertLinkCanonical(canonical);
}

const FOOTER_ROUTES: Record<string, string> = {
  Vision: "/vision",
  Modules: "/modules",
  Application: "/application",
  Roadmap: "/roadmap",
  "Babna Social": "/babna-social",
  "Babna Market": "/babna-market",
  "Babna Booking": "/babna-booking",
  "Babna Pay": "/babna-pay",
  "Babna Business": "/babna-business",
  "Commerçants": "/commercants",
  "Hôtels": "/hotels",
  "Restaurants": "/restaurants",
  "Marques": "/marques",
  "Institutions": "/institutions",
  Contact: "/contact",
  FAQ: "/faq",
  "Confidentialité": "/privacy",
  Conditions: "/terms",
};

const FOOTER_PATHS = new Set<string>(FOOTER_PAGE_SLUGS.map((slug) => `/${slug}`));
const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
const currentFooterSlug = currentPath.startsWith("/") ? currentPath.slice(1) : currentPath;
const isDedicatedFooterPage = FOOTER_PATHS.has(currentPath);
const isTeamPanelPage = PANEL_PATHS.has(currentPath);

setPageSeo(currentPath);

function enhanceFooterNavigation() {
  const footer = document.querySelector(".site-footer");
  if (!footer || footer.getAttribute("data-footer-navigation-ready") === "true") return;

  footer.querySelectorAll<HTMLElement>(".footer-link, ul span").forEach((node) => {
    const label = node.textContent?.trim() ?? "";
    const href = FOOTER_ROUTES[label];
    if (!href) return;

    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.className = node.className.includes("footer-link") ? node.className : "footer-link";
    anchor.textContent = label;
    node.replaceWith(anchor);
  });

  footer.setAttribute("data-footer-navigation-ready", "true");
}

createRoot(rootElement).render(
  <StrictMode>
    {isTeamPanelPage ? <TeamPanel /> : isDedicatedFooterPage ? <FooterInfoPage slug={currentFooterSlug} /> : <RouterProvider router={router} />}
  </StrictMode>,
);

setTimeout(enhanceFooterNavigation, 350);
setTimeout(enhanceFooterNavigation, 1200);
