import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/design-system/Section';
import { Button } from '@/components/design-system/Button';
import { StructuredData } from '@/components/seo/StructuredData';
import { TableOfContents } from '@/components/blog/TableOfContents';
import { AuthorBio } from '@/components/blog/AuthorBio';
import { RelatedPosts } from '@/components/blog/RelatedPosts';
import { BackToTop } from '@/components/blog/BackToTop';
import {
  blogPostingJsonLd,
  faqPageJsonLd,
  breadcrumbJsonLd,
} from '@/lib/structured-data';

const SLUG = 'why-do-i-owe-taxes';
const TITLE = 'Why Do I Owe Taxes? The Real Reasons and How to Fix Them';
const DESCRIPTION =
  'Why do I owe taxes this year? Low withholding, 1099 income, self-employment tax and missed estimates. See how to check yours and stop owing next year.';
const PUBLISHED = '2026-12-05';
const MODIFIED = '2026-12-05';
const HERO = `/blog/${SLUG}/hero-taxes-card-on-1040-forms.webp`;
const HERO_ALT =
  'A white card printed with the word TAXES lying on blank Form 1040 pages, with a grey pencil and an orange calculator on a marble desk';

const TOC = [
  { id: 'the-basic-math', label: 'How you end up owing: the basic math' },
  { id: 'if-you-have-a-job', label: 'Why you owe when you have a regular job' },
  { id: 'if-you-work-for-yourself', label: 'Why you owe when you work for yourself' },
  { id: 'penalty-rules', label: 'Is there a penalty? The $1,000 and 90% rules' },
  { id: 'if-you-owe-now', label: 'What to do if you owe right now' },
  { id: 'stop-owing-next-year', label: 'How to stop owing next year' },
  { id: 'cost-of-surprises', label: 'What another surprise April costs' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://njaccountstax.com/blog/${SLUG}`,
    type: 'article',
    publishedTime: PUBLISHED,
    authors: ['Njock'],
    images: [
      {
        url: `https://njaccountstax.com${HERO}`,
        width: 1600,
        height: 1066,
        alt: HERO_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ = [
  {
    q: 'Why do I owe taxes this year?',
    a: "You owe when the tax on your return is more than what was paid during the year through withholding and estimated payments. The most common causes are too little withholding on your W-4, a second job or a spouse's income, freelance or 1099 income with no tax taken out, and self-employment tax on business profit.",
  },
  {
    q: 'How do you end up owing on taxes?',
    a: "Federal income tax is pay-as-you-go: it is supposed to be paid during the year, either withheld from wages or sent in as quarterly estimated payments. If the total paid in falls short of the tax on your return, the difference is a balance due. A refund is the opposite: you paid in more than you owed.",
  },
  {
    q: 'Why am I suddenly owing taxes this year when I got a refund last year?',
    a: "Something changed in your income or your paperwork. Common triggers are starting freelance or side work, a raise or bonus that was under-withheld, a new job with a different W-4, losing a dependent or credit, or taxable income such as unemployment, investment gains or rental income that had no tax withheld.",
  },
  {
    q: 'Do self-employed people always owe taxes?',
    a: "Self-employed people often owe at filing time because nobody withholds tax from their income. They also owe self-employment tax of 12.4% for Social Security and 2.9% for Medicare, generally on 92.35% of net earnings, once those earnings reach $400. Quarterly estimated payments during the year prevent a large balance in April.",
  },
  {
    q: 'Is there a penalty for owing taxes when I file?',
    a: "There can be. The IRS generally charges an estimated tax penalty if you owe $1,000 or more after withholding and credits and you did not pay at least 90% of this year's tax or 100% of last year's tax, whichever is smaller. If you pay the balance by the filing deadline, there is no separate late-payment penalty.",
  },
  {
    q: 'What should I do if I owe taxes and cannot pay?',
    a: "File your return on time anyway, because the late-filing penalty is much larger than the late-payment penalty. Pay what you can, then set up an IRS payment plan for the rest. The late-payment penalty is 0.5% of the unpaid tax per month, up to 25%, plus interest.",
  },
  {
    q: 'Why do I owe state taxes but not federal?',
    a: "State income tax is withheld and calculated separately from federal tax, with its own rates, credits and withholding form. You can be fully covered for federal tax and short for state, especially if you moved, worked in another state, or your state withholding was set too low. Check your state tax agency's withholding guidance.",
  },
];

const CANONICAL_URL = `https://njaccountstax.com/blog/${SLUG}`;
const IMAGE_URL = `https://njaccountstax.com${HERO}`;

const linkClass =
  'border-b-[1.5px] border-aubergine pb-0.5 font-medium text-aubergine hover:border-persimmon hover:text-persimmon';

// Inline citation to an authoritative external source. Opens in a new tab and
// drops the referrer/opener for safety — the checklist wants rel="noopener".
function SourceLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export default function Post() {
  return (
    <>
      <StructuredData
        data={blogPostingJsonLd({
          slug: SLUG,
          title: TITLE,
          description: DESCRIPTION,
          image: IMAGE_URL,
          datePublished: PUBLISHED,
          dateModified: MODIFIED,
        })}
      />
      <StructuredData data={faqPageJsonLd(FAQ)} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: TITLE, path: `/blog/${SLUG}` },
        ])}
      />

      <article>
        {/* HERO */}
        <Section background="cream" className="!pb-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-body-sm text-graphite/75">
            <Link href="/" className="hover:text-persimmon">
              Home
            </Link>
            <span aria-hidden className="mx-2">
              /
            </span>
            <Link href="/blog" className="hover:text-persimmon">
              Blog
            </Link>
          </nav>

          <header className="mb-10 max-w-3xl">
            <div className="section-eyebrow mb-3">For small-business owners</div>
            <h1 className="font-display text-h1 text-aubergine">{TITLE}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-graphite/75">
              <time dateTime={PUBLISHED}>December 5, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 5, 2026</time>
              </span>
              <span aria-hidden>·</span>
              <span>9 min read</span>
              <span aria-hidden>·</span>
              <span>Written by Njock</span>
            </div>
          </header>

          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={HERO}
              alt={HERO_ALT}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              priority
              className="object-cover"
            />
          </figure>
        </Section>

        {/* ANSWER + INTRO + TOC */}
        <Section background="cream" className="!pt-4">
          <div className="container-prose">
            <TableOfContents items={TOC} />

            <div className="mb-10 rounded-card border-l-4 border-persimmon bg-ivory p-6 md:p-8">
              <p className="text-body-lg text-aubergine">
                <strong>Short answer:</strong> Why do I owe taxes? Because the
                tax on your return came to more than what was paid in during
                the year through paycheck withholding and estimated payments.
                The usual causes are too little withholding on your W-4, a
                second job or spouse&rsquo;s income, freelance or 1099 income
                with no tax taken out, and self-employment tax on business
                profit.
              </p>
              <p className="mt-4 text-body text-graphite">
                Owing isn&rsquo;t a sign you did something wrong. It means the
                money arrived at the IRS later than the IRS would have liked
                &mdash; and once you know which cause is yours, it&rsquo;s
                usually fixable before next April.
              </p>
            </div>

            <p className="text-body text-graphite">
              It&rsquo;s a Sunday night in March and Dana &mdash; I&rsquo;ll
              call her Dana, she quit her salon job last spring to run her own
              mobile dog-grooming van &mdash; is watching tax software think.
              The little progress wheel spins. She has already spent the refund
              in her head. It was going to be new clippers.
            </p>
            <p className="mt-4 text-body text-graphite">
              The wheel stops. The number at the top of the screen is red. It
              does not say &ldquo;refund.&rdquo; It says &ldquo;amount you
              owe,&rdquo; and it is roughly the price of a used car.
            </p>
            <p className="mt-4 text-body text-graphite">
              Dana didn&rsquo;t make a mistake on the form. She made a very
              normal mistake about how the system works.
            </p>
            <p className="mt-4 text-body text-graphite">
              Below are the reasons people end up owing &mdash; first for
              anyone with a regular paycheck, then for the self-employed, which
              is where most of the big surprises live &mdash; plus whether
              there&rsquo;s a penalty, what to do if you owe right now, and
              how to make next year boring in the best way.
            </p>
          </div>
        </Section>

        {/* BODY 1 */}
        <Section background="ivory" id="the-basic-math">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How you end up owing: the basic math
            </h2>
            <p className="mt-4 text-body text-graphite">
              Federal income tax is pay-as-you-go. The IRS expects it to come
              in during the year, either withheld from your paychecks or sent
              in as quarterly estimated payments. Your return is just the
              year-end reconciliation.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Paid in more than you owe:</strong>{' '}
                you get a refund.
              </li>
              <li>
                <strong className="text-aubergine">Paid in exactly what you owe:</strong>{' '}
                you get nothing back and owe nothing. Statistically rare, and
                weirdly satisfying.
              </li>
              <li>
                <strong className="text-aubergine">Paid in less than you owe:</strong>{' '}
                you have a balance due. That&rsquo;s the red number.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              Here&rsquo;s the part nobody says out loud: a refund isn&rsquo;t a
              bonus. It&rsquo;s your own money, returned without interest, after
              the government held it for a year. Think of it like an
              overpaid restaurant bill &mdash; nice to get the change back, but
              you were the one who handed over too much.
            </p>
            <p className="mt-4 text-body text-graphite">
              So the useful question isn&rsquo;t &ldquo;why am I being
              punished?&rdquo; It&rsquo;s &ldquo;which part of my income had
              too little paid in on it?&rdquo; The answer is almost always on
              the list below. If you&rsquo;d rather have someone work out your
              number and your quarterly payments for you,{' '}
              <Link href="/contact" className={linkClass}>
                book a free 15-minute call with Njock
              </Link>
              .
            </p>
          </div>
        </Section>

        {/* BODY 2 */}
        <Section background="cream" id="if-you-have-a-job">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Why you owe when you have a regular job
            </h2>
            <p className="mt-4 text-body text-graphite">
              If all your income comes from a W-2 job, your employer withholds
              tax based on the Form W-4 you filled in &mdash; possibly years
              ago, possibly in a hurry on your first day, possibly while
              someone from HR stood next to you holding a lanyard. Here&rsquo;s
              what usually goes wrong.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. Your W-4 is out of date.
                </strong>{' '}
                Got married, divorced, had a child, or had one age out of a
                credit? Your withholding doesn&rsquo;t know unless you tell it.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. Two jobs, or two earners, each withholding as if they were
                  the only one.
                </strong>{' '}
                Each employer withholds as though its paycheck is your only
                income, so the combined income lands in a higher bracket than
                either job withheld for.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. A raise or bonus pushed income up.
                </strong>{' '}
                More income can mean more tax than the withholding kept up
                with, especially if part of it was a one-off payment.
              </li>
              <li>
                <strong className="text-aubergine">
                  4. Income with no withholding at all.
                </strong>{' '}
                Unemployment benefits you didn&rsquo;t elect withholding on,
                investment gains, rental income, and side work paid through apps
                &mdash; see our guide on{' '}
                <Link href="/blog/do-you-have-to-claim-venmo-on-taxes" className={linkClass}>
                  whether you have to claim Venmo payments on taxes
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">
                  5. A deduction or credit you counted on went away.
                </strong>{' '}
                A dependent who no longer qualifies, or income that rose past a
                credit&rsquo;s limit, can turn last year&rsquo;s refund into
                this year&rsquo;s bill with no change in your pay.
              </li>
            </ol>
            <p className="mt-8 text-body text-graphite">
              State income tax runs on its own track, with its own withholding.
              It&rsquo;s entirely possible to be square with the IRS and short
              with your state &mdash; common after a move or a year of working
              across a state line. Our guide on{' '}
              <Link href="/blog/why-do-i-owe-state-tax" className={linkClass}>
                why you owe state tax when your federal return is fine
              </Link>{' '}
              walks through the state-only causes.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/hands-calculator-over-receipts.webp`}
              alt="Two hands with manicured nails pressing keys on a pink calculator, resting on a spread of white and orange paper receipts"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 3 */}
        <Section background="ivory" id="if-you-work-for-yourself">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Why you owe when you work for yourself
            </h2>
            <p className="mt-4 text-body text-graphite">
              This is Dana&rsquo;s section, and the one most &ldquo;why do I
              owe&rdquo; articles skip in a sentence. When you go from a
              paycheck to running your own business, three things change at
              once, and none of them sends you a warning.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. Nobody withholds anything.
                </strong>{' '}
                Clients pay you the full invoice. A 1099 at year-end reports
                what you earned; it doesn&rsquo;t mean any tax was paid on it.
                The{' '}
                <SourceLink href="https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes">
                  IRS says people in business for themselves generally need to
                  make estimated tax payments
                </SourceLink>{' '}
                instead.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. You pay self-employment tax on top of income tax.
                </strong>{' '}
                As an employee, you paid half of Social Security and Medicare
                and your employer quietly paid the other half. Now you pay both
                halves. The{' '}
                <SourceLink href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes">
                  self-employment tax rate is 15.3%
                </SourceLink>{' '}
                &mdash; 12.4% for Social Security and 2.9% for Medicare &mdash;
                once net earnings reach $400, and it generally applies to 92.35%
                of your net earnings. You can deduct half of it when figuring
                your income tax, which helps, but doesn&rsquo;t make it vanish.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. You&rsquo;re taxed on profit, not on what you took out.
                </strong>{' '}
                An owner&rsquo;s draw isn&rsquo;t a paycheck and has no
                withholding. If the business made money you left in the
                account, you still owe tax on it. Our guide to{' '}
                <Link href="/blog/how-to-pay-yourself-as-a-small-business-owner" className={linkClass}>
                  how to pay yourself as a small business owner
                </Link>{' '}
                walks through this.
              </li>
            </ol>
            <p className="mt-8 text-body text-graphite">
              Here&rsquo;s Dana&rsquo;s arithmetic, illustrative but
              realistic. Say her van made $48,000 of profit after expenses in
              her first full year. 92.35% of that is $44,328. At 15.3%,
              that&rsquo;s about $6,782 of self-employment tax &mdash; before a
              single dollar of income tax. Her old salon job had withheld for
              the three months she was there, and nothing since.
            </p>
            <p className="mt-4 text-body text-graphite">
              That&rsquo;s the clippers. And the clipper sharpener. And,
              frankly, a good chunk of the van.
            </p>
            <p className="mt-4 text-body text-graphite">
              The good news is that real business expenses lower the profit
              everything is calculated on. Our list of{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                small business tax deductions that hold up
              </Link>{' '}
              is the place to check you haven&rsquo;t paid tax on money you
              actually spent on the business.
            </p>
          </div>
        </Section>

        {/* BODY 4 */}
        <Section background="cream" id="penalty-rules">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Is there a penalty? The $1,000 and 90% rules
            </h2>
            <p className="mt-4 text-body text-graphite">
              Owing at filing time is not, by itself, a penalty offence.
              Whether you&rsquo;re charged the estimated tax penalty depends on
              how much you owe and how much you paid in during the year. Per
              the IRS, you generally avoid it if any of these is true:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">You owe less than $1,000</strong>{' '}
                after subtracting withholding and credits.
              </li>
              <li>
                <strong className="text-aubergine">You paid at least 90% of this year&rsquo;s tax</strong>{' '}
                during the year.
              </li>
              <li>
                <strong className="text-aubergine">You paid at least 100% of last year&rsquo;s tax</strong>{' '}
                during the year &mdash; whichever of the two is smaller.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              That last rule is the friendliest one in the tax code for people
              whose income jumps around. Match last year&rsquo;s total tax
              through withholding and estimates and, generally, no penalty this
              year, however good the year turns out. Higher earners can face a
              higher percentage, so check your own figures.
            </p>
            <p className="mt-4 text-body text-graphite">
              The penalty works a bit like a library late fee: it&rsquo;s
              charged for the time each quarter&rsquo;s money was late, not as
              a flat fine. Which also means paying late beats not paying at
              all &mdash; a sentence we&rsquo;d like on a mug.
            </p>
          </div>
        </Section>

        {/* BODY 5 */}
        <Section background="ivory" id="if-you-owe-now">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What to do if you owe right now
            </h2>
            <p className="mt-4 text-body text-graphite">
              The instinct, when the red number appears, is to close the laptop
              and decide to deal with it &ldquo;after the weekend.&rdquo; Many
              weekends have been sacrificed this way. Do these instead.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. Check the return before you panic.
                </strong>{' '}
                A missing expense, a 1099 entered twice, or a credit you
                qualify for but skipped can change the number a lot.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. File on time, even if you can&rsquo;t pay.
                </strong>{' '}
                The late-filing penalty is 5% of the unpaid tax per month; the
                late-payment penalty is 0.5%. Filing on time and paying late is
                the cheap way to be behind.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. Pay what you can, and plan the rest.
                </strong>{' '}
                The IRS offers short-term and long-term payment plans. Our post
                on{' '}
                <Link href="/blog/what-are-back-taxes" className={linkClass}>
                  what back taxes are and how to fix them
                </Link>{' '}
                covers the plans, the penalties and penalty relief in detail.
              </li>
              <li>
                <strong className="text-aubergine">
                  4. Find the cause before next year starts.
                </strong>{' '}
                Otherwise you&rsquo;ll be reading this article again in twelve
                months, and we&rsquo;d love the traffic but not like that.
              </li>
            </ol>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/w-4-form-calculator-magnifying-glass.webp`}
              alt="A Form W-4, a Form W-9 and a Form 1040 fanned out on a wooden desk beside a white calculator and a black magnifying glass"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 6 */}
        <Section background="cream" id="stop-owing-next-year">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How to stop owing next year
            </h2>
            <p className="mt-4 text-body text-graphite">
              The fix depends on where your income comes from. Neither version
              is complicated. Both are the kind of thing that&rsquo;s easy on a
              calm Tuesday in January and miserable on a Sunday in March.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">If you have a W-2 job, adjust your W-4.</strong>{' '}
                The IRS&rsquo;s free{' '}
                <SourceLink href="https://www.irs.gov/individuals/tax-withholding-estimator">
                  Tax Withholding Estimator
                </SourceLink>{' '}
                works out what your employer should withhold and can produce a
                pre-filled W-4 to hand in. The IRS suggests checking it every
                January.
              </li>
              <li>
                <strong className="text-aubergine">If you work for yourself, pay quarterly.</strong>{' '}
                The{' '}
                <SourceLink href="https://www.irs.gov/payments/pay-as-you-go-so-you-wont-owe-a-guide-to-withholding-estimated-taxes-and-ways-to-avoid-the-estimated-tax-penalty">
                  IRS estimated tax due dates
                </SourceLink>{' '}
                are April 15, June 15, September 15 and January 15 of the
                following year. Note the gaps aren&rsquo;t equal &mdash; June
                comes round fast.
              </li>
              <li>
                <strong className="text-aubergine">Set money aside as it comes in.</strong>{' '}
                Move a fixed share of every client payment into a separate
                savings account the day it lands. Money you can&rsquo;t see is
                money you won&rsquo;t accidentally spend on clippers.
              </li>
              <li>
                <strong className="text-aubergine">Use last year as your floor.</strong>{' '}
                Paying in at least last year&rsquo;s total tax generally keeps
                you clear of the penalty while your new income settles down.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              An honest word: if you owed because of a W-4 that never caught
              up with a new job or a new baby, you don&rsquo;t need an
              accountant. Twenty minutes with the IRS estimator fixes it.
              Spend our fee on something nicer.
            </p>
            <p className="mt-4 text-body text-graphite">
              Where we earn our keep is the self-employed version: working out
              what profit will actually be, what each quarter should be, and
              keeping the books current enough that the estimate isn&rsquo;t a
              guess. That&rsquo;s the core of our{' '}
              <Link href="/services" className={linkClass}>
                bookkeeping and tax services
              </Link>
              , and our{' '}
              <Link href="/pricing" className={linkClass}>
                plans start at $299 a month
              </Link>
              . Njock is an accountant, not a CPA &mdash; and if your situation
              needs CPA-level representation, we&rsquo;ll say so up front.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-surprises">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What another surprise April costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Here&rsquo;s the trap nobody mentions in year one. Say Dana owes
              $9,000 for last year and still hasn&rsquo;t started estimated
              payments. April 15 is when that $9,000 is due. It&rsquo;s also
              the due date for her first estimated payment for the new year.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              If a quarter of this year&rsquo;s expected tax is about $2,250,
              that&rsquo;s $11,250 due on one day &mdash; from a business that
              made the same money as last year. Every unpaid month on the old
              balance adds 0.5%, or $45, plus interest.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              The tax was never the surprise. The timing was. Fix the timing
              and the red number goes back to being a boring one &mdash; and
              the clippers get bought in the spring, as planned.
            </p>
          </div>
        </Section>

        {/* FAQ */}
        <Section background="cream" id="faq">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Frequently asked questions
            </h2>
            <dl className="mt-8 divide-y divide-aubergine/10">
              {FAQ.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="font-display text-h4 text-aubergine">
                    {item.q}
                  </dt>
                  <dd className="mt-3 text-body text-graphite">{item.a}</dd>
                </div>
              ))}
            </dl>

            <AuthorBio />
          </div>
        </Section>

        {/* RELATED */}
        <RelatedPosts
          items={[
            {
              href: '/blog/what-are-back-taxes',
              eyebrow: 'Behind on taxes',
              title: 'What Are Back Taxes? How They Grow and How to Fix Them',
              blurb:
                'Penalties, interest, payment plans and penalty relief, sourced to the IRS.',
            },
            {
              href: '/blog/how-to-pay-yourself-as-a-small-business-owner',
              eyebrow: 'Paying yourself',
              title: 'How to Pay Yourself as a Small Business Owner',
              blurb:
                'Owner draws, S corp salary and the taxes on each, without the jargon.',
            },
            {
              href: '/blog/small-business-tax-deductions',
              eyebrow: 'Deductions',
              title: 'Small Business Tax Deductions That Hold Up in 2026',
              blurb:
                'The expenses that lower your profit, and the ones that invite questions.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Bring the red number. We&rsquo;ll find out where it came from.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body text-graphite">
              Book a free 15-minute discovery call with Njock. No pitch. We
              just listen, look at what you have, and tell you honestly
              whether we&rsquo;re a fit.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" href="/contact" showArrow>
                Book a free 15-min call
              </Button>
              <Button variant="secondary" href="/pricing">
                See our pricing
              </Button>
            </div>
            <p className="mt-8 text-body-sm text-graphite/75">
              Prefer to read on your own?{' '}
              <Link href="/blog" className={linkClass}>
                More posts from the blog
              </Link>
              .
            </p>
          </div>
        </Section>
      </article>

      <BackToTop />
    </>
  );
}
