import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Conditions d'utilisation — Babna Connect" },
      { name: "description", content: "Conditions générales d'utilisation de Babna Connect, super-app marocaine propulsée par GovMind Systems." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-dvh bg-bg-cream text-charcoal">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Retour à l'accueil
        </a>
        <h1 className="text-display-lg font-sora font-bold text-charcoal mb-8">Conditions générales d'utilisation</h1>
        <div className="prose prose-stone max-w-none space-y-6 text-stone text-sm leading-relaxed">
          <p><strong>Dernière mise à jour :</strong> Juin 2026</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">1. Présentation</h2>
          <p>Les présentes conditions générales d'utilisation (CGU) régissent l'accès et l'utilisation de la plateforme Babna Connect, éditée par GovMind Systems. Babna Connect est une super-app marocaine proposant des services de communication, marketplace, réservation, paiement via partenaires agréés, fidélité et espace commerçants.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">2. Acceptation des conditions</h2>
          <p>En utilisant Babna Connect, vous acceptez les présentes CGU. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser la plateforme.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">3. Services</h2>
          <p>Babna Connect propose les modules suivants :</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Babna Social : messagerie, profils, groupes, stories, publications</li>
            <li>Babna Market : marketplace local, boutiques vérifiées</li>
            <li>Babna Booking : réservation hôtels, restaurants, services</li>
            <li>Babna Pay : paiement via partenaires agréés (carte, QR, wallet)</li>
            <li>Babna Business : espace professionnel commerçants</li>
            <li>Babna Loyalty : programme de fidélité, points, cashback</li>
          </ul>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">4. Compte utilisateur</h2>
          <p>L'utilisateur est responsable de la confidentialité de ses identifiants de connexion. Tout acte réalisé depuis son compte est réputé être de son fait. En cas d'utilisation frauduleuse, contactez immédiatement notre support.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">5. Paiements</h2>
          <p>Les services de paiement sont opérés via des partenaires agréés. Babna Connect ne détient pas de licence bancaire et agit en tant qu'intermédiaire technique. Les transactions sont soumises aux conditions des partenaires de paiement.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">6. Propriété intellectuelle</h2>
          <p>L'ensemble des éléments de la plateforme (logo, marque, design, contenu) est la propriété exclusive de GovMind Systems. Toute reproduction ou utilisation non autorisée est interdite.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">7. Limitation de responsabilité</h2>
          <p>Babna Connect s'efforce de fournir un service fiable et sécurisé, mais ne peut garantir une disponibilité ininterrompue. La responsabilité de GovMind Systems est limitée dans les conditions prévues par la loi marocaine.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">8. Contact</h2>
          <p>Pour toute question relative à ces conditions : <a href="mailto:contact@govmind.ma" className="text-gold hover:underline">contact@govmind.ma</a></p>
        </div>
      </div>
    </div>
  );
}

