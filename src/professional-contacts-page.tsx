const contactGroups = [
  {
    title: "Contact général",
    email: "contact@babna-connect.ma",
    purpose: "Pour les demandes générales, les premières prises de contact, les informations globales sur Babna Connect et les orientations vers le bon service.",
    audience: "Visiteurs, partenaires potentiels, médias, utilisateurs curieux et premiers contacts institutionnels.",
  },
  {
    title: "Support",
    email: "support@babna-connect.ma",
    purpose: "Pour les questions d'assistance, les problèmes d'accès, les demandes de suivi, les bugs, les retours utilisateurs et l'aide liée aux services Babna Connect.",
    audience: "Utilisateurs, testeurs, commerçants inscrits et partenaires déjà en relation avec l'équipe.",
  },
  {
    title: "Partenariats",
    email: "partenariats@babna-connect.ma",
    purpose: "Pour construire des collaborations avec commerces, hôtels, restaurants, institutions, associations, marques et acteurs de l'écosystème local.",
    audience: "Partenaires stratégiques, établissements, collectivités, associations, réseaux professionnels et initiatives locales.",
  },
  {
    title: "Commercial",
    email: "commercial@babna-connect.ma",
    purpose: "Pour les offres commerciales, les demandes de démonstration, les opportunités B2B, les packages commerçants et la préparation du lancement terrain.",
    audience: "Commerçants, marques, responsables marketing, agences, franchises et entreprises intéressées par Babna Business.",
  },
  {
    title: "Administrations",
    email: "administrations@babna-connect.ma",
    purpose: "Pour les échanges avec administrations, institutions publiques, organismes, communes, services citoyens et projets de proximité.",
    audience: "Administrations, institutions, collectivités, associations reconnues et organismes de service public.",
  },
  {
    title: "Juridique",
    email: "juridiques@babna-connect.ma",
    purpose: "Pour les demandes liées aux conditions d'utilisation, confidentialité, conformité, contrats, droits, obligations et documents officiels.",
    audience: "Juristes, partenaires, institutions, fournisseurs, responsables conformité et utilisateurs ayant une demande formelle.",
  },
  {
    title: "Clients",
    email: "clients@babna-connect.ma",
    purpose: "Pour la relation client, les demandes de suivi, la satisfaction, les retours d'expérience et les demandes concernant un compte ou un parcours utilisateur.",
    audience: "Clients, utilisateurs inscrits, testeurs MVP et personnes déjà engagées dans l'écosystème Babna Connect.",
  },
  {
    title: "Informations",
    email: "infos@babna-connect.ma",
    purpose: "Pour recevoir des informations sur le projet, le lancement, les modules, les pages dédiées, la roadmap et les actualités Babna Connect.",
    audience: "Public, presse, visiteurs, futurs utilisateurs et personnes souhaitant comprendre le projet avant inscription.",
  },
  {
    title: "Politiques publiques",
    email: "politiques@babna-connect.ma",
    purpose: "Pour les sujets liés à l'impact local, l'inclusion, la transformation digitale de proximité, la communication citoyenne et les initiatives publiques.",
    audience: "Institutions, associations, décideurs publics, acteurs territoriaux et organismes liés aux politiques publiques.",
  },
  {
    title: "Publicité",
    email: "pubs@babna-connect.ma",
    purpose: "Pour les campagnes sponsorisées, partenariats de visibilité, lancements de marque, formats promotionnels et opérations marketing locales.",
    audience: "Marques, agences, annonceurs, responsables acquisition, médias et partenaires commerciaux.",
  },
];

const reasons = [
  ["Clarté", "Une page dédiée évite de mélanger tous les emails dans le footer et aide chaque visiteur à choisir le bon canal."],
  ["Crédibilité", "Babna Connect présente une organisation professionnelle avec des responsabilités séparées : support, business, juridique, institutions et publicité."],
  ["Conversion", "Les commerçants, marques et partenaires comprennent rapidement où envoyer leur demande, ce qui réduit les pertes de contact."],
  ["Suivi", "Chaque adresse correspond à un type de demande afin de mieux qualifier les messages et préparer le futur panel d'équipe."],
];

const projectPoints = [
  ["Une super-app locale", "Babna Connect veut réunir social, marketplace, réservation, paiement via partenaires agréés, fidélité et espace business dans une seule expérience."],
  ["Un écosystème multi-acteurs", "Le projet s'adresse aux utilisateurs, commerces, hôtels, restaurants, marques, institutions et services locaux."],
  ["Une structure professionnelle", "Les contacts séparés montrent que le projet est pensé pour grandir avec une vraie organisation interne."],
];

