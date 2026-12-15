import type { Metadata } from 'next';
import { Section, SectionHeader } from '@/components/design-system/Section';
import { ContactForm } from './ContactForm';
import { BOOKING_URL, hasCalendar, CONTACT_EMAIL } from '@/lib/booking';
import { Calendar, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us — Free 15-Min Discovery Call',
  description:
    'Two easy ways to reach us: book a 15-minute discovery call with Njock (no pitch), or send a message and we’ll reply within 4 business hours. Small-business bookkeeping and tax.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact us — book a 15-min discovery call',
    description:
      'Book a time or send a message. Reply within 4 business hours, guaranteed.',
    url: 'https://njaccountstax.com/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <Section background="cream">
        <SectionHeader
          eyebrow={hasCalendar ? 'Two easy ways' : 'One short message'}
          title={<>You&rsquo;re ready to talk. Here&rsquo;s how.</>}
        />

        <div
          className={
            hasCalendar
              ? 'mx-auto grid max-w-content gap-8 md:grid-cols-2'
              : 'mx-auto grid max-w-[560px] gap-8'
          }
        >
          {/* Rendered only when NEXT_PUBLIC_CAL_LINK is set — see lib/booking.ts.
              Without it this card would link to a Cal.com 404. */}
          {hasCalendar && BOOKING_URL && (
            <div className="rounded-card bg-ivory p-8 shadow-card">
              <div className="flex items-center gap-3 text-aubergine">
                <Calendar size={22} strokeWidth={1.5} />
                <h3 className="font-display text-h3 !text-aubergine">
                  Book a 15-min call
                </h3>
              </div>
              <p className="mt-3 text-body text-graphite">
                Pick a time. No pitch. We look at where you are and tell you if
                we can help.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block rounded bg-aubergine px-6 py-4 text-center text-body font-medium text-ivory transition-all duration-200 hover:-translate-y-0.5 hover:bg-aubergine/90"
              >
                Open the calendar
              </a>
            </div>
          )}

          <div className="rounded-card bg-ivory p-8 shadow-card">
            <div className="flex items-center gap-3 text-aubergine">
              <Mail size={22} strokeWidth={1.5} />
              <h3 className="font-display text-h3 !text-aubergine">
                {hasCalendar ? 'Write us instead' : 'Send us a message'}
              </h3>
            </div>
            <p className="mt-3 text-body text-graphite">
              Tell us roughly what shape your books are in. A real accountant
              replies within 4 business hours &mdash; guaranteed, in writing.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-body-sm text-graphite/75">
          You&rsquo;ll hear from a real person within 4 business hours.
          That&rsquo;s the promise. Prefer plain email?{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="border-b-[1.5px] border-aubergine pb-0.5 font-medium text-aubergine hover:border-persimmon hover:text-persimmon"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>
    </>
  );
}
