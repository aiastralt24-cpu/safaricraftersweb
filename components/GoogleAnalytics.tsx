"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { analyticsConsentGranted, consentChangedEvent } from "@/lib/cookie-consent";
import { googleAnalyticsId } from "@/lib/google-analytics";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[][];
  gtag?: (...args: unknown[]) => void;
  safariCraftersGoogleTagInitialized?: boolean;
};

function safeReferrerOrigin() {
  if (!document.referrer) return undefined;
  try {
    return new URL(document.referrer).origin;
  } catch {
    return undefined;
  }
}

function prepareGoogleTag(pathname: string) {
  const target = window as AnalyticsWindow;
  target.dataLayer ??= [];
  target.gtag ??= (...args: unknown[]) => target.dataLayer!.push(args);

  if (target.safariCraftersGoogleTagInitialized) {
    target.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    return;
  }
  target.safariCraftersGoogleTagInitialized = true;

  target.gtag("js", new Date());
  target.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  target.gtag("config", googleAnalyticsId, {
    send_page_view: false,
    page_location: `${window.location.origin}${pathname}`,
    page_referrer: safeReferrerOrigin() ?? "",
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
  script.dataset.safariCraftersGoogleTag = "true";
  document.head.appendChild(script);
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const syncConsent = () => setConsented(analyticsConsentGranted());
    syncConsent();
    window.addEventListener(consentChangedEvent, syncConsent);
    return () => window.removeEventListener(consentChangedEvent, syncConsent);
  }, []);

  useEffect(() => {
    const target = window as unknown as AnalyticsWindow & Record<string, unknown>;
    const excludedPath = !pathname || /^\/(admin|cms|studio|portal)(\/|$)/.test(pathname);
    if (!consented || excludedPath) {
      target[`ga-disable-${googleAnalyticsId}`] = true;
    }
    if (!consented) {
      target.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
      return;
    }

    if (excludedPath) return;

    target[`ga-disable-${googleAnalyticsId}`] = false;
    prepareGoogleTag(pathname);
    target.gtag?.("set", {
      page_title: document.title,
      page_location: `${window.location.origin}${pathname}`,
      page_referrer: safeReferrerOrigin() ?? ""
    });
    target.gtag?.("event", "page_view", {
      page_title: document.title,
      page_location: `${window.location.origin}${pathname}`,
      page_path: pathname
    });
  }, [consented, pathname]);

  return null;
}
