type Metric = { value: string; label: string };
type Block = { title: string; text: string };
type FooterPage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  heroAlt: string;
  theme: string;
  metrics: Metric[];
  blocks: Block[];
  ctaLabel: string;
  ctaHref: string;
};

export const FOOTER_PAGE_SLUGS = [
  "vision",
  "modules",
  "application",
  "roadmap",
  "babna-social",
  "babna-market",
  "babna-booking",
  "babna-pay",
  "babna-business",
  "commercants",
  "hotels",
  "restaurants",
  "marques",
  "institutions",
  "contact",
  "faq",
] as const;

export type FooterPageSlug = (typeof FOOTER_PAGE_SLUGS)[number];

const FALLBACKS: Record<FooterPageSlug, string> = {
  vision: "/assets/og-image.png",
  modules: "/assets/admin-panel.webp",
  application: "/assets/phone-home.webp",
  roadmap: "/assets/og-image.png",
  "babna-social": "/assets/dashboard-user.webp",
  "babna-market": "/assets/phone-market.webp",
  "babna-booking": "/assets/dashboard-user.webp",
  "babna-pay": "/assets/merchant-panel.webp",
  "babna-business": "/assets/merchant-panel.webp",
  commercants: "/assets/merchant-panel.webp",
  hotels: "/assets/og-image.png",
  restaurants: "/assets/phone-market.webp",
  marques: "/assets/admin-panel.webp",
  institutions: "/assets/og-image.png",
  contact: "/assets/logo-footer-dark.png",
  faq: "/assets/logo-circle.png",
};

