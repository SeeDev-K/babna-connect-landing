import "../layout-fix.css";
import { initHomePolish } from "../home-polish";

type Env = Record<string, string | undefined>;

type LeadKind = "waitlist" | "partner";

const env = ((import.meta as unknown as { env?: Env }).env ?? {}) as Env;

const SUPABASE_URL = env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY;
const APP_SOURCE = env.VITE_APP_SOURCE ?? "babna-connect-landing";

const submittedForms = new WeakSet<HTMLFormElement>();

function value(data: FormData, key: string) {
  const raw = data.get(key);
  return typeof raw === "string" ? raw.trim() : "";
}

function isEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function detectForm(data: FormData): LeadKind | null {
  if (data.has("entreprise") || data.has("secteur") || data.has("contact")) return "partner";
  if (data.has("profil") || data.has("ville") || data.has("nom")) return "waitlist";
  return null;
}

function disableIntrusiveAutofill(root: ParentNode = document) {
  const forms = Array.from(root.querySelectorAll?.("form") ?? []) as HTMLFormElement[];
  forms.forEach((form) => {
    const data = new FormData(form);
    if (!detectForm(data)) return;
    form.setAttribute("autocomplete", "off");
    form.setAttribute("data-form-type", "other");

    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((field) => {
      field.setAttribute("autocomplete", "off");
      field.setAttribute("aria-autocomplete", "none");
      field.setAttribute("data-lpignore", "true");
      field.setAttribute("data-1p-ignore", "true");
      field.setAttribute("spellcheck", "false");
    });
  });
}

function getAttribution() {
  const params = new URLSearchParams(window.location.search);
  return {
    source: APP_SOURCE,
    page: window.location.pathname,
    origin: window.location.origin,
    referrer: document.referrer || null,
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_content: params.get("utm_content"),
    utm_term: params.get("utm_term"),
    user_agent: navigator.userAgent,
    language: navigator.language,
  };
}

async function postToSupabase(table: string, payload: Record<string, unknown>) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.info("Babna Connect lead capture is disabled: missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.");
    return;
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text().catch(() => "");
    throw new Error(`Supabase insert failed for ${table}: ${response.status} ${message}`);
  }
}

function buildPayload(kind: LeadKind, data: FormData) {
  const attribution = getAttribution();

  if (kind === "partner") {
    return {
      table: "partner_requests",
      payload: {
        company_name: value(data, "entreprise"),
        sector: value(data, "secteur"),
        contact_name: value(data, "contact"),
        email: value(data, "email").toLowerCase(),
        phone: value(data, "tel"),
        message: value(data, "message"),
        source: attribution.source,
        page: attribution.page,
        user_agent: attribution.user_agent,
        metadata: attribution,
      },
    };
  }

  return {
    table: "waitlist_leads",
    payload: {
      full_name: value(data, "nom"),
      email: value(data, "email").toLowerCase(),
      phone: value(data, "tel"),
      city: value(data, "ville"),
      profile: value(data, "profil"),
      source: attribution.source,
      page: attribution.page,
      user_agent: attribution.user_agent,
      metadata: attribution,
    },
  };
}

export function initLeadCapture() {
  if (typeof window === "undefined") return;
  initHomePolish();
  setTimeout(initHomePolish, 800);
  disableIntrusiveAutofill();
  setTimeout(disableIntrusiveAutofill, 250);
  setTimeout(disableIntrusiveAutofill, 1000);

  const observer = new MutationObserver(() => disableIntrusiveAutofill());
  observer.observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener(
    "focusin",
    (event) => {
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) {
        const form = target.form;
        if (!form) return;
        const data = new FormData(form);
        if (!detectForm(data)) return;
        target.setAttribute("autocomplete", "off");
        target.setAttribute("aria-autocomplete", "none");
      }
    },
    { capture: true },
  );

  document.addEventListener(
    "submit",
    (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (submittedForms.has(form)) return;

      const data = new FormData(form);
      const kind = detectForm(data);
      if (!kind) return;

      const email = value(data, "email").toLowerCase();
      if (!isEmail(email)) return;

      submittedForms.add(form);
      const { table, payload } = buildPayload(kind, data);

      void postToSupabase(table, payload).catch((error) => {
        submittedForms.delete(form);
        console.error("Babna Connect lead capture error", error);
      });
    },
    { capture: true },
  );
}

initLeadCapture();
