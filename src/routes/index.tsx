import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Index });

const superAppPoints = [
  ["Un seul point d'entrée", "Babna Connect réunit les usages locaux essentiels : communication, découverte, réservation, paiement via partenaires agréés, fidélité et suivi."],
  ["Pour les utilisateurs", "Une expérience simple pour trouver un commerce, échanger, réserver un service, suivre une demande et recevoir les bonnes informations au bon moment."],
  ["Pour les professionnels", "Commerçants, hôtels, restaurants, marques et institutions disposent d'une vitrine claire et d'outils business pour gérer visibilité, contacts et opportunités."],
  ["Pensée pour le Maroc", "La plateforme adopte une identité marocaine premium, une logique locale et une structure professionnelle prête à évoluer avec les partenaires."],
];

const footerColumns = [
  ["Plateforme", [["Vision", "/vision"], ["Modules", "/modules"], ["Application", "/application"], ["Roadmap", "/roadmap"]]],
  ["Modules", [["Babna Social", "/babna-social"], ["Babna Market", "/babna-market"], ["Babna Booking", "/babna-booking"], ["Babna Pay", "/babna-pay"], ["Babna Business", "/babna-business"]]],
  ["Partenaires", [["Commerçants", "/commercants"], ["Hôtels", "/hotels"], ["Restaurants", "/restaurants"], ["Marques", "/marques"], ["Institutions", "/institutions"]]],
  ["Aide & légal", [["Contact", "/contact"], ["Contacts professionnels", "/contacts-professionnels"], ["FAQ", "/faq"], ["Confidentialité", "/privacy"], ["Conditions", "/terms"]]],
];

function WaitlistForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Veuillez saisir un email valide.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <div className="rounded-[2rem] border border-gold/20 bg-white/[0.07] p-8 text-center shadow-2xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">✓</div>
        <h3 className="font-sora text-2xl font-bold text-white">Inscription reçue</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/55">Votre demande est enregistrée. L'équipe Babna Connect vous contactera au bon moment.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} autoComplete="off" data-form-type="other" className="rounded-[2rem] border border-gold/20 bg-white/[0.07] p-5 shadow-2xl md:p-7">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">Waiting list</p>
      <h3 className="mt-2 font-sora text-2xl font-bold text-white">Soyez informé du lancement</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/50">Utilisateurs, commerçants, partenaires et institutions peuvent rejoindre la liste d'attente.</p>
      {error && <p className="mt-3 text-sm text-red-moroccan">{error}</p>}

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <input name="nom" autoComplete="off" required placeholder="Nom complet" className="rounded-xl border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-gold/50" />
        <input name="email" autoComplete="off" required type="email" placeholder="Email" className="rounded-xl border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-gold/50" />
        <input name="tel" autoComplete="off" placeholder="Téléphone" className="rounded-xl border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-gold/50" />
        <input name="ville" autoComplete="off" placeholder="Ville" className="rounded-xl border border-white/12 bg-white/[0.07] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-gold/50" />
      </div>

      <select name="profil" defaultValue="" className="mt-3 w-full rounded-xl border border-white/12 bg-[#15100b] px-4 py-3 text-white outline-none focus:border-gold/50">
        <option value="" disabled>Profil</option>
        <option>Utilisateur</option>
        <option>Commerçant</option>
        <option>Partenaire</option>
        <option>Institution</option>
        <option>Marque</option>
      </select>
      <button className="btn-gold mt-3 w-full justify-center">Rejoindre la waiting list</button>
    </form>
  );
}

