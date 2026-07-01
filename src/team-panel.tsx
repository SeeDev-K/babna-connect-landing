import { useEffect, useMemo, useState, type FormEvent } from "react";

type Lead = {
  id?: string;
  created_at?: string;
  full_name?: string;
  company_name?: string;
  contact_name?: string;
  email?: string;
  phone?: string;
  city?: string;
  profile?: string;
  sector?: string;
  message?: string;
  source?: string;
};

type Session = {
  access_token: string;
  refresh_token?: string;
  user?: { email?: string };
};

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const SUPABASE_URL = env.VITE_SUPABASE_URL ?? "";
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY ?? "";
const STORAGE_KEY = "babna-panel-session";
const roles = ["Super Admin", "Direction", "Support", "Partenariats", "Commercial", "Marketing", "Juridique"];
const channels = ["Waitlist", "Partenaires", "Support", "Commercial", "Administrations", "Juridique"];
const demoWaitlist: Lead[] = [
  { full_name: "Prospect commerçant", email: "commerce@example.com", city: "Casablanca", profile: "Commerçant", created_at: new Date().toISOString(), source: "demo" },
  { full_name: "Utilisateur pilote", email: "pilot@example.com", city: "Rabat", profile: "Utilisateur", created_at: new Date(Date.now() - 86400000).toISOString(), source: "demo" },
];
const demoPartners: Lead[] = [
  { company_name: "Riad Premium", contact_name: "Partenaire hôtel", email: "hotel@example.com", sector: "Hôtels", created_at: new Date().toISOString(), source: "demo" },
];

function getStoredSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as Session : null;
  } catch {
    return null;
  }
}

