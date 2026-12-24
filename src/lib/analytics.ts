// Tiny GA4 helper. Safe to call anywhere on the client: it does nothing when the tag is not loaded
// (local development, ad blockers). Never send personal data (name, phone, email, full address) in params.

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Params) => void;
  }
}

export function track(name: string, params: Params = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
