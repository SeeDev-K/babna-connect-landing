const css = `
[data-babna-page="true"] > a + div.grid {
  grid-template-columns: minmax(320px, 0.78fr) minmax(620px, 1.22fr) !important;
  gap: clamp(24px, 4vw, 56px) !important;
  align-items: center !important;
}
[data-babna-page="true"] > a + div.grid > :first-child {
  border: 1px solid rgba(201,162,74,.18) !important;
  border-radius: clamp(22px, 2vw, 32px) !important;
  background: linear-gradient(145deg, rgba(255,255,255,.9), rgba(255,248,234,.72)) !important;
  padding: clamp(24px, 3vw, 44px) !important;
  box-shadow: 0 24px 80px rgba(24,20,10,.08) !important;
}
[data-babna-page="true"] .babna-page-visual {
  position: relative !important;
  top: auto !important;
  align-self: center !important;
  padding: clamp(10px, 1.4vw, 18px) !important;
  border-radius: clamp(22px, 2vw, 32px) !important;
  box-shadow: 0 28px 90px rgba(24,20,10,.13) !important;
}
[data-babna-page="true"] .babna-page-visual img {
  width: 100% !important;
  max-height: none !important;
  aspect-ratio: 16 / 9 !important;
  object-fit: contain !important;
  background: #060806 !important;
}
@media (max-width: 1180px) {
  [data-babna-page="true"] > a + div.grid { grid-template-columns: 1fr !important; }
  [data-babna-page="true"] .babna-page-visual { order: -1; }
}
`;

function installStyle() {
  if (typeof document === "undefined" || document.getElementById("babna-footer-page-polish")) return;
  const style = document.createElement("style");
  style.id = "babna-footer-page-polish";
  style.textContent = css;
  document.head.appendChild(style);
}

function applyPolish() {
  if (typeof document === "undefined") return;
  document.querySelectorAll<HTMLImageElement>('img[src*="/assets/pages/page-"]').forEach((img) => {
    const container = img.closest(".container-wide") as HTMLElement | null;
    const visual = img.closest("aside") as HTMLElement | null;
    if (container) container.dataset.babnaPage = "true";
    if (visual) visual.classList.add("babna-page-visual");
  });
}

export function initFooterPagePolish() {
  installStyle();
  applyPolish();
  setTimeout(applyPolish, 250);
  setTimeout(applyPolish, 900);
}