function Index() {
  return (
    <main className="min-h-dvh bg-bg-cream text-charcoal">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080604]/80 backdrop-blur-xl">
        <div className="container-wide flex h-20 max-w-[1320px] items-center justify-between px-4 sm:px-6">
          <a href="/" aria-label="Babna Connect"><img src="/assets/logo-footer-dark.png" alt="Babna Connect" className="h-11 w-auto md:h-14" /></a>
          <nav className="hidden items-center gap-7 text-sm text-white/60 lg:flex">
            <a href="/vision" className="transition-colors hover:text-gold">Vision</a>
            <a href="/modules" className="transition-colors hover:text-gold">Modules</a>
            <a href="/application" className="transition-colors hover:text-gold">Application</a>
            <a href="/contact" className="transition-colors hover:text-gold">Contact</a>
          </nav>
          <a href="#waitlist" className="btn-gold px-5 py-2.5 text-sm">Waiting list</a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-bg-premium-dark pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <div className="absolute inset-0 zellige opacity-[0.05]" />
        <div className="absolute right-0 top-0 h-[42rem] w-[42rem] rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[34rem] w-[34rem] rounded-full bg-green-deep/25 blur-3xl" />
        <div className="container-wide relative z-10 max-w-[1320px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div>
              <span className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">Super-app marocaine</span>
              <h1 className="mt-7 font-sora text-5xl font-bold leading-[0.92] tracking-[-0.07em] md:text-7xl xl:text-8xl">Babna Connect, la porte digitale de votre communauté locale.</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-xl">Une super-app marocaine qui réunit communication, marketplace, réservation, paiement via partenaires agréés, fidélité et outils business dans une seule expérience premium.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#waitlist" className="btn-gold">Rejoindre la waiting list</a>
                <a href="#super-app" className="btn-line-light">Comprendre la super-app</a>
              </div>
            </div>
            <div className="rounded-[2rem] border border-gold/20 bg-white/[0.06] p-3 shadow-2xl md:p-5">
              <img src="/assets/pages/page-application.webp" alt="Application Babna Connect" className="w-full rounded-[1.5rem]" />
            </div>
          </div>
        </div>
      </section>

      <section id="super-app" className="section-padding bg-[#f8f1e4]">
        <div className="container-wide max-w-[1180px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-green-deep">Une app, un écosystème</span>
              <h2 className="mt-4 max-w-4xl font-sora text-4xl font-bold leading-[1] tracking-[-0.05em] md:text-6xl">Une super-app locale, claire et crédible.</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone md:text-lg">Babna Connect n'est pas une simple vitrine. C'est une porte digitale pensée pour connecter les usages du quotidien avec les professionnels locaux : discuter, découvrir, réserver, payer via partenaires agréés, suivre et fidéliser.</p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone md:text-lg">La bannière officielle présente l'application mobile, la marketplace et le dashboard professionnel pour donner une vision concrète du produit en préparation.</p>
            </div>
            <div className="rounded-[2rem] border border-gold/20 bg-white/80 p-3 shadow-xl md:p-4">
              <div className="overflow-hidden rounded-[1.5rem] bg-bg-premium-dark shadow-2xl">
                <img src="/assets/pages/home-superapp-banner.svg" alt="Bannière Babna Connect avec mockup mobile, marketplace et dashboard" className="w-full rounded-[1.5rem] object-cover" loading="lazy" />
              </div>
              <p className="mt-4 text-center text-sm leading-relaxed text-stone">Une expérience pensée pour connecter citoyens, commerces, services et partenaires dans une seule super-app marocaine premium.</p>
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {superAppPoints.map(([title, text]) => (
              <article key={title} className="rounded-3xl border border-gold/15 bg-white/80 p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl">
                <h3 className="font-sora text-xl font-bold text-charcoal">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="waitlist" className="section-padding relative overflow-hidden bg-bg-premium-dark text-white">
        <div className="absolute inset-0 zellige opacity-[0.05]" />
        <div className="container-wide relative z-10 max-w-[1180px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">Lancement prochain</span>
              <h2 className="mt-4 font-sora text-4xl font-bold leading-[1] tracking-[-0.05em] md:text-6xl">Entrez tôt dans l'écosystème Babna Connect.</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/60">Inscrivez-vous pour recevoir les nouvelles du lancement, les accès pilotes et les opportunités commerçants ou partenaires.</p>
            </div>
            <WaitlistForm />
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-[#0b0806] py-14 text-white md:py-20">
        <div className="absolute inset-0 zellige opacity-[0.04]" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-wide relative z-10 max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.15fr_1.85fr]">
            <div>
              <img src="/assets/logo-footer-dark.png" alt="Babna Connect" className="h-16 w-auto" />
              <p className="mt-5 max-w-md leading-relaxed text-white/55">Babna Connect est une super-app marocaine premium qui relie utilisateurs, commerces, marques, institutions et services locaux dans un seul écosystème.</p>
              <div className="mt-6 grid gap-3 text-sm text-white/50">
                <p><b className="text-gold">Éditeur :</b> GovMind Systems</p>
                <p><b className="text-gold">Territoire :</b> Maroc · Casablanca</p>
                <p><b className="text-gold">Canaux officiels :</b> <a href="/contacts-professionnels" className="text-gold hover:underline">Contacts professionnels</a></p>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {footerColumns.map(([title, links]) => (
                <div key={title as string}>
                  <h3 className="font-sora text-sm font-bold uppercase tracking-[0.18em] text-gold">{title as string}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-white/50">
                    {(links as string[][]).map(([label, href]) => <li key={href}><a href={href} className="transition-colors hover:text-gold">{label}</a></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
            <span>© 2026 Babna Connect — Powered by GovMind Systems. Tous droits réservés.</span>
            <div className="flex flex-wrap gap-4">
              <a href="/privacy" className="hover:text-gold">Confidentialité</a>
              <a href="/terms" className="hover:text-gold">Conditions</a>
              <a href="/faq" className="hover:text-gold">FAQ</a>
              <a href="/contacts-professionnels" className="hover:text-gold">Contacts professionnels</a>
              <a href="/contact" className="hover:text-gold">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
