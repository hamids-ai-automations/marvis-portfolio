"use client";

import * as React from "react";
import Script from "next/script";

export const GOOGLE_ADS_TAG_ID = "AW-1004013405";
export const WHATSAPP_CONVERSION_SEND_TO = "AW-1004013405/gZVOCMzB9MEdEN2O4N4D";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Loads the Google Ads global site tag (AW-1004013405) and tracks every
 * WhatsApp CTA click site-wide as the primary lead conversion event.
 */
export function GoogleAdsTracking() {
  React.useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      if (!href.includes("wa.me/")) return;

      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: WHATSAPP_CONVERSION_SEND_TO,
          value: 100.0,
          currency: "PKR",
          transport_type: "beacon",
          page_path: window.location.pathname,
        });
      }
    }

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
    };
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_TAG_ID}`}
        strategy="afterInteractive"
        fetchPriority="low"
      />
      <Script id="google-ads-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_TAG_ID}');
        `}
      </Script>
    </>
  );
}