export function ProfessionalContactsPage() {
  return <main className="min-h-dvh bg-bg-cream text-charcoal">
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080604]/85 backdrop-blur-xl">
      <div className="container-wide flex h-20 max-w-[1320px] items-center justify-between px-4 sm:px-6">
        <a href="/" aria-label="Babna Connect"><img src="/assets/logo-footer-dark.png" alt="Babna Connect" className="h-11 w-auto md:h-14" /></a>
        <nav className="hidden items-center gap-7 text-sm text-white/60 lg:flex">
          <a href="/vision" className="transition-colors hover:text-gold">Vision</a>
          <a href="/modules" className="transition-colors hover:text-gold">Modules</a>
          <a href="/contact" className="transition-colors hover:text-gold">Support</a>
          <a href="/#waitlist" className="transition-colors hover:text-gold">Waiting list</a>
        </nav>
        <a href="/contact" className="btn-gold px-5 py-2.5 text-sm">Contact support</a>
      </div>
    </header>

    <section className="relative overflow-hidden bg-bg-premium-dark py-20 text-white md:py-28">
      <div className="absolute inset-0 zellige opacity-[0.05]" />
      <div className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-gold/20 blur-3xl" />
      <div className="container-wide relative z-10 max-w-[1180px] px-4 text-center sm:px-6">
        <span className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">Contacts professionnels</span>
        <h1 className="mx-auto mt-7 max-w-5xl font-sora text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl">Une page claire pour orienter chaque demande vers le bon service.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/60">Cette page existe pour professionnaliser les échanges autour de Babna Connect. Au lieu d'afficher une longue liste d'emails dans le footer, chaque canal est expliqué, contextualisé et associé à un usage précis.</p>
      </div>
    </section>

    <section className="section-padding bg-[#f8f1e4]">
      <div className="container-wide max-w-[1180px] px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-green-deep">Pourquoi cette page ?</span>
          <h2 className="mt-4 font-sora text-4xl font-bold leading-[1] tracking-[-0.05em] md:text-6xl">Parce que Babna Connect parle à plusieurs publics.</h2>
          <p className="mt-5 text-base leading-relaxed text-stone md:text-lg">Un utilisateur n'a pas la même demande qu'une marque, une administration ou un commerçant. Cette page explique comment nous organisons la relation professionnelle dès le lancement.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([title, text]) => <article key={title} className="premium-card p-6">
            <h3 className="font-sora text-xl font-bold text-charcoal">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone">{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section-padding bg-bg-cream">
      <div className="container-wide max-w-[1180px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">Canaux officiels</span>
            <h2 className="mt-4 font-sora text-4xl font-bold leading-[1] tracking-[-0.05em] md:text-5xl">Choisissez l'adresse adaptée à votre demande.</h2>
            <p className="mt-5 leading-relaxed text-stone">Chaque contact est pensé comme un point d'entrée professionnel vers l'équipe Babna Connect. Cela permet de trier les demandes, répondre plus vite et préparer le futur dashboard interne.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {contactGroups.map((item) => <a key={item.email} href={`mailto:${item.email}`} className="group rounded-3xl border border-gold/15 bg-white/80 p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{item.title}</p>
              <h3 className="mt-2 break-words font-sora text-xl font-bold text-charcoal group-hover:text-green-deep">{item.email}</h3>
              <p className="mt-4 text-sm leading-relaxed text-stone">{item.purpose}</p>
              <p className="mt-4 rounded-2xl border border-gold/15 bg-bg-cream p-3 text-xs leading-relaxed text-stone"><b className="text-green-deep">Public :</b> {item.audience}</p>
            </a>)}
          </div>
        </div>
      </div>
    </section>

    <section className="section-padding bg-bg-premium-dark text-white">
      <div className="container-wide max-w-[1180px] px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">Relation projet</span>
          <h2 className="mt-4 font-sora text-4xl font-bold leading-[1] tracking-[-0.05em] md:text-6xl">Cette page explique aussi la maturité du projet.</h2>
          <p className="mt-5 text-white/60">Babna Connect n'est pas seulement une landing page. C'est un écosystème en préparation, avec des publics, des responsabilités et des demandes qui doivent être traités proprement.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {projectPoints.map(([title, text]) => <article key={title} className="premium-card-dark p-6">
            <h3 className="font-sora text-xl font-bold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">{text}</p>
          </article>)}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="/#waitlist" className="btn-primary">Rejoindre la waiting list</a>
          <a href="/contact" className="btn-line-gold">Contacter le support</a>
        </div>
      </div>
    </section>
  </main>;
}