const PAGES: Record<FooterPageSlug, FooterPage> = {
  vision: {
    eyebrow: "Vision stratégique",
    title: "Une porte digitale premium pour connecter tout le Maroc.",
    subtitle: "Babna Connect réunit citoyens, commerçants, services et partenaires dans une expérience locale, souveraine et haut de gamme.",
    badge: "Vision · Souveraineté · Communauté",
    heroAlt: "Vision Babna Connect avec porte marocaine, carte du Maroc et plateformes digitales",
    theme: "De l'idée d'une porte ouverte vers une super-app nationale.",
    metrics: [{ value: "1", label: "plateforme" }, { value: "5+", label: "modules" }, { value: "100%", label: "local-first" }],
    blocks: [
      { title: "Ancrage marocain", text: "Une identité inspirée des portes marocaines, du zellige et d'un réseau national connecté." },
      { title: "Super-app nationale", text: "Une même expérience pour acheter, réserver, communiquer, suivre et développer des services locaux." },
      { title: "Image de confiance", text: "Le noir, l'or et l'ivoire installent une présence premium et institutionnelle." },
    ],
    ctaLabel: "Rejoindre la vision",
    ctaHref: "/#waitlist",
  },
  modules: {
    eyebrow: "Architecture produit",
    title: "Chaque module a un rôle clair dans l'écosystème Babna Connect.",
    subtitle: "Social, Market, Booking, Pay, Business et Loyalty forment un hub cohérent autour du logo et de la carte du Maroc.",
    badge: "Social · Market · Booking · Pay · Business · Loyalty",
    heroAlt: "Hub des modules Babna Connect autour du logo central",
    theme: "Une architecture modulaire, lisible et scalable.",
    metrics: [{ value: "6", label: "modules" }, { value: "360°", label: "parcours" }, { value: "1", label: "hub" }],
    blocks: [
      { title: "Social", text: "Messages, groupes, notifications et communautés locales." },
      { title: "Market & Booking", text: "Produits, services, réservations, calendriers et commerçants vérifiés." },
      { title: "Pay & Business", text: "Paiement via partenaires agréés, wallet, CRM, campagnes et dashboards." },
    ],
    ctaLabel: "Voir l'expérience produit",
    ctaHref: "/#premium-product-showcase",
  },
  application: {
    eyebrow: "Application mobile",
    title: "Une expérience mobile-first noir & or, pensée pour le quotidien.",
    subtitle: "L'app met en avant recherche, modules, recommandations et services locaux dans une interface premium.",
    badge: "Mobile · Modules · Services",
    heroAlt: "Application mobile Babna Connect avec modules principaux",
    theme: "Un accueil premium, rapide et immédiatement compréhensible.",
    metrics: [{ value: "9:41", label: "mobile" }, { value: "6", label: "modules" }, { value: "24h", label: "local" }],
    blocks: [
      { title: "Accueil modulaire", text: "Social, Market, Booking, Pay, Business et Loyalty visibles dès l'entrée." },
      { title: "Recherche centrale", text: "Trouver un service, un produit ou une opportunité depuis l'écran principal." },
      { title: "Recommandations", text: "Découvrir des lieux et services proches avec un rendu noir & or immersif." },
    ],
    ctaLabel: "Rejoindre la liste d'attente",
    ctaHref: "/#waitlist",
  },
  roadmap: {
    eyebrow: "Roadmap",
    title: "De la vision au déploiement national.",
    subtitle: "Une feuille de route claire : pré-lancement, MVP, pilotes, lancement public et croissance nationale.",
    badge: "Pré-lancement · MVP · Pilotes · Croissance",
    heroAlt: "Roadmap Babna Connect en cinq étapes premium",
    theme: "Construire vite, mais avec structure, qualité et crédibilité.",
    metrics: [{ value: "01", label: "vision" }, { value: "03", label: "pilotes" }, { value: "05", label: "croissance" }],
    blocks: [
      { title: "Pré-lancement", text: "Identité, landing, waitlist, pages dédiées et premières demandes partenaires." },
      { title: "MVP", text: "Comptes, marketplace, booking, messages, paiements partenaires et panels." },
      { title: "Croissance", text: "Expansion par villes, campagnes, fidélité et business scale." },
    ],
    ctaLabel: "Devenir partenaire pilote",
    ctaHref: "/#partner",
  },
  "babna-social": {
    eyebrow: "Babna Social",
    title: "La relation locale au coeur de Babna Connect.",
    subtitle: "Babna Social réunit messages, communautés, groupes, notifications et conversations utiles.",
    badge: "Messages · Groupes · Communauté",
    heroAlt: "Babna Social avec messages et groupes communautaires",
    theme: "Créer un lien vivant entre les personnes, les services et les commerçants.",
    metrics: [{ value: "8", label: "messages" }, { value: "5", label: "groupes" }, { value: "320", label: "membres" }],
    blocks: [
      { title: "Messages", text: "Discuter avec contacts, commerçants, services et support." },
      { title: "Groupes", text: "Réunir voisins, familles, entrepreneurs et communautés d'intérêt." },
      { title: "Notifications", text: "Suivre réponses, annonces, événements et messages importants." },
    ],
    ctaLabel: "Découvrir l'application",
    ctaHref: "/application",
  },
  "babna-market": {
    eyebrow: "Babna Market",
    title: "Une marketplace locale immersive pour produits, services et offres.",
    subtitle: "Babna Market valorise produits marocains, offres flash, commerçants vérifiés et catégories populaires.",
    badge: "Marketplace · Offres · Commerçants",
    heroAlt: "Babna Market mobile avec produits locaux et commerçants vérifiés",
    theme: "Transformer le commerce local en expérience digitale premium.",
    metrics: [{ value: "-25%", label: "offres" }, { value: "4.9", label: "avis" }, { value: "7/7", label: "support" }],
    blocks: [
      { title: "Produits locaux", text: "Argan, miel, épices, artisanat et services mis en avant." },
      { title: "Commerçants vérifiés", text: "Avis, ancienneté et informations de confiance visibles." },
      { title: "Achat fluide", text: "Catégories, promotions, panier et livraison structurent la conversion." },
    ],
    ctaLabel: "Devenir commerçant",
    ctaHref: "/commercants",
  },
  "babna-booking": {
    eyebrow: "Babna Booking",
    title: "Réservez services, tables et séjours en quelques clics.",
    subtitle: "Babna Booking centralise calendriers, rendez-vous confirmés, établissements vérifiés et réservations rapides.",
    badge: "Réservation · Calendrier · Confirmation",
    heroAlt: "Babna Booking avec calendrier, réservation rapide et établissements vérifiés",
    theme: "Un parcours de réservation sans friction pour les services de proximité.",
    metrics: [{ value: "17", label: "juillet" }, { value: "4", label: "catégories" }, { value: "7/7", label: "support" }],
    blocks: [
      { title: "Calendrier", text: "Voir dates, horaires, disponibilités et confirmations." },
      { title: "Établissements", text: "Restaurants, hôtels, spas et services validés." },
      { title: "Réservation express", text: "Un parcours rapide avec confirmation immédiate." },
    ],
    ctaLabel: "Proposer un service",
    ctaHref: "/#partner",
  },
  "babna-pay": {
    eyebrow: "Babna Pay",
    title: "Un parcours paiement présenté avec clarté, sécurité et conformité.",
    subtitle: "Babna Pay met en scène paiement QR, wallet, reçu numérique et partenaires agréés.",
    badge: "QR · Wallet · Reçu · Sécurité",
    heroAlt: "Babna Pay avec paiement QR, wallet, reçu numérique et partenaires agréés",
    theme: "La confiance financière se construit avec transparence et partenaires habilités.",
    metrics: [{ value: "QR", label: "paiement" }, { value: "250", label: "MAD" }, { value: "100%", label: "sécurisé" }],
    blocks: [
      { title: "Paiement via QR", text: "Demande de paiement, scan et confirmation instantanée." },
      { title: "Wallet intégré", text: "Solde, cartes, transactions et historique visibles." },
      { title: "Partenaires agréés", text: "Rassurer avec reçus, validation et prestataires de confiance." },
    ],
    ctaLabel: "Discuter intégration paiement",
    ctaHref: "/contact",
  },
  "babna-business": {
    eyebrow: "Babna Business",
    title: "Le cockpit professionnel des commerçants et partenaires.",
    subtitle: "Babna Business centralise ventes, commandes, produits, messages, stock et performance.",
    badge: "CRM · Commandes · Croissance",
    heroAlt: "Babna Business dashboard noir et or avec ventes, commandes et messages",
    theme: "Un panel premium pour piloter son activité sans complexité technique.",
    metrics: [{ value: "12K", label: "ventes" }, { value: "48", label: "commandes" }, { value: "23", label: "messages" }],
    blocks: [
      { title: "Ventes", text: "CA, commandes, panier moyen et nouveaux clients." },
      { title: "Produits", text: "Produit vedette, stock faible et catalogue populaire." },
      { title: "Relation client", text: "Messages récents, alertes et commandes à traiter." },
    ],
    ctaLabel: "Ouvrir un espace commerçant",
    ctaHref: "/commercants",
  },
  commercants: {
    eyebrow: "Commerçants",
    title: "Un canal premium pour vendre, communiquer et fidéliser localement.",
    subtitle: "Les commerçants disposent d'une vitrine digitale, d'un CRM, d'offres ciblées et d'un dashboard clair.",
    badge: "Commerce local · Visibilité · CRM",
    heroAlt: "Commerçant local Babna Connect avec dashboard boutique et commandes",
    theme: "Aider les commerces marocains à passer au niveau digital supérieur.",
    metrics: [{ value: "128", label: "commandes" }, { value: "86", label: "produits" }, { value: "+18%", label: "ventes" }],
    blocks: [
      { title: "Boutique vérifiée", text: "Présence humaine, locale et rassurante." },
      { title: "Tableau de bord", text: "Commandes, ventes, produits et messages en un coup d'oeil." },
      { title: "Croissance", text: "Offres ciblées, clients, visibilité et relation durable." },
    ],
    ctaLabel: "Proposer mon commerce",
    ctaHref: "/#partner",
  },
  hotels: {
    eyebrow: "Hôtels",
    title: "Une présence digitale élégante pour l'hospitalité marocaine.",
    subtitle: "Les hôtels partenaires présentent offres, réservations, check-in, avis et support client.",
    badge: "Hospitalité · Séjour · Check-in",
    heroAlt: "Réservation hôtel premium avec Riad Babna Palace et check-in mobile",
    theme: "Une passerelle premium entre voyageurs, locaux et établissements partenaires.",
    metrics: [{ value: "4.9", label: "avis" }, { value: "524", label: "avis" }, { value: "4", label: "nuits" }],
    blocks: [
      { title: "Séjour premium", text: "Riad, chambre, dates, voyageurs et récapitulatif." },
      { title: "Check-in", text: "Arrivée rapide, mobile et sécurisée." },
      { title: "Confiance", text: "Avis vérifiés, paiement sécurisé et support 24/7." },
    ],
    ctaLabel: "Devenir hôtel partenaire",
    ctaHref: "/#partner",
  },
  restaurants: {
    eyebrow: "Restaurants",
    title: "Une vitrine premium pour restaurants, cafés et expériences culinaires.",
    subtitle: "Restaurants et cafés peuvent présenter menus digitaux, réservations, offres et avis vérifiés.",
    badge: "Menus · Réservations · Avis",
    heroAlt: "Restaurant premium Babna Connect avec menu digital et réservation instantanée",
    theme: "Faire découvrir les bonnes adresses avec un parcours beau et simple.",
    metrics: [{ value: "4.8", label: "avis" }, { value: "326", label: "avis" }, { value: "20:30", label: "réservation" }],
    blocks: [
      { title: "Réservation", text: "Date, heure, convives, terrasse et confirmation immédiate." },
      { title: "Menu digital", text: "Pastilla, tajine, couscous, desserts et boissons." },
      { title: "Avis vérifiés", text: "Témoignages, notes et paiement sécurisé." },
    ],
    ctaLabel: "Inscrire un restaurant",
    ctaHref: "/#partner",
  },
  marques: {
    eyebrow: "Marques",
    title: "Des campagnes locales premium pour toucher une communauté engagée.",
    subtitle: "Les marques pilotent campagnes, audience, canaux, conversions et performances depuis une interface dédiée.",
    badge: "Campagnes · ROAS · Analytics",
    heroAlt: "Marques partenaires avec tableau marketing et statistiques de campagne",
    theme: "Passer d'une publicité isolée à une présence locale mesurable.",
    metrics: [{ value: "248K", label: "portée" }, { value: "6.8%", label: "engagement" }, { value: "4.3x", label: "ROAS" }],
    blocks: [
      { title: "Campagnes ciblées", text: "Atteindre la bonne audience au bon moment." },
      { title: "Statistiques", text: "Portée, engagement, conversions et canaux performants." },
      { title: "Partenaires", text: "Collaborer avec des marques et commerces de confiance." },
    ],
    ctaLabel: "Proposer une campagne",
    ctaHref: "/#partner",
  },
  institutions: {
    eyebrow: "Institutions",
    title: "Un canal structuré pour services citoyens et communication locale.",
    subtitle: "Institutions, associations et administrations peuvent diffuser informations, demandes, rendez-vous et annonces.",
    badge: "Citoyens · Services · Proximité",
    heroAlt: "Institutions et services citoyens avec tableau de bord et application mobile",
    theme: "Rapprocher les informations utiles des citoyens et communautés.",
    metrics: [{ value: "1 248", label: "demandes" }, { value: "532", label: "rdv" }, { value: "4.7/5", label: "satisfaction" }],
    blocks: [
      { title: "Services citoyens", text: "Demandes, rendez-vous, documents et signalements." },
      { title: "Communication locale", text: "Actualités, annonces officielles et messages utiles." },
      { title: "Engagement", text: "Plus de proximité, transparence et efficacité." },
    ],
    ctaLabel: "Contacter l'équipe partenariats",
    ctaHref: "/#partner",
  },
  contact: {
    eyebrow: "Contact",
    title: "Support premium, humain, rapide et professionnel.",
    subtitle: "Un point d'entrée clair pour envoyer une demande, chatter, appeler, écrire et suivre ses tickets.",
    badge: "Support · Chat · WhatsApp · Tickets",
    heroAlt: "Support premium Babna Connect avec formulaire, chat et équipe support",
    theme: "Transformer chaque demande en relation suivie et professionnelle.",
    metrics: [{ value: "12K", label: "demandes" }, { value: "2h18", label: "réponse" }, { value: "7j/7", label: "dispo" }],
    blocks: [
      { title: "Formulaire", text: "Nom, email, téléphone, sujet et message pour cadrer la demande." },
      { title: "Multi-canal", text: "Chat, email, WhatsApp, téléphone et centre d'aide." },
      { title: "Suivi", text: "Tickets, messages directs et accompagnement personnalisé." },
    ],
    ctaLabel: "Aller au formulaire partenaire",
    ctaHref: "/#partner",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Les réponses essentielles avant le lancement.",
    subtitle: "Une page claire pour comprendre le compte, les commerçants, la réservation, le paiement et le support.",
    badge: "Questions · Aide · Support",
    heroAlt: "Questions fréquentes Babna Connect avec centre d'aide mobile",
    theme: "Répondre vite, rassurer clairement, convertir mieux.",
    metrics: [{ value: "24/7", label: "aide" }, { value: "4.9/5", label: "satisfaction" }, { value: "10K", label: "users" }],
    blocks: [
      { title: "Compte", text: "Créer son compte, gérer profil et préférences." },
      { title: "Marketplace", text: "Publier, gérer et valoriser un commerce." },
      { title: "Paiement & support", text: "Modes de paiement, sécurité, tickets et assistance." },
    ],
    ctaLabel: "Rejoindre la liste d'attente",
    ctaHref: "/#waitlist",
  },
};

