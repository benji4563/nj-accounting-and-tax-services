import Image from 'next/image';
import { Section, SectionHeader } from '@/components/design-system/Section';
import { Button } from '@/components/design-system/Button';
import { CONTACT_PATH } from '@/lib/booking';

/**
 * "Financial reporting and client outcomes" — step 7 of the homepage
 * hierarchy. Added 2026-12-15.
 *
 * Every other section describes the service. This one shows the deliverable,
 * which is the thing a prospect is actually buying and the thing no amount of
 * copy explains as fast as a picture of it.
 *
 * Both visuals carry invented figures and both say so, on the image and in
 * the caption. Nothing here is presented as a real client's numbers.
 */

const POINTS = [
  'Income, expenses and profit for the month, in plain language',
  'Every transaction categorised, with anything still missing flagged',
  'Reconciliation status, so you know the numbers are checked, not guessed',
  'The trend over time, not just a snapshot of one month',
];

export function WhatYouGet() {
  return (
    <Section background="blush">
      <SectionHeader
        eyebrow="What lands in your inbox"
        title={<>You get numbers you can act on. On the 5th. Every month.</>}
      />

      <div className="mx-auto grid max-w-content items-start gap-10 md:grid-cols-2">
        <figure>
          <Image
            src="/visuals/sample-monthly-report.svg"
            alt="A sample monthly bookkeeping report for June 2026: total income of 48,200 dollars from invoices and retainers, total expenses of 31,450 dollars across payroll, software and premises, a net profit of 16,750 dollars, bank reconciled through 30 June and two transactions still awaiting a receipt."
            width={520}
            height={420}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-body-sm text-graphite/70">
            <strong className="font-medium text-aubergine">
              The monthly report.
            </strong>{' '}
            What came in, what went out, what is left, and what is still
            outstanding. Illustrative figures, not a client document.
          </figcaption>
        </figure>

        <figure>
          <Image
            src="/visuals/performance-dashboard.svg"
            alt="A sample financial performance dashboard: revenue 48,200 dollars up 12 percent, expenses 31,450 dollars down 4 percent, net profit 16,750 dollars up 9 percent, a rising twelve-month profit trend, a cash-in versus cash-out bar chart, and indicators for gross margin, cash runway and days to get paid."
            width={520}
            height={420}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-body-sm text-graphite/70">
            <strong className="font-medium text-aubergine">
              The performance view.
            </strong>{' '}
            Margin, cash runway and how long customers take to pay you.
            Illustrative figures, not a client document.
          </figcaption>
        </figure>
      </div>

      <div className="mx-auto mt-12 max-w-content rounded-card bg-ivory p-8 shadow-card md:p-10">
        <h3 className="font-display text-h3 text-aubergine">
          Every report answers the same four questions
        </h3>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-body text-graphite">
              <span
                aria-hidden="true"
                className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-persimmon"
              />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-body text-graphite/85">
          If a number looks wrong, you reply to the email and a real accountant
          answers within four business hours. That is the whole escalation
          process.
        </p>
        <div className="mt-7">
          <Button href={CONTACT_PATH} variant="primary" showArrow>
            Book a free consultation
          </Button>
        </div>
      </div>
    </Section>
  );
}
