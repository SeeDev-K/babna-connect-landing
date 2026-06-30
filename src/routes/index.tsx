import { useEffect, useState, useRef, useCallback, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Index });

function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m ? <>{children}</> : <>{fallback}</>;
}

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setInView(true); return; }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); o.unobserve(el); } }, { threshold: 0.12 });
    o.observe(el);
    return () => o.disconnect();
  }, [ref]);
  return inView;
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s` }}>
      {children}
    </div>
  );
}

function GlobeScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    (async () => {
      try {
        const createGlobe = (await import("cobe")).default;
        let phi = 0; const c = ref.current;
        if (!c) return;
        const g = createGlobe(c, {
          devicePixelRatio: 2, width: 800, height: 800, phi: 0, theta: 0.35, dark: 0, diffuse: 1.4,
          mapSamples: 20000, mapBrightness: 2.8, baseColor: [0.004, 0.302, 0.208],
          markerColor: [0.788, 0.635, 0.29], glowColor: [0.788, 0.635, 0.29],
          markers: [
            { location: [34.0,-6.8], size: 0.09 }, { location: [33.6,-7.6], size: 0.08 },
            { location: [31.6,-8.0], size: 0.07 }, { location: [35.8,-5.8], size: 0.07 },
            { location: [34.0,-4.9], size: 0.06 }, { location: [48.9,2.3], size: 0.05 },
            { location: [51.5,-0.1], size: 0.05 }, { location: [40.4,-3.7], size: 0.05 },
            { location: [30.0,31.2], size: 0.05 }, { location: [25.2,55.3], size: 0.05 },
          ],
          onRender: (state: Record<string, any>) => {
            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) { state.phi = phi; phi += 0.0025; }
          },
        });
        cleanup = () => g.destroy();
      } catch { /* cobe not available */ }
    })();
    return () => cleanup?.();
  }, []);
  return <canvas ref={ref} className="w-full h-full" style={{ maxWidth: "100%", aspectRatio: "1/1" }} />;
}

function SectionHead({ eyebrow, title, subtitle, light }: { eyebrow?: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
      {eyebrow && <span className={`inline-block text-[11px] font-semibold uppercase tracking-[0.22em] mb-4 ${light ? "text-gold-light" : "text-green-deep"}`}>{eyebrow}</span>}
      <h2 className={`section-title font-sora font-bold ${light ? "text-white" : "text-charcoal"}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl mx-auto ${light ? "text-white/60" : "text-stone"}`}>{subtitle}</p>}
    </div>
  );
}

function WaitlistForm({ dark }: { dark?: boolean }) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = data.get("email") as string;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Veuillez saisir un email valide.");
      return;
    }
    setError("");
    setDone(true);
    // TODO: POST lead to backend
  };
  if (done) return (
    <div className="text-center py-8">
      <div className="w-12 h-12 rounded-full bg-green-deep/10 flex items-center justify-center mx-auto mb-3">
        <svg className="w-6 h-6 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
      </div>
      <p className={`font-semibold text-lg ${dark?"text-white":"text-charcoal"}`}>Merci de votre intérêt !</p>
      <p className={`text-sm mt-1 ${dark?"text-white/60":"text-stone"}`}>Nous reviendrons vers vous très bientôt.</p>
    </div>
  );
  const ic = dark ? "border-white/15 bg-white/6 text-white placeholder:text-white/35 focus:border-gold/50" : "border-stone-light/25 bg-white text-charcoal placeholder:text-stone-light focus:border-gold/50";
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && <p className="text-red-moroccan text-xs">{error}</p>}
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="nom" placeholder="Nom complet" className={`w-full px-4 py-3 rounded-xl border ${ic} text-sm outline-none transition-colors`} required />
        <input name="email" type="email" placeholder="Email *" className={`w-full px-4 py-3 rounded-xl border ${ic} text-sm outline-none transition-colors`} required />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="tel" type="tel" placeholder="Téléphone (optionnel)" className={`w-full px-4 py-3 rounded-xl border ${ic} text-sm outline-none transition-colors`} />
        <select name="ville" className={`w-full px-4 py-3 rounded-xl border ${ic} text-sm outline-none transition-colors appearance-none`} defaultValue=""><option value="" disabled>Ville</option><option>Casablanca</option><option>Rabat</option><option>Marrakech</option><option>Fès</option><option>Tanger</option><option>Agadir</option><option>Autre</option></select>
      </div>
      <select name="profil" className={`w-full px-4 py-3 rounded-xl border ${ic} text-sm outline-none transition-colors appearance-none`} defaultValue=""><option value="" disabled>Profil</option><option>Utilisateur</option><option>Commerçant</option><option>Partenaire</option><option>Investisseur</option></select>
      <button className="w-full btn-primary justify-center text-base py-3">Rejoindre la liste d'attente</button>
    </form>
  );
}

function PartnerForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = data.get("email") as string;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Veuillez saisir un email valide.");
      return;
    }
    setError("");
    setDone(true);
    // TODO: POST lead to backend
  };
  if (done) return (
    <div className="text-center py-8">
      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
      </div>
      <p className="font-semibold text-lg text-white">Merci pour votre proposition !</p>
      <p className="text-sm text-white/60 mt-1">Notre équipe vous contactera sous 48h.</p>
    </div>
  );
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && <p className="text-red-moroccan text-xs">{error}</p>}
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="entreprise" placeholder="Nom de l'entreprise" className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/6 text-white placeholder:text-white/35 text-sm outline-none focus:border-gold/50 transition-colors" required />
        <input name="secteur" placeholder="Secteur" className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/6 text-white placeholder:text-white/35 text-sm outline-none focus:border-gold/50 transition-colors" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="contact" placeholder="Nom du contact" className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/6 text-white placeholder:text-white/35 text-sm outline-none focus:border-gold/50 transition-colors" required />
        <input name="email" type="email" placeholder="Email *" className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/6 text-white placeholder:text-white/35 text-sm outline-none focus:border-gold/50 transition-colors" required />
      </div>
      <input name="tel" type="tel" placeholder="Téléphone" className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/6 text-white placeholder:text-white/35 text-sm outline-none focus:border-gold/50 transition-colors" />
      <textarea name="message" placeholder="Message" rows={3} className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/6 text-white placeholder:text-white/35 text-sm outline-none focus:border-gold/50 transition-colors resize-none" />
      <p className="text-xs text-white/30 -mt-1">Notre équipe vous contactera pour étudier les opportunités de collaboration.</p>
      <button className="w-full btn-gold justify-center text-base py-3">Proposer un partenariat</button>
    </form>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items: [string,string][] = [
    ["Babna Connect est-elle une application de messagerie ?","Oui, mais pas seulement. C'est une super-app qui combine messagerie, marketplace, réservation, paiement via partenaires agréés et services digitaux."],
    ["Babna Connect remplace-t-elle WhatsApp ou Instagram ?","Non. Elle propose une expérience différente, plus locale et plus complète, pensée autour des besoins du quotidien au Maroc."],
    ["Les paiements sont-ils sécurisés ?","Les paiements seront opérés via des partenaires agréés et intégrés avec une approche sécurité-first."],
    ["Les commerçants peuvent-ils rejoindre la plateforme ?","Oui, Babna Connect prévoit un espace professionnel pour aider les commerçants à vendre, gérer leurs commandes et fidéliser leurs clients."],
    ["L'application est-elle déjà disponible ?","Babna Connect est en préparation pour un lancement prochain. Rejoignez la liste d'attente pour être informé en priorité."],
    ["Babna Connect est-elle pensée pour le Maroc ?","Oui, l'expérience, le design et les modules sont conçus autour des usages marocains."],
    ["Comment devenir partenaire ?","Remplissez le formulaire de partenariat sur cette page. Notre équipe vous contactera pour étudier les opportunités de collaboration."],
    ["Comment rejoindre la liste d'attente ?","Inscrivez-vous via le formulaire sur cette page. Vous serez informé dès le lancement."],
  ];
  return (
    <div className="max-w-3xl mx-auto">
      {items.map(([q, a], i) => (
        <div key={i} className="border-b border-stone-light/15">
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between py-5 px-1 text-left group">
            <span className="font-inter font-medium text-charcoal pr-4 text-base">{q}</span>
            <span className={`w-6 h-6 rounded-full border border-gold/30 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open === i ? "bg-gold border-gold" : ""}`}>
              <svg className={`w-3 h-3 transition-transform duration-300 ${open === i ? "rotate-45 text-charcoal" : "text-gold"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/></svg>
            </span>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open === i ? "max-h-80 pb-5" : "max-h-0"}`}>
            <p className="text-stone text-sm leading-relaxed pr-8">{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PhoneMockup({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`inline-block phone-frame ${className}`}>
      <div className="phone-screen bg-green-deep">
        <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-20 h-4 bg-charcoal rounded-b-lg" />
    </div>
  );
}

// ─── Security Icons ────────────────────────────────────────────────────────
const SECURITY_ICONS: Record<string, ReactNode> = {
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
  lock: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></>,
  "credit-card": <><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>,
  users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>,
  zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>,
  "check-circle": <><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>,
  key: <><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" /></>,
  "refresh-cw": <><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" /></>,
};

// ─── Animated Counter ──────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const inView = useInView(ref as React.RefObject<HTMLElement | null>);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / (1500 / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(timer); } else setVal(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// ─── Module Data ────────────────────────────────────────────────────────────
const MODULES = [
  { title: "Babna Social", desc: "Messagerie instantanée, profils, groupes, stories, publications, notifications, appels et communautés.", tags: ["Chat privé","Groupes","Stories","Publications","Appels","Communautés"], c: "green" },
  { title: "Babna Market", desc: "Marketplace local, boutiques vérifiées, produits, panier, commandes, livraison et promotions.", tags: ["Boutiques","Produits","Panier","Commandes","Livraison","Promotions"], c: "gold" },
  { title: "Babna Booking", desc: "Réservations hôtels, restaurants, salons, services, événements et rendez-vous en temps réel.", tags: ["Hôtels","Restaurants","Salons","Services","Événements","Rendez-vous"], c: "red" },
  { title: "Babna Pay", desc: "Paiement carte, QR paiement, reçus, historique, wallet et sécurité renforcée via partenaires agréés.", tags: ["Carte","QR Paiement","Wallet","Historique","Reçus","Sécurisé"], c: "gold" },
  { title: "Babna Business", desc: "Dashboard commerçants, gestion produits, commandes, promotions, statistiques et relation client.", tags: ["Dashboard","Produits","Commandes","Promotions","Statistiques","Clients"], c: "green" },
  { title: "Babna Loyalty", desc: "Points, coupons, cashback, parrainage, badges et offres personnalisées pour fidéliser vos clients.", tags: ["Points","Coupons","Cashback","Parrainage","Badges","Offres"], c: "red" },
];

function ModCard({ m, i }: { m: typeof MODULES[0]; i: number }) {
  const cm: Record<string,string> = { green: "border-green-deep/15 bg-green-deep/5 text-green-deep", gold: "border-gold/15 bg-gold/5 text-gold", red: "border-red-moroccan/15 bg-red-moroccan/5 text-red-moroccan" };
  return (
    <Reveal delay={i * 0.08}>
      <div className="geo-border p-6 md:p-7 card-hover h-full bg-white/5">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${cm[m.c]}`}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {m.c === "gold" ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/> : m.c === "red" ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>}
          </svg>
        </div>
        <h3 className="font-sora font-bold text-lg text-white mb-2">{m.title}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-4">{m.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {m.tags.map((t, j) => <span key={j} className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${cm[m.c]}`}>{t}</span>)}
        </div>
      </div>
    </Reveal>
  );
}

