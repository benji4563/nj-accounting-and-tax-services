/**
 * Booking destination — single source of truth.
 *
 * Background (2026-12-15): every "Book a call" CTA on the site points at
 * `/contact`, and `/contact` was the only page that linked out to Cal.com.
 * It did so via a hardcoded fallback of `njock/discovery`, which resolves to
 * an HTTP 404 — `https://cal.com/njock` 404s at the profile level, so the
 * Cal.com username itself does not exist (a live username returns 200 even
 * with no event type). Visitors who clicked "Open the calendar" hit a
 * "This page could not be found" screen.
 *
 * The fallback has been removed deliberately. With no `NEXT_PUBLIC_CAL_LINK`
 * set, `hasCalendar` is false and the calendar card is not rendered at all,
 * so the site never ships a dead booking link again. The moment a working
 * Cal.com link exists, set the env var and the card returns with no code
 * change:
 *
 *   NEXT_PUBLIC_CAL_LINK=<username>/<event-slug>     e.g. njaccountstax/discovery
 *
 * Do not reintroduce a default value here.
 */

const RAW = (process.env.NEXT_PUBLIC_CAL_LINK || '').trim().replace(/^\/+|\/+$/g, '');

/** True when a booking link has actually been configured. */
export const hasCalendar = RAW.length > 0;

/** Absolute Cal.com booking URL, or null when none is configured. */
export const BOOKING_URL = hasCalendar ? `https://cal.com/${RAW}` : null;

/** Where every on-site booking CTA points. Always a real, working page. */
export const CONTACT_PATH = '/contact';

/** Fallback contact route that never depends on a third party. */
export const CONTACT_EMAIL = 'njock@njaccountstax.com';
