/**
 * Booking destination — single source of truth.
 *
 * History worth keeping:
 *
 * 2026-12-15 (morning). Every "Book a call" CTA pointed at `/contact`, and
 * `/contact` linked out to Cal.com through a hardcoded fallback of
 * `njock/discovery`. That URL returned HTTP 404, and so did `cal.com/njock`
 * on its own, so the username did not resolve at all (a live Cal.com
 * username returns 200 at the profile level). Visitors who clicked "Open the
 * calendar" hit a "This page could not be found" screen. The fallback was
 * removed so no dead link could ship.
 *
 * 2026-12-15 (afternoon). Ben set the account up. `cal.com/njock/15min` now
 * returns 200 — the event slug is `15min`, not `discovery`, which is why the
 * old URL stayed broken. That verified link is the default below, so the
 * booking flow works on deploy without a Vercel env change.
 *
 * `NEXT_PUBLIC_CAL_LINK` still overrides it, as `<username>/<event-slug>`
 * with no scheme and no leading slash. Before changing the default, load the
 * URL and confirm it returns 200 — a 404 here is invisible until a prospect
 * finds it.
 */

/** Verified returning HTTP 200 on 2026-12-15. */
const DEFAULT_CAL_LINK = 'njock/15min';

const RAW = (process.env.NEXT_PUBLIC_CAL_LINK || DEFAULT_CAL_LINK)
  .trim()
  .replace(/^https?:\/\/(app\.)?cal\.com\//, '')
  .replace(/^\/+|\/+$/g, '');

/** True when a booking link is configured. Set the env var to '' to disable. */
export const hasCalendar = RAW.length > 0;

/** `<username>/<event-slug>`, the form Cal.com's embed expects. */
export const CAL_LINK = RAW;

/** Namespace for the Cal embed. Derived so it always matches CAL_LINK. */
export const CAL_NAMESPACE = RAW.split('/').pop() || 'booking';

/** Absolute Cal.com booking URL, or null when none is configured. */
export const BOOKING_URL = hasCalendar ? `https://cal.com/${RAW}` : null;

/** Where every on-site booking CTA points. Always a real, working page. */
export const CONTACT_PATH = '/contact';

/** Fallback contact route that never depends on a third party. */
export const CONTACT_EMAIL = 'njock@njaccountstax.com';