const FOOTER_SOCIALS = [
  { url: "https://instagram.com/babnaconnect", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
  { url: "https://linkedin.com/company/babna-connect", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { url: "https://x.com/babnaconnect", d: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" },
  { url: "https://facebook.com/babnaconnect", d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
];

const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

// ─── Main Page ──────────────────────────────────────────────────────────────
function Index() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMenu(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const NAV = [{ h: "#vision", l: "Vision" }, { h: "#modules", l: "Modules" }, { h: "#commerce", l: "Commerçants" }, { h: "#securite", l: "Sécurité" }, { h: "#partenaires", l: "Partenaires" }, { h: "#faq", l: "FAQ" }];

  return (
    <div className="min-h-dvh bg-bg-cream text-charcoal overflow-x-hidden">
      {/* ══════ HEADER ══════ */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#" onClick={(e) => { e.preventDefault(); scrollTop(); }} className="brand">
            <img src="/assets/logo-horizontal.png" alt="Babna Connect" />
          </a>
          <nav className="nav-center">
            <button onClick={scrollTop}>Accueil</button>
            {NAV.map(l => (
              <button key={l.h} onClick={() => scrollTo(l.h.slice(1))}>{l.l}</button>
            ))}
          </nav>
          <div className="header-actions">
            <button onClick={() => scrollTo("waitlist")} className="btn-primary text-sm py-2.5 px-5">Rejoindre la liste d'attente</button>
            <button onClick={() => scrollTo("partner")} className="btn-line-gold text-sm py-2.5 px-5">Devenir partenaire</button>
          </div>
          <button onClick={() => setMenu(!menu)} className="hamburger-btn" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menu ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12"/> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>
        <div className="mobile-panel" style={{ maxHeight: menu ? "420px" : "0" }}>
          <div className="mobile-panel-inner">
            <button onClick={scrollTop}>Accueil</button>
            {NAV.map(l => (
              <button key={l.h} onClick={() => scrollTo(l.h.slice(1))}>{l.l}</button>
            ))}
            <div className="mobile-panel-ctas">
              <button onClick={() => scrollTo("waitlist")} className="w-full btn-primary text-sm justify-center py-2.5">Rejoindre la liste d'attente</button>
              <button onClick={() => scrollTo("partner")} className="w-full btn-line-gold text-sm justify-center py-2.5">Devenir partenaire</button>
            </div>
          </div>
        </div>
      </header>

      <div className="main-wrap">
        {/* ══════ HERO ══════ */}
        <section id="hero" className="hero-section">
          <div className="hero-bg zellige" />
          <div className="hero-bg" style={{ background: "linear-gradient(135deg, rgba(0,77,53,0.02), transparent 50%, rgba(201,162,74,0.04))" }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full hero-content">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70dvh]">
              <div className="order-2 lg:order-1">
                <Reveal>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-deep/5 border border-green-deep/10 text-green-deep text-xs font-semibold tracking-wide mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-deep" />Super-app marocaine — Lancement prochain
                  </span>
                  <h1 className="hero-title font-sora font-bold text-charcoal mt-4">
                    Babna Connect, la porte digitale du <span className="gold-text italic">Maroc connecté</span>
                  </h1>
                  <p className="mt-6 text-base md:text-lg text-stone leading-relaxed max-w-[650px]">
                    Une super-app marocaine qui réunit communication, achats, réservations, paiements sécurisés via partenaires agréés, fidélité et services du quotidien dans une seule expérience locale, fluide et souveraine.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button onClick={() => scrollTo("waitlist")} className="btn-primary">Rejoindre la liste d'attente<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></button>
                    <button onClick={() => scrollTo("modules")} className="btn-line-green">Découvrir les modules</button>
                  </div>
                  <p className="mt-6 text-xs text-stone-light tracking-wide uppercase font-medium">Pensée au Maroc. Conçue pour le quotidien des Marocains. Propulsée par GovMind Systems.</p>
                </Reveal>
              </div>
              <div className="order-1 lg:order-2 relative min-h-[300px] lg:min-h-[500px]">
                <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 1 }}>
                  <div className="w-64 h-64 md:w-96 md:h-96 relative">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-deep/8 to-gold/5 blur-3xl" />
                    <ClientOnly fallback={<div className="w-full h-full rounded-full bg-gradient-to-br from-green-deep/5 to-gold/5" />}>
                      <GlobeScene />
                    </ClientOnly>
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 w-32 md:w-40" style={{ zIndex: 3 }}>
                  <div className="anim-float"><PhoneMockup src="/assets/phone-home.webp" alt="Accueil Babna Connect" /></div>
                </div>
                <div className="absolute top-16 left-0 md:left-4 w-28 md:w-36" style={{ zIndex: 2, transform: "rotate(-6deg)" }}>
                  <div className="anim-float-2"><PhoneMockup src="/assets/phone-wallet.webp" alt="Wallet Babna Connect" /></div>
                </div>
                <div className="absolute top-6 -right-2 md:right-2 w-24 md:w-32" style={{ zIndex: 1, transform: "rotate(4deg)" }}>
                  <div className="anim-float-2"><PhoneMockup src="/assets/phone-market.webp" alt="Marketplace Babna Connect" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════ WHY ══════ */}
        <section className="section-padding bg-offwhite section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="Pourquoi Babna Connect ?" title="Le Maroc numérique a besoin d'une plateforme unique" subtitle="Aujourd'hui dispersée, demain connectée — une seule application pour tout rassembler." />
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
              <Reveal>
                <div className="geo-border p-7 md:p-9 bg-white/40">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-red-moroccan/8 flex items-center justify-center"><svg className="w-[18px] h-[18px] text-red-moroccan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01"/></svg></div>
                    <span className="text-xs font-semibold text-red-moroccan uppercase tracking-wider">Aujourd'hui</span>
                  </div>
                  <h3 className="font-sora font-bold text-xl md:text-2xl text-charcoal mb-4">Tout est dispersé</h3>
                  <ul className="space-y-2.5">
                    {["Trop d'applications","Paiements séparés","Réservations non centralisées","Communication éparpillée","Commerçants peu digitalisés","Manque de confiance"].map((t, i) => (
                      <li key={i} className="flex items-start gap-2.5"><span className="w-4 h-4 rounded-full bg-red-moroccan/8 flex items-center justify-center flex-shrink-0 mt-0.5"><svg className="w-2 h-2 text-red-moroccan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12"/></svg></span><span className="text-sm text-stone">{t}</span></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="geo-border p-7 md:p-9 bg-white/40 border-green-deep/15">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-green-deep/8 flex items-center justify-center"><svg className="w-[18px] h-[18px] text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
                    <span className="text-xs font-semibold text-green-deep uppercase tracking-wider">Avec Babna Connect</span>
                  </div>
                  <h3 className="font-sora font-bold text-xl md:text-2xl text-charcoal mb-4">Tout devient connecté</h3>
                  <ul className="space-y-2.5">
                    {["Une seule application","Un compte unique","Une expérience locale","Paiements via partenaires agréés","Un marketplace marocain","Réservations simples","Outils pour commerçants","Expérience sécurisée et souveraine"].map((t, i) => (
                      <li key={i} className="flex items-start gap-2.5"><span className="w-4 h-4 rounded-full bg-green-deep/8 flex items-center justify-center flex-shrink-0 mt-0.5"><svg className="w-2 h-2 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg></span><span className="text-sm text-stone">{t}</span></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════ VISION ══════ */}
        <section id="vision" className="section-padding bg-bg-cream section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="Vision" title="Une seule porte d'entrée vers les services digitaux du Maroc" subtitle="Babna Connect simplifie le quotidien en réunissant dans une seule application les outils que les Marocains utilisent chaque jour." />
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                { i: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7"/></svg>, t: "Simple", d: "Une interface claire, fluide et accessible à tous, pensée pour simplifier la vie numérique des Marocains." },
                { i: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>, t: "Locale", d: "Une expérience conçue sur mesure pour les habitudes, les commerces et les besoins du marché marocain." },
                { i: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>, t: "Souveraine", d: "Une plateforme digitale marocaine avec une infrastructure pensée pour la souveraineté numérique." },
              ].map((v, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="geo-border p-7 md:p-9 card-hover bg-white/50">
                    <div className="w-10 h-10 rounded-xl bg-green-deep/5 flex items-center justify-center text-green-deep mb-4">{v.i}</div>
                    <h3 className="font-sora font-semibold text-lg text-charcoal mb-2">{v.t}</h3>
                    <p className="text-stone text-sm leading-relaxed">{v.d}</p>
                    <div className="gold-divider mt-4" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ MODULES ══════ */}
        <section id="modules" className="section-padding bg-green-deep section-isolate">
          <div className="absolute inset-0 zellige opacity-[0.04] pointer-events-none" />
          <div className="container-wide relative z-10">
            <SectionHead eyebrow="Modules" title="Tous les services essentiels dans une seule application" subtitle="Babna Connect réunit plusieurs univers digitaux dans une expérience simple, fluide et sécurisée." light />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {MODULES.map((m, i) => <ModCard key={i} m={m} i={i} />)}
            </div>
          </div>
        </section>

        {/* ══════ MOBILE ══════ */}
        <section id="app" className="section-padding bg-offwhite section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="Application" title="Une interface fluide, moderne et familière" subtitle="Babna Connect doit être simple pour le grand public, puissant pour les commerçants et rassurant pour les partenaires." />
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[["/assets/phone-home.webp","Accueil"],["/assets/phone-wallet.webp","Wallet & Paiement"],["/assets/phone-market.webp","Marketplace & Booking"]].map(([src,label], i) => (
                <Reveal key={i} delay={i * 0.12}>
                  <div className="text-center">
                    <div className="w-40 md:w-48 mx-auto"><PhoneMockup src={src} alt={label} /></div>
                    <p className="mt-3 font-sora font-semibold text-sm text-charcoal">{label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ COMMERÇANTS ══════ */}
        <section id="commerce" className="section-padding bg-bg-cream section-isolate">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <Reveal>
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-green-deep mb-4">Commerçants</span>
                  <h2 className="section-title font-sora font-bold text-charcoal">Digitalisez votre commerce avec Babna Connect</h2>
                  <p className="mt-4 text-base md:text-lg text-stone leading-relaxed">Babna Connect donne aux commerçants marocains les outils nécessaires pour vendre, communiquer, recevoir des réservations, gérer leurs clients et développer leur présence digitale depuis un seul espace professionnel.</p>
                  <div className="grid grid-cols-2 gap-2 mt-6">
                    {["Boutique digitale","Visibilité locale","Commandes centralisées","Paiements via partenaires","Promotions ciblées","Statistiques","Relation client","Fidélisation"].map((t, i) => (
                      <div key={i} className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-green-deep/8 flex items-center justify-center flex-shrink-0"><svg className="w-2.5 h-2.5 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg></span><span className="text-xs md:text-sm text-stone">{t}</span></div>
                    ))}
                  </div>
                  <div className="mt-6"><button onClick={() => scrollTo("partner")} className="btn-primary">Devenir partenaire commerçant<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></button></div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-green-deep/8 to-gold/8 rounded-2xl blur-3xl pointer-events-none" />
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <img src="/assets/dashboard-pro.webp" alt="Dashboard Babna Connect" className="w-full h-auto" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════ SÉCURITÉ ══════ */}
        <section id="securite" className="section-padding bg-offwhite section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="Sécurité" title="La confiance au coeur de l'expérience" subtitle="Babna Connect est conçu avec une approche sécurité-first pour protéger les utilisateurs, les commerçants et les données sensibles." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ["shield","Protection des données","Confidentialité et sécurité des informations personnelles."],
                ["lock","Authentification sécurisée","Connexion fiable et protection des comptes."],
                ["credit-card","Paiements encadrés","Paiements via des partenaires agréés et régulés."],
                ["users","Modération","Contrôle des contenus et support utilisateur."],
                ["zap","Infrastructure scalable","Architecture conçue pour la croissance."],
                ["check-circle","Conformité","Alignée avec les exigences réglementaires applicables au Maroc."],
                ["key","Gestion des accès","Permissions granulaires et traçabilité des actions."],
                ["refresh-cw","Sauvegarde","Protection des données et continuité d'activité."],
              ].map(([icon,title,desc], i) => {
                const Icon = SECURITY_ICONS[icon as keyof typeof SECURITY_ICONS];
                return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="geo-border p-5 md:p-6 card-hover h-full bg-white/50">
                    <div className="w-8 h-8 rounded-lg bg-green-deep/5 flex items-center justify-center mb-3">
                      <svg className="w-4 h-4 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>{Icon}</svg>
                    </div>
                    <h3 className="font-sora font-semibold text-sm text-charcoal mb-1.5">{title}</h3>
                    <p className="text-stone text-xs leading-relaxed">{desc}</p>
                  </div>
                </Reveal>
              )})}
            </div>
          </div>
        </section>

        {/* ══════ ROADMAP ══════ */}
        <section id="roadmap" className="section-padding bg-bg-cream section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="Roadmap" title="Une vision progressive et ambitieuse" />
            <div className="relative max-w-4xl mx-auto">
              <div className="hidden md:block timeline-rail pointer-events-none" />
              <div className="space-y-12 md:space-y-20 relative">
                {[
                  { phase: "Phase 1", title: "MVP", items: ["Messagerie","Profils","Marketplace","Espace commerçants","Réservations"], color: "green", desc: "Le socle de l'expérience" },
                  { phase: "Phase 2", title: "Paiement & Fidélité", items: ["Wallet","QR paiement","Coupons","Points de fidélité","Offres personnalisées"], color: "gold", desc: "Monétisation et engagement" },
                  { phase: "Phase 3", title: "Écosystème", items: ["Mini-apps","API ouvertes","Services avancés","Partenariats","Expansion nationale"], color: "red", desc: "La plateforme de référence" },
                ].map((p, i) => {
                  const dotC = p.color === "green" ? "#004D35" : p.color === "gold" ? "#C9A24A" : "#B11226";
                  const badgeC = p.color === "green" ? "bg-green-deep/10 text-green-deep" : p.color === "gold" ? "bg-gold/10 text-gold" : "bg-red-moroccan/10 text-red-moroccan";
                  return (
                    <Reveal key={i} delay={i * 0.15}>
                      <div className="relative md:grid md:grid-cols-2 gap-8 md:gap-16 items-start">
                        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-bg-cream z-10 pointer-events-none" style={{ backgroundColor: dotC, top: "1.25rem" }} />
                        <div className={i % 2 === 0 ? "md:pr-20" : "md:pl-20 md:col-start-2"}>
                          <span className={`inline-block text-[11px] font-semibold uppercase tracking-[0.15em] px-3 py-1 rounded-full mb-3 ${badgeC}`}>{p.phase}</span>
                          <h3 className="font-sora font-bold text-xl md:text-2xl text-charcoal mb-1">{p.title}</h3>
                          <p className="text-stone-light text-xs mb-3">{p.desc}</p>
                          <ul className="space-y-1.5">
                            {p.items.map((item, j) => (
                              <li key={j} className="flex items-center gap-2 text-sm text-stone">
                                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: dotC }} />{item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ══════ PARTENAIRES ══════ */}
        <section id="partenaires" className="section-padding bg-offwhite section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="Partenaires" title="Un écosystème ouvert aux partenaires marocains" subtitle="Babna Connect collabore avec les acteurs locaux pour construire une plateforme utile et durable." />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {["Commerçants","Hôtels","Restaurants","Services","Paiement","Institutions","Marques","Startups"].map((t, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="geo-border p-5 text-center card-hover bg-white/50 h-full flex flex-col items-center justify-center">
                    <div className="w-10 h-10 rounded-xl bg-green-deep/5 flex items-center justify-center mb-2"><span className="text-gold font-sora font-bold text-sm">{t.charAt(0)}</span></div>
                    <p className="text-xs font-medium text-charcoal">{t}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal><div className="text-center mt-8"><button onClick={() => scrollTo("partner")} className="btn-primary">Proposer un partenariat</button></div></Reveal>
          </div>
        </section>

        {/* ══════ STATS ══════ */}
        <section className="section-padding bg-green-deep section-isolate">
          <div className="absolute inset-0 zellige opacity-[0.04] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { num: 1, label: "App", desc: "pour centraliser les services", suffix: "" },
                { num: 6, label: "Modules", desc: "intégrés dans une seule app", suffix: "+" },
                { num: 100, label: "Local-first", desc: "pensé pour le Maroc", suffix: "%" },
                { num: 0, label: "Sécurité", desc: "approche sécurité-first", suffix: "" },
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="text-center">
                    <div className="font-sora font-bold text-3xl md:text-4xl text-gold-light mb-1">
                      {item.num > 0 ? <><AnimatedCounter target={item.num} /><span className="text-gold">{item.suffix}</span></> : "Sécurité"}
                    </div>
                    <p className="text-white/80 text-xs font-semibold mb-0.5">{item.label}</p>
                    <p className="text-white/40 text-[11px]">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ FAQ ══════ */}
        <section id="faq" className="section-padding bg-offwhite section-isolate">
          <div className="container-wide">
            <SectionHead eyebrow="FAQ" title="Questions fréquentes" />
            <Reveal><FAQ /></Reveal>
          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section id="waitlist" className="section-padding bg-green-deep section-isolate overflow-hidden">
          <div className="absolute inset-0 zellige opacity-[0.04] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <Reveal>
                <div>
                  <h2 className="section-title font-sora font-bold text-white">Rejoignez la nouvelle génération de services digitaux marocains</h2>
                  <p className="mt-4 text-white/60 text-base md:text-lg leading-relaxed">Babna Connect prépare une expérience unique pour connecter les citoyens, les commerces et les services du quotidien dans une seule application.</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button onClick={() => scrollTo("partner")} className="btn-gold">Devenir partenaire<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></button>
                    <a href="mailto:contact@govmind.ma" className="btn-line-light">Contacter GovMind Systems</a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="premium-card-dark p-6 md:p-8">
                  <h3 className="font-sora font-semibold text-lg text-white mb-5">Liste d'attente</h3>
                  <WaitlistForm dark />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════ PARTNER FORM ══════ */}
        <section id="partner" className="section-padding bg-bg-premium-dark section-isolate">
          <div className="container-wide">
            <div className="max-w-2xl mx-auto">
              <Reveal>
                <div className="text-center mb-8">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Partenariat</span>
                  <h2 className="section-title font-sora font-bold text-white mt-3">Proposer un partenariat</h2>
                  <p className="mt-3 text-white/50 text-sm max-w-md mx-auto">Vous souhaitez collaborer avec Babna Connect ? Notre équipe vous contactera.</p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="glass-dark p-6 md:p-8">
                  <PartnerForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════ FOOTER ══════ */}
        <footer className="site-footer">
          <div className="container-wide px-4 sm:px-6 py-12 md:py-16">
            <div className="footer-grid">
              <div>
                <div className="footer-logo mb-4">
                  <img src="/assets/logo-horizontal.png" alt="Babna Connect" />
                </div>
                <p className="footer-tagline">Tout le Maroc, dans une seule app.</p>
                <p className="footer-desc">La super-app marocaine qui réunit communication, achats, réservations et paiements sécurisés via partenaires agréés dans une seule plateforme simple, locale et souveraine.</p>
                <div className="flex items-center gap-3 mt-6">
                  {FOOTER_SOCIALS.map((s, i) => (
                    <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-gold hover:border-gold/30 transition-all" aria-label={`Suivez Babna Connect sur les réseaux`}>
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d={s.d}/></svg>
                    </a>
                  ))}
                </div>
              </div>
              {[
                { t: "Découvrir", l: [{ l:"Vision",s:"vision"},{l:"Modules",s:"modules"},{l:"Application",s:"app"},{l:"Roadmap",s:"roadmap"}] },
                { t: "Services", l: [{ l:"Babna Social",s:""},{l:"Babna Market",s:""},{l:"Babna Booking",s:""},{l:"Babna Pay",s:""},{l:"Babna Business",s:""}] },
                { t: "Partenaires", l: [{ l:"Commerçants",s:""},{l:"Hôtels",s:""},{l:"Restaurants",s:""},{l:"Marques",s:""},{l:"Institutions",s:""}] },
                { t: "Support", l: [{ l:"Contact",s:""},{l:"FAQ",s:"faq"},{l:"Confidentialité",s:"/privacy"},{l:"Conditions",s:"/terms"}] },
              ].map((col, i) => (
                <div key={i}>
                  <h4 className="footer-col-title">{col.t}</h4>
                  <ul className="space-y-2">
                    {col.l.map((link, j) => (
                      <li key={j}>
                        {link.s?.startsWith("/")
                          ? <a href={link.s} className="footer-link">{link.l}</a>
                          : link.s
                          ? <button onClick={() => scrollTo(link.s)} className="footer-link">{link.l}</button>
                          : <span className="text-white/40 text-xs">{link.l}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-white/30 text-xs">&copy; 2026 Babna Connect — Powered by GovMind Systems. Tous droits réservés.</p>
              <span className="text-white/20 text-[10px] uppercase tracking-wider">Confiance &amp; Souveraineté</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

