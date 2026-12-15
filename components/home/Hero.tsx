import Image from 'next/image';
import { Button } from '@/components/design-system/Button';
import { Emphasis } from '@/components/signature/UnderlineSwoosh';
import { ResponseTimeBadge } from '@/components/proof/ResponseTimeBadge';
import { CONTACT_PATH } from '@/lib/booking';

/**
 * Homepage hero.
 *
 * Rebuilt 2026-12-15. Two changes, both deliberate:
 *
 * 1. The founder portrait moved out. The homepage now leads with the company
 *    and what it delivers; Njock's photo, bio and credentials stay on /about,
 *    which is where someone goes when they want to know who they are hiring.
 *    In its place: a desk photo of the financial dashboard a client actually
 *    gets (supplied by Ben, 2026-12-15, replacing the illustrated dashboard
 *    that shipped earlier the same day). The illustrated version is kept at
 *    public/visuals/hero-dashboard.svg in case it is wanted back.
 * 2. The headline no longer speaks only to people who are behind. Being
 *    behind is one of several reasons a business calls an accountant, and
 *    leading with it filtered out everyone whose books are merely a chore.
 *    It is still named directly in the subcopy and in the section below.
 *
 * The response-time badge and the 30-day guarantee card are unchanged — they
 * are the two trust signals that do the most work above the fold.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="container-content grid items-center gap-12 py-20 md:grid-cols-[0.95fr_1fr] md:py-24 lg:gap-14">
        <div className="max-w-[560px]">
          <ResponseTimeBadge />

          <h1 className="mt-6 font-display text-display-mobile leading-[1.05] tracking-[-0.02em] text-aubergine md:text-display">
            Bookkeeping, accounting and tax,{' '}
            <Emphasis>handled</Emphasis>.
          </h1>

          <p className="mt-8 max-w-[480px] text-body-lg text-graphite">
            We keep the books of small businesses across the US &mdash; monthly
            bookkeeping, tax filing and quarterly planning, on one flat price.
            Behind by a year? That is a normal starting point here, and we will
            have you current within 30 days.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href={CONTACT_PATH} variant="primary" showArrow>
              Book a free consultation
            </Button>
            <Button href="/services" variant="tertiary">
              Explore our services
            </Button>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[28px] opacity-55"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, #C4B0DC 0%, rgba(196,176,220,0) 68%)',
              filter: 'blur(24px)',
            }}
          />
          <Image
            src="/visuals/hero-office-dashboard.webp"
            alt="A laptop on a desk in a bright office, showing the njaccountstax financial dashboard: total revenue, total expenses and net profit for the month, a performance overview chart tracking revenue against expenses, and an expense breakdown by category"
            width={1672}
            height={941}
            priority
            sizes="(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw"
            className="relative z-10 h-auto w-full rounded-card shadow-elevated"
          />

          {/* Trust chip, carried over from the previous hero. Shown from lg
              up only: below that the image column is narrow enough that a
              240px chip covers the laptop screen, which is the whole point of
              the photo. The same promise is in the paragraph above. */}
          <div className="absolute -bottom-5 -left-4 z-20 hidden max-w-[240px] items-center gap-3 rounded-card bg-ivory px-5 py-4 shadow-elevated lg:flex">
            <div
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-sage"
              style={{ boxShadow: '0 0 0 4px rgba(117,143,115,.2)' }}
              aria-hidden="true"
            />
            <div className="text-body-sm">
              <div className="font-display text-[15px] font-medium text-aubergine">
                Books current in 30 days
              </div>
              <div className="text-graphite/70">Or your next month is free.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
