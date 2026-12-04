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

const SLUG = 'what-are-back-taxes';
const TITLE = 'What Are Back Taxes? How They Grow and How to Fix Them';
const DESCRIPTION =
  'What are back taxes? Past-year taxes you never filed or paid. See how IRS penalties and interest grow, how to check what you owe, and how to get back on track.';
const PUBLISHED = '2026-12-04';
const MODIFIED = '2026-12-04';
const HERO = `/blog/${SLUG}/hero-income-tax-envelope-on-pile-of-mail.webp`;
const HERO_ALT =
  'A white envelope with INCOME TAX handwritten in red, a red pen lying across it, on top of a loose pile of plain white envelopes';

const TOC = [
  { id: 'what-back-taxes-are', label: 'What back taxes actually are' },
  { id: 'how-they-grow', label: 'How back taxes grow: penalties and interest' },
  { id: 'find-out-if-you-owe', label: 'How to find out if you owe back taxes' },
  { id: 'if-you-ignore-them', label: 'What the IRS does if you ignore them' },
  { id: 'how-to-fix-them', label: 'How to get out from under back taxes' },
  { id: 'diy-or-help', label: 'When you can handle it yourself, and when you cannot' },
  { id: 'cost-of-waiting', label: 'What another year of waiting costs' },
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
    q: 'What are back taxes?',
    a: "Back taxes are taxes from a previous year that were not paid in full by the due date. They include tax shown on a return you filed but did not pay, tax on a return you never filed, and extra tax the IRS or your state later finds you owe. Penalties and interest are added until the balance is paid.",
  },
  {
    q: 'How do I find out if I owe back taxes?',
    a: "Sign in to your IRS online account or request an account transcript, which shows any balance and whether a return was filed for each year. You can also call the IRS at 800-829-1040 for individuals or 800-829-4933 for businesses. Check your state tax agency separately, because state balances do not show up in your IRS account.",
  },
  {
    q: 'How many years can the IRS collect back taxes?',
    a: "The IRS generally has 10 years from the date a tax is assessed to collect it, along with the related penalties and interest. That date is called the Collection Statute Expiration Date. Events such as a pending payment plan request, an offer in compromise or a bankruptcy can pause or extend it.",
  },
  {
    q: 'How much are the penalties on back taxes?',
    a: "The failure to file penalty is 5% of the unpaid tax for each month or part of a month a return is late, up to 25%. The failure to pay penalty is 0.5% per month, also up to 25%. When both apply in the same month, the filing penalty is reduced by the payment penalty, and interest is charged on top.",
  },
  {
    q: 'Can back taxes be forgiven?',
    a: "Penalties can sometimes be removed through first-time abatement, which requires a clean compliance history for the prior three years, or by showing reasonable cause. The tax itself is rarely forgiven; an offer in compromise can settle for less only when you cannot pay the full amount. Interest is removed only when the penalty it was charged on is removed.",
  },
  {
    q: 'Can I set up a payment plan for back taxes?',
    a: "Yes. Individuals can apply online for a long-term payment plan if they owe $50,000 or less in combined tax, penalties and interest and have filed all required returns, or for a short-term plan of up to 180 days if they owe less than $100,000. Businesses apply by phone, by mail or in person.",
  },
  {
    q: 'Will the IRS hold my refund if I have unfiled back tax returns?',
    a: "Yes. The IRS holds income tax refunds when its records show one or more income tax returns are past due. It keeps holding them until the past-due returns are filed or it receives a satisfactory reason why they are not required.",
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
              <time dateTime={PUBLISHED}>December 4, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 4, 2026</time>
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
                <strong>Short answer:</strong> Back taxes are taxes from a
                previous year that weren&rsquo;t paid in full by the due date
                &mdash; because the return was filed but not paid, never filed
                at all, or the IRS or your state later found income you
                didn&rsquo;t report. The IRS adds penalties of up to 5% a month
                for filing late and 0.5% a month for paying late, plus interest,
                until the balance is cleared.
              </p>
              <p className="mt-4 text-body text-graphite">
                The fix is the same in almost every case: file any missing
                returns, find out the real balance, and pay it or set up a
                payment plan. The worst move is the popular one &mdash; waiting.
              </p>
            </div>

            <p className="text-body text-graphite">
              Every kitchen has the drawer. In Ray&rsquo;s &mdash; I&rsquo;ll
              call him Ray, he runs a mobile car-detailing business &mdash; it
              holds rubber bands, a charger for a phone he no longer owns, a
              single AA battery of unknown loyalties, and five envelopes from the
              IRS. Unopened. Stacked neatly, which is somehow the saddest part.
            </p>
            <p className="mt-4 text-body text-graphite">
              Ray isn&rsquo;t hiding money. He had a slow winter two years ago,
              filed late, couldn&rsquo;t pay the bill, and every envelope since
              has felt heavier than the last. So the drawer got them.
            </p>
            <p className="mt-4 text-body text-graphite">
              He isn&rsquo;t a tax cheat. He&rsquo;s a person who stopped
              opening mail. That is very fixable, and it starts with knowing
              what is actually in those envelopes.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 1 */}
        <Section background="ivory" id="what-back-taxes-are">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What back taxes actually are
            </h2>
            <p className="mt-4 text-body text-graphite">
              &ldquo;Back taxes&rdquo; isn&rsquo;t a legal category with its own
              form. It&rsquo;s everyday shorthand for any tax that was due in a
              past year and still isn&rsquo;t fully paid. It usually arrives by
              one of four doors:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Filed, but not paid.</strong>{' '}
                You sent the return on time and the balance stayed on your
                kitchen counter. This is the most common kind, and the cheapest
                to fix, because the late-filing penalty never started.
              </li>
              <li>
                <strong className="text-aubergine">Never filed.</strong>{' '}
                No return, no payment. Both penalties run, and the IRS may
                eventually prepare a return for you &mdash; more on why you
                don&rsquo;t want that below.
              </li>
              <li>
                <strong className="text-aubergine">Underreported.</strong>{' '}
                You filed, but a 1099 went missing from the return. The IRS
                matches what payers report against what you reported, and the
                difference turns into a bill, sometimes years later.
              </li>
              <li>
                <strong className="text-aubergine">Business taxes.</strong>{' '}
                For an owner, back taxes are often not income tax at all. Unpaid
                payroll taxes and uncollected sales tax are back taxes too, and
                the IRS has a separate penalty for{' '}
                <SourceLink href="https://www.irs.gov/payments/penalties">
                  employment taxes that aren&rsquo;t deposited on time
                </SourceLink>
                . If that&rsquo;s your situation, our guide to{' '}
                <Link href="/blog/payroll-taxes-explained" className={linkClass}>
                  payroll taxes explained
                </Link>{' '}
                is the better starting point.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              And states keep their own books. A clean IRS account says nothing
              about what your state tax agency thinks you owe &mdash; which is a
              bit like checking one bank account and declaring yourself solvent.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 2 */}
        <Section background="cream" id="how-they-grow">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How back taxes grow: penalties and interest
            </h2>
            <p className="mt-4 text-body text-graphite">
              A tax bill on its own sits still. The penalties are what make it
              move. Think of a library late fee that went to law school.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. Filing late costs 5% a month.
                </strong>{' '}
                The{' '}
                <SourceLink href="https://www.irs.gov/payments/failure-to-file-penalty">
                  failure to file penalty
                </SourceLink>{' '}
                is 5% of the unpaid tax for each month or part of a month the
                return is late, up to 25%. If the return is more than 60 days
                late, there&rsquo;s a minimum: $525 for returns due after
                December 31, 2025, or 100% of the tax owed if that is less.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. Paying late costs 0.5% a month.
                </strong>{' '}
                The{' '}
                <SourceLink href="https://www.irs.gov/payments/failure-to-pay-penalty">
                  failure to pay penalty
                </SourceLink>{' '}
                is 0.5% of the unpaid tax per month, also capped at 25%. When
                both penalties hit in the same month, the filing penalty drops
                to 4.5% so the total is 5%.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. Interest runs on top &mdash; including on the penalties.
                </strong>{' '}
                The IRS charges interest on unpaid tax and on penalties, and by
                law it can&rsquo;t remove interest unless the penalty underneath
                is removed.
              </li>
            </ol>
            <p className="mt-8 text-body text-graphite">
              Here is that arithmetic out loud, with an illustrative number.
              Say Ray owed $8,000 and filed five months late without paying.
              Each month costs 4.5% for filing late plus 0.5% for paying late.
              Five months of that is 22.5% plus 2.5%, so $1,800 plus $200:{' '}
              <strong className="text-aubergine">$2,000 in penalties</strong>,
              before a cent of interest. The filing penalty then stops growing
              because it has hit its cap. The payment penalty does not.
            </p>
            <p className="mt-4 text-body text-graphite">
              Notice which penalty is ten times bigger. If you can&rsquo;t pay,
              file anyway. Filing on time and paying late is the cheap way to
              be behind.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/tax-table-and-calculator-on-wooden-desk.webp`}
              alt="A hand holding a marker over a printed tax table on a wooden desk, with a white calculator beside it"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 3 */}
        <Section background="ivory" id="find-out-if-you-owe">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How to find out if you owe back taxes
            </h2>
            <p className="mt-4 text-body text-graphite">
              The IRS doesn&rsquo;t text and it doesn&rsquo;t call first. It
              sends paper, which is how you know it&rsquo;s serious. If the
              paper is in a drawer, or you moved and it went to the old
              address, here is how to get the real number:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Your IRS online account.</strong>{' '}
                It shows your balance by year, payments made, and lets you pull
                an account transcript showing whether a return was filed.
              </li>
              <li>
                <strong className="text-aubergine">An account transcript.</strong>{' '}
                Available online, by Form 4506-T, or by calling 800-908-9946.
                It also shows the date the IRS&rsquo;s collection clock runs out
                for each balance.
              </li>
              <li>
                <strong className="text-aubergine">The phone.</strong>{' '}
                800-829-1040 for individuals, 800-829-4933 for businesses, or
                the number on your most recent notice. Bring a snack.
              </li>
              <li>
                <strong className="text-aubergine">Your state tax agency.</strong>{' '}
                Most have their own online account. Check it separately &mdash;
                state and federal records don&rsquo;t share a fridge.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              If you suspect returns are missing rather than unpaid, the
              account transcript is where to start. We walk through the whole
              catch-up in{' '}
              <Link href="/blog/how-to-file-past-years-taxes" className={linkClass}>
                how to file past years taxes
              </Link>
              .
            </p>
          </div>
        </Section>

        {/* BODY SECTION 4 */}
        <Section background="cream" id="if-you-ignore-them">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What the IRS does if you ignore them
            </h2>
            <p className="mt-4 text-body text-graphite">
              The drawer strategy has a long and undefeated losing record. The
              IRS escalates slowly, in writing, and every step is easier to deal
              with than the next one.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">It holds your refunds.</strong>{' '}
                The IRS holds income tax refunds while its records show a
                return is past due, so the year you finally overpay, you
                don&rsquo;t see it.
              </li>
              <li>
                <strong className="text-aubergine">It files for you.</strong>{' '}
                If you don&rsquo;t file, the IRS can prepare a substitute for
                return and assess tax from what it knows. It knows your 1099s.
                It does not know about the van, the pressure washer or the
                gallons of soap.
              </li>
              <li>
                <strong className="text-aubergine">The penalty speeds up.</strong>{' '}
                If you don&rsquo;t pay within 10 days of a notice of intent to
                levy, the failure to pay penalty rises from 0.5% to 1% a month.
              </li>
              <li>
                <strong className="text-aubergine">It collects.</strong>{' '}
                Liens and levies on bank accounts, wages and business receivables
                are the end of the road, and they arrive after many letters.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              And the &ldquo;wait ten years&rdquo; theory? The IRS{' '}
              <SourceLink href="https://www.irs.gov/filing/time-irs-can-collect-tax">
                generally has 10 years from assessment to collect
              </SourceLink>
              , but the clock doesn&rsquo;t start until the tax is assessed, and
              it pauses for things like payment plan requests, offers in
              compromise and bankruptcy. Waiting it out is a plan the way
              &ldquo;hoping the check-engine light turns itself off&rdquo; is a
              plan.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 5 */}
        <Section background="ivory" id="how-to-fix-them">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How to get out from under back taxes
            </h2>
            <p className="mt-4 text-body text-graphite">
              The way out is boring, which is good news. It&rsquo;s the same
              four steps almost every time, in this order:
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. File every missing return.
                </strong>{' '}
                Filing stops the 5% penalty from growing, replaces any
                IRS-prepared return with one that includes your expenses, and
                is required before most payment plans.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. Pay what you can now.
                </strong>{' '}
                Every dollar paid stops penalties and interest on that dollar.
                Partial payment is not a sign of weakness; it&rsquo;s math.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. Set up a payment plan for the rest.
                </strong>{' '}
                Individuals can{' '}
                <SourceLink href="https://www.irs.gov/payments/payment-plans-installment-agreements">
                  apply online for a payment plan
                </SourceLink>{' '}
                if they owe $50,000 or less and have filed all required returns,
                or get up to 180 days to pay if they owe less than $100,000.
                Online setup for a long-term plan is $29 with automatic
                payments or $69 without. If you filed on time, the failure to
                pay penalty drops to 0.25% a month while the plan is in place.
                Businesses apply by phone, by mail or in person.
              </li>
              <li>
                <strong className="text-aubergine">
                  4. Ask for the penalties back.
                </strong>{' '}
                First-time abatement can remove filing and payment penalties if
                your record was clean for the prior three years, and reasonable
                cause relief covers things like serious illness or disaster.
                You usually have to ask. The IRS is not going to bring it up
                over coffee.
              </li>
            </ol>
            <p className="mt-8 text-body text-graphite">
              If you genuinely can&rsquo;t pay the balance, ever, an offer in
              compromise exists &mdash; but it&rsquo;s narrower than the radio
              ads suggest. We&rsquo;re honest about the odds in{' '}
              <Link href="/blog/is-tax-forgiveness-real" className={linkClass}>
                is tax forgiveness real
              </Link>
              .
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/calculator-phone-and-sticky-note-on-desk.webp`}
              alt="A red calculator and a smartphone on a pale blue folder, with a pencil, a pen and an orange sticky note of handwritten figures on a white desk"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 6 */}
        <Section background="cream" id="diy-or-help">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              When you can handle it yourself, and when you cannot
            </h2>
            <p className="mt-4 text-body text-graphite">
              Plenty of people sort back taxes out on their own, and we&rsquo;d
              rather say so than pretend otherwise.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">You probably don&rsquo;t need us</strong>{' '}
                if it&rsquo;s one year, the return is filed, the balance is under
                $50,000 and you just need a payment plan. The online application
                takes an evening. Spend the money on the balance instead.
              </li>
              <li>
                <strong className="text-aubergine">Get help</strong>{' '}
                if several years are unfiled, if the IRS has already filed a
                substitute return, if payroll or sales tax is involved, or if
                your books are in the state where the receipts and the bank
                statements disagree about what year it is.
              </li>
              <li>
                <strong className="text-aubergine">Get help fast</strong>{' '}
                if a letter mentions intent to levy. That one has a clock on
                it.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              What we do is the unglamorous part: rebuild the missing years
              from bank statements, prepare the returns, work out the real
              number and set up the plan. You can see{' '}
              <Link href="/services" className={linkClass}>
                what our services cover
              </Link>{' '}
              and{' '}
              <Link href="/pricing" className={linkClass}>
                what they cost
              </Link>
              , published, no &ldquo;call for a quote.&rdquo; Njock is an
              accountant, not a CPA, so if your case needs formal
              representation in front of IRS collections, we&rsquo;ll say so
              and bring in a partner. For what that kind of help looks like,
              see our guide to{' '}
              <Link href="/blog/tax-resolution-services" className={linkClass}>
                tax resolution services
              </Link>
              .
            </p>
            <p className="mt-4 text-body text-graphite">
              We will also admit we enjoy this work more than is probably
              healthy. Turning a drawer of envelopes into one spreadsheet with
              one number on it is our idea of a good afternoon.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-waiting">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What another year of waiting costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Back to Ray&rsquo;s $8,000. By month five the penalties were
              already $2,000. Over the following year the failure to pay penalty
              adds another 0.5% a month &mdash; roughly $480 more &mdash; and
              interest keeps running on the tax and on the penalties the whole
              time.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              If any of those unfiled years would have produced a refund, the
              window to claim it generally closes three years after the
              original due date. That money doesn&rsquo;t wait in the drawer
              with the envelopes. It just goes.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              The tax is already owed. Opening the envelopes doesn&rsquo;t
              make it bigger. Not opening them is the only part that does.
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
              href: '/blog/how-to-file-past-years-taxes',
              eyebrow: 'Behind on taxes',
              title: 'How to File Past Years Taxes: A Step-by-Step Catch-Up Plan',
              blurb:
                'Transcripts, prior-year forms, e-file or mail, and the three-year refund window.',
            },
            {
              href: '/blog/what-happens-if-you-dont-file-taxes-for-3-years',
              eyebrow: 'Behind on taxes',
              title: 'What Happens If You Don’t File Taxes for 3 Years, Explained',
              blurb:
                'Penalties, substitute returns, lost refunds and the six-year rule, in plain English.',
            },
            {
              href: '/blog/is-tax-forgiveness-real',
              eyebrow: 'Tax debt',
              title: 'Is Tax Forgiveness Real? What the IRS Actually Offers',
              blurb:
                'What the IRS actually forgives, what it almost never does, and how to tell the difference.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Bring the drawer. We&rsquo;ll open the envelopes with you.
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
