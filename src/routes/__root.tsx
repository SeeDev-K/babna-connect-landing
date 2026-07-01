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
      { property: "og:image", content: "https://babna-connect.vercel.app/assets/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@GovMindSystems" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" },
      { rel: "canonical", href: "https://babna-connect.vercel.app" },
      { rel: "icon", href: "/assets/favicon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Babna Connect",
          url: "https://babna-connect.vercel.app",
          logo: "https://babna-connect.vercel.app/assets/logo-horizontal.png",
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
  notFoundComponent: FooterContentPage,
});

type FooterPage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  blocks: { title: string; text: string }[];
  cta?: { label: string; href: string };
};

const FOOTER_PAGES: Record<string, FooterPage> = {
  vision: {
    eyebrow: "Vision",
    title: "Connecter le Maroc dans une seule expérience digitale premium.",
    subtitle: "Babna Connect réunit communication, marketplace, services, réservations, paiements via partenaires agréés et CRM local dans une seule plateforme.",
    badge: "Tout le Maroc, dans une seule app",
    blocks: [
      { title: "Une porte digitale locale", text: "Le nom Babna évoque une porte d'entrée vers une communauté marocaine connectée, utile et proche du quotidien." },
      { title: "Une super-app structurée", text: "L'expérience s'articule autour des utilisateurs, commerçants, partenaires et services locaux avec une identité forte." },
      { title: "Une marque premium", text: "Le noir, l'or et l'ivoire donnent à Babna Connect une présence crédible, mémorable et institutionnelle." },
    ],
  },
  modules: {
    eyebrow: "Modules",
    title: "Des modules dédiés à chaque usage du quotidien.",
    subtitle: "Social, Market, Booking, Pay, Business et Loyalty construisent un écosystème cohérent pour citoyens, commerçants et partenaires.",
    badge: "Social · Market · Booking · Pay · Business",
    blocks: [
      { title: "Babna Social", text: "Messages, profils, groupes et communautés pour créer une relation locale directe." },
      { title: "Babna Market", text: "Marketplace locale pour découvrir produits, services, offres et commerçants vérifiés." },
      { title: "Babna Business", text: "Outils CRM, commandes, campagnes et dashboards pour piloter l'activité professionnelle." },
    ],
  },
  application: {
    eyebrow: "Application",
    title: "Une expérience mobile-first élégante et intuitive.",
    subtitle: "L'application Babna Connect met en avant la recherche, les offres, les services, les messages et le tableau de bord utilisateur dans un design noir & or.",
    badge: "Mobile app · Communauté · Marketplace",
    blocks: [
      { title: "Accueil intelligent", text: "Rechercher un service, un produit, un commerçant ou une opportunité près de chez soi." },
      { title: "Marketplace immersive", text: "Explorer offres, catégories, bons plans et commerçants vérifiés dans une interface premium." },
      { title: "Tableau de bord clair", text: "Suivre demandes, favoris, messages et rendez-vous depuis un espace simple." },
    ],
  },
  roadmap: {
    eyebrow: "Roadmap",
    title: "Une feuille de route progressive vers une super-app nationale.",
    subtitle: "Babna Connect peut avancer par étapes : pré-lancement, MVP, partenaires pilotes, ouverture commerciale et croissance nationale.",
    badge: "MVP · Pilotes · Lancement · Croissance",
    blocks: [
      { title: "Pré-lancement", text: "Landing premium, waitlist, branding officiel, formulaires partenaires et premières démonstrations." },
      { title: "MVP", text: "Utilisateurs, commerçants, marketplace, messages, demandes, tableaux de bord et CRM." },
      { title: "Croissance", text: "Partenaires vérifiés, campagnes, analytics, fidélité et optimisation des parcours." },
    ],
  },
  "babna-social": {
    eyebrow: "Babna Social",
    title: "La couche communautaire de Babna Connect.",
    subtitle: "Babna Social connecte les utilisateurs, commerçants et communautés autour de messages, profils, groupes et échanges locaux.",
    badge: "Messages · Groupes · Communautés",
    blocks: [
      { title: "Messages", text: "Échanger simplement avec contacts, commerçants, services et support." },
      { title: "Communautés", text: "Créer des groupes autour des quartiers, intérêts, services et événements." },
      { title: "Relation directe", text: "Rapprocher citoyens, professionnels et partenaires dans une interface unique." },
    ],
  },
  "babna-market": {
    eyebrow: "Babna Market",
    title: "Une marketplace locale pensée pour le commerce marocain.",
    subtitle: "Babna Market donne de la visibilité aux produits, services, promotions et commerçants vérifiés dans une expérience premium.",
    badge: "Boutiques · Produits · Offres",
    blocks: [
      { title: "Commerçants vérifiés", text: "Profils, produits, avis, disponibilité et suivi des commandes." },
      { title: "Découverte premium", text: "Catégories, offres du jour et recommandations locales avec une présentation haut de gamme." },
      { title: "Conversion", text: "Recherche, messages clients, paniers et parcours d'achat simplifiés." },
    ],
  },
  "babna-booking": {
    eyebrow: "Babna Booking",
    title: "La réservation locale rendue simple.",
    subtitle: "Babna Booking centralise rendez-vous, disponibilités, confirmations et services locaux dans un parcours fluide.",
    badge: "Rendez-vous · Services · Confirmation",
    blocks: [
      { title: "Services", text: "Salons, restaurants, ateliers, bien-être, événements et services à domicile." },
      { title: "Calendrier", text: "Suivi des rendez-vous à venir et notifications importantes." },
      { title: "Partenaires", text: "Gestion des demandes, disponibilités et messages professionnels." },
    ],
  },
  "babna-pay": {
    eyebrow: "Babna Pay",
    title: "Un parcours paiement pensé sécurité et confiance.",
    subtitle: "Babna Pay est présenté comme une couche de paiement sécurisée via partenaires agréés, sans exposition bancaire directe de la plateforme.",
    badge: "Partenaires agréés · Sécurité",
    blocks: [
      { title: "Sécurité-first", text: "Paiements opérés via partenaires agréés, avec traçabilité, reçus et protection utilisateur." },
      { title: "Fluidité", text: "Simplifier les achats, réservations et transactions dans le parcours." },
      { title: "Conformité", text: "Communication claire autour du rôle technique de Babna Connect." },
    ],
  },
  "babna-business": {
    eyebrow: "Babna Business",
    title: "L'espace professionnel pour développer l'activité locale.",
    subtitle: "Babna Business offre aux commerçants un tableau de bord pour piloter commandes, produits, clients, messages et performances.",
    badge: "CRM · Commandes · Campagnes",
    blocks: [
      { title: "Dashboard", text: "Chiffre d'affaires, commandes, produits actifs, messages clients et alertes stock." },
      { title: "CRM local", text: "Messages, demandes, avis, clients et opportunités commerciales centralisées." },
      { title: "Croissance", text: "Campagnes, promotions, visibilité premium et suivi des performances." },
    ],
  },
  commercants: {
    eyebrow: "Commerçants",
    title: "Un canal premium pour les commerçants marocains.",
    subtitle: "Babna Connect aide les commerçants à gagner en visibilité, recevoir des demandes et gérer leur relation client depuis un espace dédié.",
    badge: "Commerce local · CRM",
    blocks: [
      { title: "Boutique digitale", text: "Présence claire avec produits, offres, informations pratiques et statut vérifié." },
      { title: "Gestion", text: "Commandes, messages, clients, avis, stock et performance depuis le panel commerçant." },
      { title: "Opportunités", text: "Valoriser quartiers, services et commerce de proximité." },
    ],
    cta: { label: "Proposer un partenariat", href: "/#partner" },
  },
  hotels: {
    eyebrow: "Hôtels",
    title: "Valoriser l'hospitalité locale dans une expérience moderne.",
    subtitle: "Babna Connect peut devenir un canal de découverte, réservation et relation client pour les hôtels et hébergements partenaires.",
    badge: "Hospitalité · Réservation",
    blocks: [
      { title: "Découverte", text: "Établissements, offres, services, photos, avis et informations pratiques." },
      { title: "Réservation", text: "Demandes, disponibilités et confirmations dans un parcours simple." },
      { title: "Relation client", text: "Échange direct avant, pendant et après l'expérience." },
    ],
    cta: { label: "Devenir partenaire hôtel", href: "/#partner" },
  },
  restaurants: {
    eyebrow: "Restaurants",
    title: "Une vitrine digitale pour les restaurants et cafés.",
    subtitle: "Babna Connect donne aux restaurants un espace pour présenter menus, offres, réservations et messages clients.",
    badge: "Menus · Réservations · Offres",
    blocks: [
      { title: "Visibilité", text: "Cuisine, photos, avis, localisation et promotions." },
      { title: "Réservations", text: "Recevoir et organiser les demandes de tables ou événements." },
      { title: "Fidélisation", text: "Offres, retours, messages et relation client continue." },
    ],
    cta: { label: "Inscrire un restaurant", href: "/#partner" },
  },
  marques: {
    eyebrow: "Marques",
    title: "Des campagnes locales avec une identité premium.",
    subtitle: "Les marques peuvent utiliser Babna Connect pour toucher une communauté engagée, proche des usages quotidiens marocains.",
    badge: "Campagnes · Offres · Engagement",
    blocks: [
      { title: "Présence", text: "Espaces et campagnes adaptés au public local." },
      { title: "Offres ciblées", text: "Produits, promotions, collections et événements mis en avant." },
      { title: "Mesure", text: "Impressions, clics, conversions et engagement depuis un dashboard." },
    ],
    cta: { label: "Proposer une collaboration", href: "/#partner" },
  },
  institutions: {
    eyebrow: "Institutions",
    title: "Un canal digital structuré pour les initiatives locales.",
    subtitle: "Babna Connect peut accompagner institutions, associations et partenaires dans la diffusion d'informations et de services utiles.",
    badge: "Information · Services · Proximité",
    blocks: [
      { title: "Communication", text: "Informations, programmes, campagnes et services de proximité." },
      { title: "Accessibilité", text: "Accès simplifié aux informations importantes depuis le mobile." },
      { title: "Confiance", text: "Contenus présentés avec une identité claire et maîtrisée." },
    ],
    cta: { label: "Contacter l'équipe partenariats", href: "/#partner" },
  },
  contact: {
    eyebrow: "Contact",
    title: "Parlons de Babna Connect.",
    subtitle: "Vous souhaitez rejoindre la liste d'attente, devenir partenaire ou discuter d'une collaboration ? Contactez l'équipe Babna Connect.",
    badge: "Support · Partenariat",
    blocks: [
      { title: "Contact général", text: "Demandes générales, informations projet et pré-lancement." },
      { title: "Partenariats", text: "Commerçants, hôtels, restaurants, marques et institutions peuvent proposer une collaboration." },
      { title: "Support", text: "Les demandes importantes sont traitées avec une approche claire et professionnelle." },
    ],
    cta: { label: "Aller au formulaire", href: "/#partner" },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes sur Babna Connect.",
    subtitle: "Les réponses essentielles sur la vision, les modules, le lancement, les paiements et les partenariats.",
    badge: "Réponses rapides",
    blocks: [
      { title: "Disponible quand ?", text: "La plateforme est en préparation. La liste d'attente permet d'être informé en priorité." },
      { title: "Commerçants acceptés ?", text: "Oui, un espace professionnel est prévu pour produits, commandes, messages, campagnes et performance." },
      { title: "Paiements sécurisés ?", text: "Les paiements doivent être intégrés via des partenaires agréés dans une logique de confiance." },
    ],
    cta: { label: "Rejoindre la liste d'attente", href: "/#waitlist" },
  },
};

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

