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

const SLUG = 'how-to-file-past-years-taxes';
const TITLE = 'How to File Past Years Taxes: A Step-by-Step Catch-Up Plan';
const DESCRIPTION =
  'How to file past years taxes: pull your IRS transcripts, use each year’s own forms, e-file the last two years or mail older ones, and claim refunds before they expire.';
const PUBLISHED = '2026-12-02';
const MODIFIED = '2026-12-02';
const HERO = `/blog/${SLUG}/hero-accordion-file-one-pocket-per-year.webp`;
const HERO_ALT =
  'An open pale blue accordion file on a wooden table, its brown pockets holding loose papers, seen from above';

const TOC = [
  { id: 'which-years', label: 'Step 1: Work out which years are missing' },
  { id: 'income-records', label: 'Step 2: Get your income records from the IRS' },
  { id: 'right-forms', label: 'Step 3: Use that year’s forms, not this year’s' },
  { id: 'efile-or-mail', label: 'Step 4: E-file or mail it' },
  { id: 'refunds-and-payments', label: 'Step 5: Claim refunds and deal with any bill' },
  { id: 'do-it-yourself', label: 'When to do it yourself, and when to get help' },
  { id: 'cost-of-waiting', label: 'What waiting another year actually costs' },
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
        height: 900,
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
    q: 'How do I file back taxes?',
    a: "Find out which years are missing, get your wage and income transcripts from the IRS, and prepare each return on the forms for that specific year. Then file each return the same way and to the same place you would have filed it on time, or to the address on any IRS notice you received.",
  },
  {
    q: 'How far back can you file taxes?',
    a: "You can file a past-due return for any year; there is no cutoff for filing. In practice the IRS generally asks for the last six years of missing returns. Refunds are different: to claim one, you generally must file within three years of that return's original due date.",
  },
  {
    q: 'Can I e-file a past year tax return?',
    a: "Often, yes, for recent years. The IRS says you may be able to file a past-due return electronically if it is for one of the past two tax years. Older returns generally have to be printed and mailed.",
  },
  {
    q: 'How do I find out if I owe back taxes?',
    a: "Sign in to your IRS Individual Online Account or request an account transcript, which shows balances, payments and whether a return was filed for each year. You can also call the IRS at 800-829-1040.",
  },
  {
    q: 'Where do I get old W-2s and 1099s?',
    a: "Request a wage and income transcript from the IRS. It lists the W-2s, 1099s and other information returns reported under your Social Security number, and it is generally available for the current and nine prior tax years through your online account. You can also ask the employer or payer for a copy.",
  },
  {
    q: 'Can I still get a refund for a past year?',
    a: "Yes, if you file in time. To claim a refund of withholding or estimated tax, you generally must file within three years of the return's due date. After that, the refund is lost, and the IRS may hold current refunds while earlier returns are missing.",
  },
  {
    q: 'What if I cannot pay what I owe on my back taxes?',
    a: "File anyway. The IRS says to file all returns that are due whether or not you can pay in full. If you cannot pay, you can ask for up to 60 to 120 more days, set up an installment agreement, or see whether you qualify for an offer in compromise.",
  },
  {
    q: 'How long does the IRS take to process a past-due return?',
    a: "The IRS says an accurately completed past-due return takes approximately six weeks to process.",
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
              <time dateTime={PUBLISHED}>December 2, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 2, 2026</time>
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
                <strong>Short answer:</strong> To file past years taxes, find out
                which years are missing, download your wage and income
                transcripts from the IRS, and prepare each return on the forms
                for that specific year. Returns from the past two years can
                often be e-filed; older ones are printed and mailed to the same
                place an on-time return would go, or to the address on any IRS
                notice.
              </p>
              <p className="mt-4 text-body text-graphite">
                If you are owed a refund, you generally have three years from a
                return&rsquo;s original due date to claim it. If you owe, file
                anyway, then set up a payment plan.
              </p>
            </div>

            <p className="text-body text-graphite">
              It&rsquo;s a Sunday evening in December and Dana &mdash;
              I&rsquo;ll call her Dana &mdash; has an accordion file open on
              the kitchen table. She&rsquo;s a freelance designer. The file has
              a pocket for every year, neatly labelled. The pocket marked 2023
              holds two 1099s and a takeout menu. The pocket marked 2024 holds
              nothing at all, which somehow feels worse.
            </p>
            <p className="mt-4 text-body text-graphite">
              She stopped filing during a messy year and then the not-filing
              became its own thing, the way a dentist appointment you skipped
              once becomes a dentist you can never call again.
            </p>
            <p className="mt-4 text-body text-graphite">
              Dana isn&rsquo;t a tax dodger. She&rsquo;s a person who needs a
              list. Here it is.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 1 */}
        <Section background="ivory" id="which-years">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Step 1: Work out which years are missing
            </h2>
            <p className="mt-4 text-body text-graphite">
              Before you fill in a single form, get the list right. Memory is a
              bad record-keeper here: most people who are behind are sure it is
              two years until they check and it is three, or sure it is four
              when one of them was actually filed by a long-gone tax app.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Check your IRS online account.</strong>{' '}
                Your account transcript for each year shows whether a return was
                filed, what was assessed and any balance.
              </li>
              <li>
                <strong className="text-aubergine">Look for notices.</strong>{' '}
                A letter saying a return is missing tells you exactly which year
                the IRS wants and where to send it.
              </li>
              <li>
                <strong className="text-aubergine">Know how far back to go.</strong>{' '}
                There is no cutoff on filing, but in practice the IRS generally
                asks for the last six years. We walk through what that does and
                does not mean in{' '}
                <Link
                  href="/blog/what-happens-if-you-dont-file-taxes-for-3-years"
                  className={linkClass}
                >
                  what happens if you don&rsquo;t file taxes for 3 years
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">Include years with a refund.</strong>{' '}
                If tax was withheld from your pay, a missing year may be money
                the IRS owes you, not the other way round.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Write the years on one sheet of paper. It is the least impressive
              document you will produce in this whole process, and the most
              useful.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 2 */}
        <Section background="cream" id="income-records">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Step 2: Get your income records from the IRS
            </h2>
            <p className="mt-4 text-body text-graphite">
              You do not need to find every W-2 and 1099 in a drawer. The IRS
              already has copies of what your employers and clients reported,
              and it will give them to you. Its page on{' '}
              <SourceLink href="https://www.irs.gov/individuals/transcript-types-and-ways-to-order-them">
                transcript types and how to order them
              </SourceLink>{' '}
              explains the options.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Wage and income transcript.</strong>{' '}
                Lists the W-2s, 1099s and similar forms filed under your Social
                Security number. It is generally available for the current and
                nine prior tax years through your online account.
              </li>
              <li>
                <strong className="text-aubergine">Account transcript.</strong>{' '}
                Shows payments, penalties and balances for a year, which tells
                you whether you are likely to owe or be owed.
              </li>
              <li>
                <strong className="text-aubergine">Form 4506-T as a backup.</strong>{' '}
                If you cannot get the transcript online, the IRS says you can
                request wage and income information on Form 4506-T, or ask the
                employer or payer directly.
              </li>
              <li>
                <strong className="text-aubergine">Self-employed? The transcript is only half.</strong>{' '}
                It shows what clients reported paying you, not your expenses.
                Those come from bank statements, card statements and receipts,
                which is where clean{' '}
                <Link href="/services" className={linkClass}>
                  bookkeeping
                </Link>{' '}
                earns its keep.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              There is something faintly humbling about downloading a document
              that knows more about your 2023 than you do. Use it anyway.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/box-of-tied-old-files.webp`}
              alt="Hands sorting rolled documents tied with string inside an open cardboard file box in warm light"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 3 */}
        <Section background="ivory" id="right-forms">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Step 3: Use that year&rsquo;s forms, not this year&rsquo;s
            </h2>
            <p className="mt-4 text-body text-graphite">
              Each year is its own return, filed under that year&rsquo;s rules,
              rates and standard deduction. A 2023 return goes on the 2023 Form
              1040, not the current one with the year crossed out. The IRS keeps
              old versions on its{' '}
              <SourceLink href="https://www.irs.gov/prior-year-forms-and-instructions">
                prior-year forms and instructions
              </SourceLink>{' '}
              page.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">One return per year.</strong>{' '}
                You cannot roll three years into one. Each gets its own forms,
                its own schedules and its own signature.
              </li>
              <li>
                <strong className="text-aubergine">Match the transcript.</strong>{' '}
                Every W-2 and 1099 on the wage and income transcript should show
                up on the return. A missing one is exactly the kind of mismatch
                that generates a letter later.
              </li>
              <li>
                <strong className="text-aubergine">Claim what you are entitled to.</strong>{' '}
                Business expenses, credits and deductions for that year still
                count. If the IRS already filed a substitute return for you, it
                may not include them, which is why filing your own usually
                lowers the bill.
              </li>
              <li>
                <strong className="text-aubergine">Start with the oldest year.</strong>{' '}
                Carryovers, like a business loss or depreciation, run forward, so
                earlier years feed later ones.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Think of it like a box set. You can technically watch season
              three first, but nothing will make sense and someone you have
              never heard of will be carrying over a loss.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 4 */}
        <Section background="cream" id="efile-or-mail">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Step 4: E-file or mail it
            </h2>
            <p className="mt-4 text-body text-graphite">
              The IRS&rsquo;s guidance on{' '}
              <SourceLink href="https://www.irs.gov/businesses/small-businesses-self-employed/filing-past-due-tax-returns">
                filing past due tax returns
              </SourceLink>{' '}
              is refreshingly short: file your past-due return the same way and
              to the same location where you would file an on-time return. Two
              details decide how that works in practice.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The last two years can often be e-filed.</strong>{' '}
                The IRS says on its{' '}
                <SourceLink href="https://www.irs.gov/individuals/understanding-your-cp2566-notice">
                  CP2566 notice page
                </SourceLink>{' '}
                that you may be able to file electronically if the return is from
                the past two years.
              </li>
              <li>
                <strong className="text-aubergine">Older years go by mail.</strong>{' '}
                Print, sign and post them. Send each year in its own envelope so
                one return does not get processed as an attachment to another.
              </li>
              <li>
                <strong className="text-aubergine">Got a notice? Use its address.</strong>{' '}
                If the IRS sent you a letter about a missing return, send that
                return to the address on the notice, not the general one.
              </li>
              <li>
                <strong className="text-aubergine">Keep proof of mailing.</strong>{' '}
                Certified mail costs a few dollars and settles any later argument
                about when it was sent.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Yes, it is strange to buy stamps for a tax return in an age when
              your fridge has Wi-Fi. The IRS is aware. It still wants the
              envelope.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 5 */}
        <Section background="ivory" id="refunds-and-payments">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Step 5: Claim refunds and deal with any bill
            </h2>
            <p className="mt-4 text-body text-graphite">
              Some catch-up returns produce a refund, some produce a bill, and
              plenty of people find they have one of each. The rules are
              different for the two.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Refunds expire.</strong>{' '}
                To claim a refund of withholding or estimated tax, you generally
                must file within three years of the return&rsquo;s due date. A
                2023 return was due in April 2024, so its refund window
                generally closes in April 2027.
              </li>
              <li>
                <strong className="text-aubergine">Current refunds can be held.</strong>{' '}
                The IRS says it holds refunds when its records show earlier
                returns are past due, until those returns arrive.
              </li>
              <li>
                <strong className="text-aubergine">If you owe, file anyway.</strong>{' '}
                Filing stops the failure-to-file penalty from growing, and that
                penalty is usually the bigger of the two. More on this in{' '}
                <Link
                  href="/blog/what-happens-if-i-didnt-file-last-years-taxes"
                  className={linkClass}
                >
                  what happens if you didn&rsquo;t file last year&rsquo;s taxes
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">There are payment options.</strong>{' '}
                The IRS offers 60 to 120 extra days to pay in full, installment
                agreements, and, for people who qualify, an offer in compromise.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A refund the IRS has been holding for you for three years is the
              closest thing in tax to finding a twenty in last winter&rsquo;s
              coat. Except this coat has an expiry date.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/sealing-envelope-paper-return.webp`}
              alt="A person at a wooden desk sealing a plain manila envelope, with blank cards and pencils beside them"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 6 */}
        <Section background="cream" id="do-it-yourself">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              When to do it yourself, and when to get help
            </h2>
            <p className="mt-4 text-body text-graphite">
              The honest answer first: plenty of people do not need us for this.
              If you are one or two years behind, had only W-2 income, and the
              transcript matches what you remember, you can likely file those
              returns yourself with tax software or free help from the IRS
              Volunteer Income Tax Assistance program if you qualify.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Get help if you are self-employed.</strong>{' '}
                Rebuilding years of income and expenses from bank statements is
                bookkeeping first and tax second.
              </li>
              <li>
                <strong className="text-aubergine">Get help if you have notices piling up.</strong>{' '}
                A substitute return or a 90-day letter has deadlines that should
                not be guessed at.
              </li>
              <li>
                <strong className="text-aubergine">Get help if the numbers are large.</strong>{' '}
                For serious balances, read our guide to{' '}
                <Link href="/blog/tax-resolution-services" className={linkClass}>
                  tax resolution services
                </Link>{' '}
                before signing anything.
              </li>
              <li>
                <strong className="text-aubergine">Do not forget your state.</strong>{' '}
                Most states that tax income want the missing years too, on their
                own forms.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              We will admit that catching people up on old years is oddly our
              favourite kind of work. It&rsquo;s the one job where clients
              arrive looking like they&rsquo;re at the dentist and leave looking
              like they&rsquo;ve had a nap.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-waiting">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What waiting another year actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Say Dana&rsquo;s 2023 return would show a $1,200 refund from tax
              withheld on a part-time job, while her 2024 freelance year shows
              $2,000 owed. Those are illustrative numbers, but the shape is
              common.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              If she files this winter, the refund can be counted toward what she
              owes, and the 2024 penalties stop growing. If she waits until after
              April 2027, the $1,200 is generally gone for good, and the $2,000
              has kept collecting penalties and interest the whole time. Waiting
              does not just delay the problem. It deletes the good news and
              keeps the bad.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Dana filed both in January. The 2024 pocket of the accordion file
              is full now. The takeout menu got its own pocket.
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

            <p className="mt-8 text-body text-graphite">
              Behind on more than one year? Our{' '}
              <Link href="/pricing" className={linkClass}>
                flat monthly pricing
              </Link>{' '}
              starts at $299, and we answer email within four business hours, so
              you are not left wondering what happens next.
            </p>

            <AuthorBio />
          </div>
        </Section>

        {/* RELATED */}
        <RelatedPosts
          items={[
            {
              href: '/blog/what-happens-if-you-dont-file-taxes-for-3-years',
              eyebrow: 'Behind on taxes',
              title: 'What Happens If You Don’t File Taxes for 3 Years',
              blurb:
                'Penalties, substitute returns, lost refunds and the six-year rule, in plain English.',
            },
            {
              href: '/blog/what-happens-if-i-didnt-file-last-years-taxes',
              eyebrow: 'Behind on taxes',
              title: 'What Happens If I Didn’t File Last Year’s Taxes?',
              blurb:
                'Only one year behind? Here is what it costs and how to fix it quickly.',
            },
            {
              href: '/blog/can-you-do-taxes-without-w2',
              eyebrow: 'Tax questions',
              title: 'Can You Do Taxes Without a W-2?',
              blurb:
                'What to do when a form is missing, including the IRS transcript shortcut.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Behind on a few years? Let&rsquo;s make a list together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body text-graphite">
              Book a free 15-minute discovery call with Njock. No lecture, no
              pitch. We look at which years are missing and tell you honestly
              whether you need us or a weekend with tax software.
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
