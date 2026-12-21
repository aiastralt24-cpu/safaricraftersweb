/** Public GA4 measurement ID supplied for this site. */
export const googleAnalyticsId = "G-NVTN93XCRW";

import { analyticsConsentGranted } from "./cookie-consent.ts";

export type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  safariCraftersGoogleTagInitialized?: boolean;
};

export function analyticsExcluded(path: string) {
  return !path || /^\/(admin|cms|studio|portal|preview)(\/|$)/.test(path);
}

// Google interprets arguments objects as commands. Plain arrays are ignored.
export function installQueue(target: AnalyticsWindow) {
  target.dataLayer ??= [];
  target.gtag ??= function () { target.dataLayer!.push(arguments); };
}

function send(name: string, params: Record<string, string>) {
  const target = window as AnalyticsWindow;
  if (!target.gtag || analyticsExcluded(target.location.pathname) || !analyticsConsentGranted()) return false;
  try {
    target.gtag("event", name, {
      ...params, send_to: googleAnalyticsId,
      page_location: target.location.origin + target.location.pathname
    });
    return true;
  } catch {
    return false;
  }
}

const sent = new Set<string>();
export function trackLead(result: {ok?: boolean; enquiryId?: string}, form: "planner" | "contact" | "corporate" | "expedition" | "store") {
  if (result.ok !== true || !result.enquiryId || sent.has(result.enquiryId)) return;
  const key = "safari-event:lead:" + result.enquiryId;
  try { if (sessionStorage.getItem(key)) return; } catch { /* Storage may be disabled. */ }
  if (!send("generate_lead", {form_type: form})) return;
  sent.add(result.enquiryId);
  try { sessionStorage.setItem(key, "1"); } catch { /* Keep in-memory deduplication. */ }
}

export function trackContactClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.protocol === "tel:") send("phone_click", {});
  else if (link.protocol === "mailto:") send("email_click", {});
  else if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(link.hostname)) send("whatsapp_click", {});
}