function FooterContentPage() {
  const slug = typeof window !== "undefined" ? window.location.pathname.replace(/^\//, "").replace(/\/$/, "") : "contact";
  const page = FOOTER_PAGES[slug] ?? FOOTER_PAGES.contact;

  return (
    <main className="min-h-dvh bg-bg-cream text-charcoal overflow-hidden">
      <section className="relative section-padding section-isolate">
        <div className="absolute inset-0 zellige opacity-70 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[42rem] h-[42rem] rounded-full bg-gold/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[34rem] h-[34rem] rounded-full bg-green-deep/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative z-10">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-green-deep hover:text-gold transition-colors mb-10">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            Retour à l'accueil
          </a>

          <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-16 items-start">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-deep/5 border border-green-deep/10 text-green-deep text-xs font-bold uppercase tracking-[0.18em]">
                {page.eyebrow}
              </span>
              <h1 className="hero-title font-sora font-bold text-charcoal mt-6 max-w-5xl">{page.title}</h1>
              <p className="mt-6 text-base md:text-lg text-stone leading-relaxed max-w-3xl">{page.subtitle}</p>

              <div className="grid md:grid-cols-3 gap-4 md:gap-5 mt-10">
                {page.blocks.map((block, index) => (
                  <article key={index} className="premium-card p-5 md:p-6 card-hover">
                    <div className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center font-sora font-bold mb-5">
                      {index + 1}
                    </div>
                    <h2 className="font-sora font-bold text-lg text-charcoal">{block.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{block.text}</p>
                  </article>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href={page.cta?.href ?? "/#waitlist"} className="btn-primary">{page.cta?.label ?? "Rejoindre la liste d'attente"}</a>
                <a href="/" className="btn-line-green">Retour à l'accueil</a>
              </div>
            </div>

            <aside className="premium-card p-6 md:p-7 lg:sticky lg:top-28">
              <img src="/assets/logo-circle.png" alt="Babna Connect" className="w-20 h-20 rounded-full object-contain mb-6" />
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold mb-3">{page.badge}</p>
              <h2 className="font-sora font-bold text-xl text-charcoal">Babna Connect</h2>
              <p className="mt-3 text-sm text-stone leading-relaxed">La super-app marocaine pensée pour connecter citoyens, commerçants, services et partenaires dans une seule expérience locale.</p>
              <div className="mt-6 h-px bg-gradient-to-r from-gold/40 via-green-deep/20 to-transparent" />
              <p className="mt-5 text-xs text-stone-light uppercase tracking-wider">Powered by GovMind Systems</p>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
