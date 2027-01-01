export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-5KLXQD24";
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "generate_lead"
  | "email_click"
  | "whatsapp_click"
  | "cta_click";

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) cleanParams[key] = value;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...cleanParams,
  });

  // Only invoke gtag directly when a standalone GA4 Measurement ID is configured.
  // If GA4 is fired through GTM instead, leave NEXT_PUBLIC_GA_MEASUREMENT_ID unset
  // to avoid sending duplicate events.
  if (GA_MEASUREMENT_ID && typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }
}
