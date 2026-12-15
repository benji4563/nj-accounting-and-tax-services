'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { CAL_LINK, CAL_NAMESPACE, CONTACT_PATH, hasCalendar } from '@/lib/booking';

/**
 * Cal.com floating booking button, sitewide.
 *
 * Added 2026-12-15 from the embed snippet Ben supplied.
 *
 * The loader below is Cal's published snippet, kept verbatim on purpose. A
 * first attempt loaded embed.js on its own with next/script and configured
 * it in onLoad, on the assumption that the script defines `window.Cal`
 * itself. It does not — it threw "Cal is not defined. This shouldn't happen"
 * and no button rendered. embed.js expects the queue shim to have created
 * the global already, so the shim is not optional boilerplate.
 *
 * Two things do differ from the pasted snippet:
 *
 * 1. It runs through next/script at `lazyOnload` rather than as a blocking
 *    <script> in <head>, so third-party JS stays off the critical path and
 *    costs the homepage LCP nothing.
 * 2. The link and namespace come from lib/booking.ts, so the floating button
 *    and the /contact calendar card cannot drift apart. Both are serialised
 *    with JSON.stringify rather than pasted into the string raw.
 *
 * The embed needs `https://app.cal.com` in both script-src and frame-src —
 * see the CSP in next.config.mjs. Without frame-src the button renders and
 * the modal opens empty, which looks like it works and is worse than no
 * button at all.
 *
 * It is suppressed on /contact. That page already leads with "Open the
 * calendar", so a second floating booking CTA is noise — and on a 375px
 * screen the fixed button sits on top of the message form's own copy.
 */
export function CalFloatingButton() {
  const pathname = usePathname();

  if (!hasCalendar) return null;
  if (pathname === CONTACT_PATH) return null;

  const ns = JSON.stringify(CAL_NAMESPACE);
  const link = JSON.stringify(CAL_LINK);

  return (
    <Script id="cal-floating-button" strategy="lazyOnload">
      {`(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", ${ns}, {origin:"https://app.cal.com"});
Cal.config = Cal.config || {};
Cal.config.forwardQueryParams = true;
Cal.ns[${ns}]("floatingButton", {"calLink":${link},"config":{"layout":"month_view","useSlotsViewOnSmallScreen":"true"},"buttonText":"Book a free call","buttonColor":"#A83A16","buttonTextColor":"#FDFAF2"});
Cal.ns[${ns}]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});`}
    </Script>
  );
}
