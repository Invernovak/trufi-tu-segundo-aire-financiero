// Eventos del Meta Pixel (el código base está en index.html).
// Importante: nunca enviar datos personales ni montos; solo el nombre del evento.

type MetaEvent = "Lead" | "Contact" | "SubmitApplication";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackMetaEvent(event: MetaEvent) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event);
  }
}

const WHATSAPP_SELECTOR = 'a[href*="wa.me"], a[href*="api.whatsapp.com"]';
const CREDIT_APPLICATION_SELECTOR = 'a[href*="portal.trufi.com.co"]';

let listening = false;

// Un solo listener para toda la página: detecta clics en enlaces de WhatsApp
// (Contact) y en enlaces a la solicitud de crédito (SubmitApplication).
export function initMetaPixelClickTracking() {
  if (listening || typeof document === "undefined") return;
  listening = true;

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest(WHATSAPP_SELECTOR)) {
        trackMetaEvent("Contact");
      } else if (target.closest(CREDIT_APPLICATION_SELECTOR)) {
        trackMetaEvent("SubmitApplication");
      }
    },
    { capture: true },
  );
}
