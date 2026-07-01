import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Confidentialité — Babna Connect" },
      { name: "description", content: "Politique de confidentialité de Babna Connect, super-app marocaine propulsée par GovMind Systems." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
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
            <article className="premium-card p-6 md:p-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-deep/5 border border-green-deep/10 text-green-deep text-xs font-bold uppercase tracking-[0.18em]">Confidentialité & sécurité</span>
              <h1 className="section-title font-sora font-bold text-charcoal mt-6">Vos données sont protégées par une approche sécurité-first.</h1>
              <p className="mt-4 text-stone text-sm"><strong>Dernière mise à jour :</strong> Juillet 2026</p>

              <div className="grid sm:grid-cols-3 gap-3 mt-8">
                {[{value:'CNDP',label:'conformité'}, {value:'RLS',label:'accès contrôlés'}, {value:'24/7',label:'surveillance'}].map((item) => (
                  <div key={item.label} className="premium-card p-4">
                    <p className="font-sora font-bold text-2xl text-green-deep">{item.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-stone-light">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-7 text-stone text-sm leading-relaxed">
                <section><h2 className="font-sora font-bold text-lg text-charcoal mb-2">1. Collecte des données</h2><p>Babna Connect, édité par GovMind Systems, collecte les données personnelles fournies volontairement via les formulaires d'inscription et de partenariat : nom, email, téléphone, ville, profil, entreprise et message.</p></section>
                <section><h2 className="font-sora font-bold text-lg text-charcoal mb-2">2. Utilisation</h2><p>Les données servent à gérer la liste d'attente, étudier les propositions de partenariat, améliorer l'expérience et respecter les obligations légales applicables.</p></section>
                <section><h2 className="font-sora font-bold text-lg text-charcoal mb-2">3. Sécurité</h2><p>Chiffrement, contrôle d'accès, journalisation, sauvegardes et supervision sont prévus pour limiter les accès non autorisés.</p></section>
                <section><h2 className="font-sora font-bold text-lg text-charcoal mb-2">4. Vos droits</h2><p>Conformément à la loi marocaine 09-08, vous pouvez exercer vos droits d'accès, rectification et opposition en écrivant à <a href="mailto:privacy@govmind.ma" className="text-gold hover:underline">privacy@govmind.ma</a>.</p></section>
              </div>
            </article>

            <aside className="premium-card p-4 md:p-5 lg:sticky lg:top-28 overflow-hidden">
              <div className="relative rounded-[1.1rem] overflow-hidden bg-bg-premium-dark border border-gold/20">
                <img src="/assets/pages/page-privacy.webp" alt="Confidentialité et sécurité Babna Connect" className="w-full max-h-[580px] object-contain" />
              </div>
              <div className="p-3 md:p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold mb-3">Données & confiance</p>
                <h2 className="font-sora font-bold text-xl text-charcoal">Babna Connect</h2>
                <p className="mt-3 text-sm text-stone leading-relaxed">Une page dédiée à la protection des données, à la conformité CNDP et aux contrôles d'accès.</p>
                <a href="/contact" className="btn-line-green mt-6 w-full">Contact support</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