export function FooterInfoPage({ slug }: { slug: string }) {
  const normalized = slug.replace(/^\//, "").replace(/\/$/, "") as FooterPageSlug;
  const page = PAGES[normalized] ?? PAGES.contact;
  const heroImage = `/assets/pages/page-${normalized}.webp`;
  const fallbackImage = FALLBACKS[normalized] ?? "/assets/og-image.png";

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

          <div className="grid lg:grid-cols-[minmax(0,1fr)_460px] gap-10 lg:gap-16 items-start">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-deep/5 border border-green-deep/10 text-green-deep text-xs font-bold uppercase tracking-[0.18em]">{page.eyebrow}</span>
              <h1 className="hero-title font-sora font-bold text-charcoal mt-6 max-w-5xl">{page.title}</h1>
              <p className="mt-6 text-base md:text-lg text-stone leading-relaxed max-w-3xl">{page.subtitle}</p>

              <div className="grid sm:grid-cols-3 gap-3 mt-8 max-w-3xl">
                {page.metrics.map((metric) => (
                  <div key={metric.label} className="premium-card p-4">
                    <p className="font-sora font-bold text-2xl text-green-deep">{metric.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-stone-light">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-3 gap-4 md:gap-5 mt-10">
                {page.blocks.map((block, index) => (
                  <article key={index} className="premium-card p-5 md:p-6 card-hover">
                    <div className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center font-sora font-bold mb-5">{index + 1}</div>
                    <h2 className="font-sora font-bold text-lg text-charcoal">{block.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{block.text}</p>
                  </article>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href={page.ctaHref} className="btn-primary">{page.ctaLabel}</a>
                <a href="/" className="btn-line-green">Retour à l'accueil</a>
              </div>
            </div>

            <aside className="premium-card p-4 md:p-5 lg:sticky lg:top-28 overflow-hidden">
              <div className="relative rounded-[1.1rem] overflow-hidden bg-bg-premium-dark border border-gold/20">
                <img
                  src={heroImage}
                  alt={page.heroAlt}
                  className="w-full max-h-[580px] object-contain"
                  onError={(event) => {
                    const img = event.currentTarget;
                    if (img.src.endsWith(fallbackImage)) return;
                    img.src = fallbackImage;
                  }}
                />
              </div>
              <div className="p-3 md:p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold mb-3">{page.badge}</p>
                <h2 className="font-sora font-bold text-xl text-charcoal">Babna Connect</h2>
                <p className="mt-3 text-sm text-stone leading-relaxed">{page.theme}</p>
                <div className="mt-6 h-px bg-gradient-to-r from-gold/40 via-green-deep/20 to-transparent" />
                <p className="mt-5 text-xs text-stone-light uppercase tracking-wider">Powered by GovMind Systems</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