function saveSession(session: Session | null) {
  if (!session) {
    window.localStorage.removeItem(STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

function formatDate(value?: string) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("fr-MA", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function itemName(item: Lead) {
  return item.full_name || item.contact_name || item.company_name || "Contact Babna";
}

async function signIn(email: string, password: string): Promise<Session> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("Supabase n'est pas configuré dans Vercel.");
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error("Accès refusé. Vérifie l'email, le mot de passe ou l'autorisation du compte.");
  return response.json() as Promise<Session>;
}

async function readTable(table: string, token: string): Promise<Lead[]> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return [];
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.desc&limit=50`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`Lecture impossible: ${table}`);
  return response.json() as Promise<Lead[]>;
}

function StatCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <article className="rounded-3xl border border-gold/15 bg-white/[0.06] p-5 shadow-2xl shadow-black/10">
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">{label}</p>
    <b className="mt-3 block font-sora text-4xl text-gold">{value}</b>
    <span className="mt-2 block text-sm text-white/45">{detail}</span>
  </article>;
}

function LeadCard({ item, type }: { item: Lead; type: string }) {
  return <article className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 transition-all hover:-translate-y-1 hover:border-gold/40">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{type}</p>
        <h3 className="mt-2 font-sora text-xl font-bold text-white">{itemName(item)}</h3>
      </div>
      <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold">{item.profile || item.sector || "Nouveau"}</span>
    </div>
    <div className="mt-4 grid gap-2 text-sm text-white/50">
      <span>{item.email || "Email non renseigné"}</span>
      <span>{item.phone || item.city || "Téléphone / ville non renseigné"}</span>
      {item.message ? <span className="line-clamp-2">{item.message}</span> : null}
    </div>
    <p className="mt-4 text-xs text-white/30">{formatDate(item.created_at)}</p>
  </article>;
}

export function TeamPanel() {
  const [session, setSession] = useState<Session | null>(() => getStoredSession());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [waitlist, setWaitlist] = useState<Lead[]>([]);
  const [partners, setPartners] = useState<Lead[]>([]);
  const [dataError, setDataError] = useState("");

  const demoMode = !SUPABASE_URL || !SUPABASE_ANON_KEY;

  useEffect(() => {
    if (!session && !demoMode) return;
    let alive = true;
    async function load() {
      setDataError("");
      if (demoMode) {
        setWaitlist(demoWaitlist);
        setPartners(demoPartners);
        return;
      }
      try {
        const token = session?.access_token ?? "";
        const [waitlistRows, partnerRows] = await Promise.all([
          readTable("waitlist_leads", token),
          readTable("partner_requests", token),
        ]);
        if (!alive) return;
        setWaitlist(waitlistRows);
        setPartners(partnerRows);
      } catch (err) {
        if (!alive) return;
        setDataError(err instanceof Error ? err.message : "Impossible de charger les données.");
      }
    }
    void load();
    return () => { alive = false; };
  }, [session, demoMode]);

  const allLeads = useMemo(() => [...waitlist, ...partners], [waitlist, partners]);
  const cityCount = useMemo(() => new Set(waitlist.map((lead) => lead.city).filter(Boolean)).size, [waitlist]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const nextSession = await signIn(email.trim(), password);
      setSession(nextSession);
      saveSession(nextSession);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible.");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setSession(null);
    saveSession(null);
  }

  if (!session && !demoMode) {
    return <main className="min-h-dvh bg-[#080604] text-white">
      <section className="grid min-h-dvh lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative flex flex-col justify-between overflow-hidden p-8 md:p-12">
          <div className="absolute inset-0 zellige opacity-[0.05]" />
          <div className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative z-10">
            <a href="/" className="inline-flex"><img src="/assets/logo-footer-dark.png" alt="Babna Connect" className="h-16 w-auto" /></a>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-gold">Accès équipe sécurisé</p>
            <h1 className="mt-5 max-w-2xl font-sora text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl">Panel Babna Connect</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/55">Espace interne pour suivre la waiting list, les partenaires, les demandes commerciales et la préparation du lancement.</p>
          </div>
          <div className="relative z-10 mt-12 grid gap-3 sm:grid-cols-3">
            {roles.slice(0, 3).map((role) => <span key={role} className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white/55">{role}</span>)}
          </div>
        </div>
        <div className="flex items-center justify-center bg-bg-cream p-6 text-charcoal md:p-10">
          <form onSubmit={handleLogin} className="w-full max-w-md rounded-[2rem] border border-gold/20 bg-white p-7 shadow-2xl md:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Connexion</p>
            <h2 className="mt-3 font-sora text-3xl font-bold">Accéder au dashboard</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">Connecte-toi avec un compte Supabase Auth autorisé dans l'équipe Babna Connect.</p>
            {error ? <p className="mt-4 rounded-2xl border border-red-moroccan/20 bg-red-moroccan/10 p-3 text-sm text-red-moroccan">{error}</p> : null}
            <div className="mt-6 grid gap-3">
              <input value={email} onChange={(event) => setEmail(event.target.value)} required type="email" placeholder="Email équipe" className="rounded-xl border border-gold/20 bg-bg-cream px-4 py-3 outline-none focus:border-gold" />
              <input value={password} onChange={(event) => setPassword(event.target.value)} required type="password" placeholder="Mot de passe" className="rounded-xl border border-gold/20 bg-bg-cream px-4 py-3 outline-none focus:border-gold" />
              <button disabled={loading} className="btn-gold justify-center disabled:opacity-60">{loading ? "Connexion..." : "Entrer dans le panel"}</button>
            </div>
          </form>
        </div>
      </section>
    </main>;
  }

  return <main className="min-h-dvh bg-[#080604] text-white">
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080604]/85 backdrop-blur-xl">
      <div className="container-wide flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-center gap-3"><img src="/assets/logo-footer-dark.png" alt="Babna Connect" className="h-12 w-auto" /><span className="hidden text-sm text-white/45 md:inline">Team Panel</span></a>
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-xs text-gold md:inline">{demoMode ? "Mode preview" : session?.user?.email || "Connecté"}</span>
          {!demoMode ? <button onClick={logout} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/55 hover:border-gold/40 hover:text-gold">Déconnexion</button> : null}
        </div>
      </div>
    </header>

    <section className="relative overflow-hidden px-4 py-8 sm:px-6 md:py-12">
      <div className="absolute inset-0 zellige opacity-[0.04]" />
      <div className="container-wide relative z-10 max-w-[1440px]">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 lg:sticky lg:top-28 lg:h-[calc(100dvh-8rem)]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Babna OS</p>
            <nav className="mt-6 grid gap-2 text-sm text-white/55">
              {channels.map((channel) => <a key={channel} href={`#${channel.toLowerCase()}`} className="rounded-2xl px-4 py-3 hover:bg-white/[0.06] hover:text-gold">{channel}</a>)}
            </nav>
            <div className="mt-8 rounded-3xl border border-gold/15 bg-gold/10 p-4">
              <p className="font-sora text-lg font-bold text-white">Rôles équipe</p>
              <div className="mt-3 flex flex-wrap gap-2">{roles.map((role) => <span key={role} className="rounded-full bg-black/20 px-3 py-1 text-xs text-gold">{role}</span>)}</div>
            </div>
          </aside>

          <div className="grid gap-6">
            <section className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Dashboard lancement</p>
              <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h1 className="font-sora text-4xl font-bold tracking-[-0.05em] md:text-6xl">Pilotage Babna Connect</h1>
                  <p className="mt-4 max-w-3xl text-white/55">Suivi interne des leads, partenaires, demandes et priorités avant lancement public.</p>
                </div>
                <a href="/" className="btn-line-gold">Voir le site</a>
              </div>
              {dataError ? <p className="mt-5 rounded-2xl border border-red-moroccan/20 bg-red-moroccan/10 p-4 text-sm text-red-soft">{dataError}</p> : null}
            </section>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Total leads" value={String(allLeads.length)} detail="Waitlist + partenaires" />
              <StatCard label="Waitlist" value={String(waitlist.length)} detail="Préinscriptions reçues" />
              <StatCard label="Partenaires" value={String(partners.length)} detail="Demandes business" />
              <StatCard label="Villes" value={String(cityCount)} detail="Signal d'intérêt local" />
            </section>

            <section id="waitlist" className="grid gap-4 xl:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6">
                <h2 className="font-sora text-2xl font-bold">Dernières inscriptions</h2>
                <div className="mt-5 grid gap-3">{waitlist.slice(0, 6).map((lead, index) => <LeadCard key={lead.id || `${lead.email}-${index}`} item={lead} type="Waitlist" />)}</div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6">
                <h2 className="font-sora text-2xl font-bold">Demandes partenaires</h2>
                <div className="mt-5 grid gap-3">{partners.slice(0, 6).map((lead, index) => <LeadCard key={lead.id || `${lead.email}-${index}`} item={lead} type="Partenaire" />)}</div>
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-3">
              {["Qualifier les leads prioritaires", "Préparer les comptes équipe", "Brancher les prochaines tables CRM"].map((task, index) => <article key={task} className="rounded-3xl border border-gold/15 bg-gold/10 p-5">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Action {index + 1}</span>
                <h3 className="mt-3 font-sora text-xl font-bold">{task}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">Étape prévue pour transformer le panel en véritable back-office opérationnel.</p>
              </article>)}
            </section>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
