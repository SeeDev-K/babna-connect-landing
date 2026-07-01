export function initPageTopLayout() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("babna-page-top-layout")) {
    const style = document.createElement("style");
    style.id = "babna-page-top-layout";
    style.textContent = `
[data-page-top="yes"] > a + div.grid { display: flex !important; flex-direction: column !important; gap: 34px !important; }
[data-page-top="yes"] > a + div.grid > aside { order: -1 !important; position: relative !important; top: auto !important; width: 100% !important; max-width: 1380px !important; margin: 0 auto !important; }
[data-page-top="yes"] > a + div.grid > aside img { width: 100% !important; max-height: none !important; display: block !important; }
[data-page-top="yes"] > a + div.grid > aside > div:last-child { display: none !important; }
[data-page-top="yes"] > a + div.grid > div:first-child { width: min(100%, 1180px) !important; margin: 0 auto !important; }
`;
    document.head.appendChild(style);
  }
  const apply = () => {
    document.querySelectorAll<HTMLImageElement>('img[src*="/assets/pages/page-"]').forEach((img) => {
      const container = img.closest(".container-wide") as HTMLElement | null;
      if (container) container.dataset.pageTop = "yes";
    });
  };
  apply();
  setTimeout(apply, 300);
  setTimeout(apply, 1000);
}
