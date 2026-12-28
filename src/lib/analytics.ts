declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sendAnalyticsEvent(
  eventName: string,
  params: Record<string, string | undefined>
) {
  if (typeof window === "undefined") return;

  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  );

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...cleanParams,
  });
}

export function trackFormSubmission(formName: string, service?: string) {
  sendAnalyticsEvent("generate_lead", {
    event_category: "Lead Form",
    form_name: formName,
    service_interest: service,
  });
}

export function trackPhoneClick(placement: string) {
  sendAnalyticsEvent("phone_click", {
    event_category: "Contact",
    placement,
    link_url: "tel:+919510680086",
  });
}

export function trackWhatsAppClick(placement: string) {
  sendAnalyticsEvent("whatsapp_click", {
    event_category: "Contact",
    placement,
    link_url: "https://wa.me/919510680086",
  });
}
