export function initHomePolish() {
  if (typeof document === "undefined") return;
  if (window.location.pathname !== "/") return;
  if (document.getElementById("babna-home-extra")) return;
  const hero = document.querySelector(".hero-section") || document.querySelector("main > section");
  const sec = document.createElement("section");
  sec.id = "babna-home-extra";
  sec.className = "section-padding bg-bg-premium-dark text-white";
  const wrap = document.createElement("div");
  wrap.className = "container-wide max-w-[1180px] text-center";
  const title = document.createElement("h2");
  title.className = "font-sora font-bold text-4xl md:text-6xl";
  title.textContent = "Babna Connect explique l'application et convertit les premiers utilisateurs.";
  const text = document.createElement("p");
  text.className = "mt-5 text-white/60 text-lg leading-relaxed max-w-3xl mx-auto";
  text.textContent = "La page d'accueil doit rester simple : montrer l'application, expliquer les modules clés, rassurer les partenaires et guider vers la liste d'attente connectée à Supabase.";
  wrap.append(title, text);
  sec.append(wrap);
  hero?.insertAdjacentElement("afterend", sec);
}
