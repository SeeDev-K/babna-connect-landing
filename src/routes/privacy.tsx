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
    <div className="min-h-dvh bg-bg-cream text-charcoal">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Retour à l'accueil
        </a>
        <h1 className="text-display-lg font-sora font-bold text-charcoal mb-8">Politique de confidentialité</h1>
        <div className="prose prose-stone max-w-none space-y-6 text-stone text-sm leading-relaxed">
          <p><strong>Dernière mise à jour :</strong> Juin 2026</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">1. Collecte des données</h2>
          <p>Babna Connect, édité par GovMind Systems, collecte les données personnelles que vous nous fournissez volontairement via nos formulaires d'inscription et de partenariat : nom, email, téléphone, ville, profil (utilisateur, commerçant, partenaire, investisseur) et nom d'entreprise.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">2. Utilisation des données</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Vous inscrire à notre liste d'attente et vous informer du lancement</li>
            <li>Étudier les propositions de partenariat</li>
            <li>Améliorer notre service et personnaliser votre expérience</li>
            <li>Respecter nos obligations légales et réglementaires</li>
          </ul>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">3. Partage des données</h2>
          <p>Nous ne vendons pas vos données personnelles à des tiers. Vos informations peuvent être partagées avec nos partenaires de paiement agréés dans le cadre strict des transactions que vous autorisez.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">4. Sécurité</h2>
          <p>Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">5. Vos droits</h2>
          <p>Conformément à la loi 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition au traitement de vos données. Pour exercer ces droits, contactez-nous à : <a href="mailto:privacy@govmind.ma" className="text-gold hover:underline">privacy@govmind.ma</a>.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">6. Cookies</h2>
          <p>Notre site utilise des cookies techniques nécessaires à son fonctionnement. Aucun cookie publicitaire ou de traçage tiers n'est utilisé sans votre consentement préalable.</p>

          <h2 className="font-sora font-semibold text-lg text-charcoal mt-8">7. Contact</h2>
          <p>Pour toute question relative à cette politique, vous pouvez nous écrire à : <a href="mailto:privacy@govmind.ma" className="text-gold hover:underline">privacy@govmind.ma</a> ou à l'adresse postale de GovMind Systems.</p>
        </div>
      </div>
    </div>
  );
}

