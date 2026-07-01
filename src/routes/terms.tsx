import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-dvh bg-bg-cream text-charcoal overflow-hidden">
      <section className="relative section-padding section-isolate">
        <div className="absolute inset-0 zellige opacity-70 pointer-events-none" />
        <div className="container-wide relative z-10">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-green-deep hover:text-gold transition-colors mb-10">← Retour à l'accueil</a>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_460px] gap-10 lg:gap-16 items-start">
            <article className="premium-card p-6 md:p-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-deep/5 border border-green-deep/10 text-green-deep text-xs font-bold uppercase tracking-[0.18em]">Conditions</span>
              <h1 className="section-title font-sora font-bold text-charcoal mt-6">Un cadre clair pour utiliser Babna Connect.</h1>
              <p className="mt-4 text-stone leading-relaxed">Règles, responsabilités, transparence et validation dans une page dédiée, cohérente avec l'univers premium de Babna Connect.</p>
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="premium-card p-5"><h2 className="font-sora font-bold text-lg">Accès</h2><p className="mt-2 text-sm text-stone">Un cadre lisible pour entrer sur la plateforme.</p></div>
                <div className="premium-card p-5"><h2 className="font-sora font-bold text-lg">Règles</h2><p className="mt-2 text-sm text-stone">Des engagements compréhensibles.</p></div>
                <div className="premium-card p-5"><h2 className="font-sora font-bold text-lg">Confiance</h2><p className="mt-2 text-sm text-stone">Une expérience transparente et professionnelle.</p></div>
              </div>
            </article>
            <aside className="premium-card p-4 md:p-5 lg:sticky lg:top-28 overflow-hidden">
              <div className="relative rounded-[1.1rem] overflow-hidden bg-bg-premium-dark border border-gold/20">
                <img src="/assets/pages/page-terms.webp" alt="Conditions Babna Connect" className="w-full max-h-[580px] object-contain" />
              </div>
              <div className="p-3 md:p-4"><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold mb-3">Cadre · Transparence · Validation</p><h2 className="font-sora font-bold text-xl text-charcoal">Babna Connect</h2><p className="mt-3 text-sm text-stone leading-relaxed">Une page légale claire, cohérente et rassurante.</p></div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
