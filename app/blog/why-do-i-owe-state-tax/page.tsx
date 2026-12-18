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

const SLUG = 'why-do-i-owe-state-tax';
const TITLE = 'Why Do I Owe State Tax? The Real Reasons and the Fixes';
const DESCRIPTION =
  'Why do I owe state tax when federal is fine? Your W-4 does not set state withholding, plus moves, city tax, 1099 income and state rules. How to fix it.';
const PUBLISHED = '2026-12-18';
const MODIFIED = '2026-12-18';
const HERO = `/blog/${SLUG}/hero-atlas-us-states-map.webp`;
const HERO_ALT =
  'An open atlas lying on a table, showing a map of the United States with each state printed in a different colour';

const TOC = [
  { id: 'separate-track', label: 'State tax runs on its own track' },
  { id: 'w4-is-federal-only', label: 'Your W-4 does not set your state withholding' },
  { id: 'crossed-a-line', label: 'You moved, work remotely, or crossed a city line' },
  { id: 'side-income', label: 'Side income and 1099 work: no state withholding either' },
  { id: 'state-rules-differ', label: 'Your state does not copy your federal return' },
  { id: 'before-you-decide', label: 'Before you decide: fix it yourself or get help' },
  { id: 'cost-of-repeating', label: 'What owing your state every spring costs' },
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
    q: 'Why do I owe state tax this year?',
    a: "You owe state tax when the tax on your state return is more than the state tax withheld from your pay and any state estimated payments you made. Common causes are state withholding that was never set up or set too low, a move or remote job across state lines, 1099 or side income with no state tax taken out, and state rules that differ from federal ones.",
  },
  {
    q: 'Why do I owe state taxes but not federal?',
    a: "Because state and federal income tax are calculated and withheld separately. Your federal Form W-4 only controls federal withholding; many states use their own form, and in California an employee with no state form on file is withheld at Single with zero allowances. You can be fully covered for federal tax and still short for state tax.",
  },
  {
    q: 'Does my W-4 cover state taxes?',
    a: "Not always. California's EDD says that since January 1, 2020 the federal Form W-4 is used for federal withholding only, and employees must file Form DE 4 for California withholding. Other states have their own forms or rules, so check with your state tax agency or your payroll department.",
  },
  {
    q: 'Do I owe state tax if I work remotely for a company in another state?',
    a: "Often, yes. Your state of residence generally expects tax on your income even when your employer is based elsewhere, and if payroll withholds for the wrong state, or for no state, the tax shows up as a balance on your return. Moving partway through the year usually means filing as a part-year resident in each state.",
  },
  {
    q: 'Do I have to pay state estimated taxes?',
    a: "If you have income with no state withholding, such as self-employment or 1099 income, you may need to. In California you generally must make estimated payments if you expect to owe at least $500, or $250 if married or RDP filing separately. California's installments are 30%, 40%, 0% and 30% of the year's estimate, not four equal parts.",
  },
  {
    q: 'Why is my state refund smaller than my federal refund?',
    a: "State withholding, rates, deductions and credits are all set separately from federal ones, so the two results rarely match. A state may also refuse a deduction you took federally. California, for example, does not allow the federal deduction for health savings account contributions.",
  },
  {
    q: 'What should I do if I owe state tax and cannot pay it all?',
    a: "File the state return on time anyway and pay what you can, because penalties and interest generally keep building on any unpaid balance. Most state tax agencies offer payment plans. Then fix the cause, such as your state withholding form or estimated payments, so the same balance does not appear next year.",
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
              <time dateTime={PUBLISHED}>December 18, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 18, 2026</time>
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
                <strong>Short answer:</strong> Why do I owe state tax? Because
                the tax on your state return is more than the state tax
                withheld or paid in during the year, and state tax runs
                separately from federal. The usual causes are state withholding
                that was never set up, a move or remote job across state lines,
                1099 income, and state rules that differ from federal ones.
              </p>
              <p className="mt-4 text-body text-graphite">
                Being square with the IRS tells you nothing about your state.
                The two keep separate books, and your paycheck has to feed both.
              </p>
            </div>

            <p className="text-body text-graphite">
              If your federal return came out fine and it&rsquo;s only the
              state that wants money, start here. If you owe the IRS too, our
              guide on{' '}
              <Link href="/blog/why-do-i-owe-taxes" className={linkClass}>
                why you owe federal taxes and how to fix it
              </Link>{' '}
              covers that side.
            </p>
            <p className="mt-4 text-body text-graphite">
              It&rsquo;s a Saturday in April and Marcus &mdash; I&rsquo;ll call
              him Marcus, a video editor who lives in San Diego and works
              remotely for a studio in Dallas &mdash; has just finished his
              federal return. Small refund. He does a little fist pump at the
              kitchen table.
            </p>
            <p className="mt-4 text-body text-graphite">
              Then the software moves on to California, thinks for a moment,
              and asks him for several thousand dollars. His payroll system, it
              turns out, has believed all year that he lives in Texas.
            </p>
            <p className="mt-4 text-body text-graphite">
              Marcus didn&rsquo;t cheat and didn&rsquo;t mess up the form. He
              just never told the second tax collector he existed.
            </p>
            <p className="mt-4 text-body text-graphite">
              Below are the five reasons people end up owing their state,
              what to check for each, and an honest section on whether you need
              anyone&rsquo;s help to fix it. (Often you don&rsquo;t.)
            </p>
          </div>
        </Section>

        {/* BODY 1 */}
        <Section background="ivory" id="separate-track">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              State tax runs on its own track
            </h2>
            <p className="mt-4 text-body text-graphite">
              State income tax is a second, separate tax with its own rates,
              its own credits, its own withholding and its own return. The
              basic math is the same as federal: tax on the return, minus what
              was paid in during the year, equals your refund or your balance.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Different rates.</strong>{' '}
                A state can tax the same income at a very different rate from
                the IRS, or not at all.
              </li>
              <li>
                <strong className="text-aubergine">Different withholding.</strong>{' '}
                The amount taken from your pay for the state is set separately
                from the federal amount.
              </li>
              <li>
                <strong className="text-aubergine">Different deductions.</strong>{' '}
                A state can start from your federal income and then add things
                back or leave things out.
              </li>
              <li>
                <strong className="text-aubergine">Some states skip it entirely.</strong>{' '}
                The{' '}
                <SourceLink href="https://star.comptroller.texas.gov/view/9109L1132A13">
                  Texas Comptroller states that Texas does not have a personal
                  income tax
                </SourceLink>
                , which is why moving to or from Texas surprises so many people.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              Think of it as two separate tabs at two separate bars on the same
              street. Paying the first one in full doesn&rsquo;t settle the
              second, however nicely you explain it to the second bartender.
            </p>
          </div>
        </Section>

        {/* BODY 2 */}
        <Section background="cream" id="w4-is-federal-only">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Your W-4 does not set your state withholding
            </h2>
            <p className="mt-4 text-body text-graphite">
              This is the most common cause for people with a regular job. The
              Form W-4 you filled in on your first day controls federal
              withholding. In many states it doesn&rsquo;t control the state
              amount at all.
            </p>
            <p className="mt-4 text-body text-graphite">
              California is the clearest example. The state&rsquo;s{' '}
              <SourceLink href="https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de4.pdf">
                Form DE 4 instructions from the EDD
              </SourceLink>{' '}
              say that since January 1, 2020 the federal W-4 is used for
              federal withholding only, and that you must file a DE 4 for
              California withholding. If you never give your employer a DE 4,
              the employer must withhold as if you were Single with zero
              allowances.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. You never filled in the state form.
                </strong>{' '}
                The employer falls back on a default, and the default may not
                match your household at all.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. You updated your W-4 but not the state form.
                </strong>{' '}
                Married, had a baby, took a second job? Federal withholding
                knows. Your state may still think it&rsquo;s 2019.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. Two jobs, each withholding as if it were the only one.
                </strong>{' '}
                Same trap as federal: two employers each withhold for a smaller
                income than the one you actually earn together.
              </li>
            </ol>
            <p className="mt-8 text-body text-graphite">
              Fair warning: the state form is usually two pages of worksheets
              that look like they were designed to be filled in on a clipboard
              in 1987. It still takes less time than the conversation with your
              state next April.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/moving-boxes-empty-room.webp`}
              alt="Cardboard moving boxes of different sizes stacked and scattered across the concrete floor of an empty white room"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 3 */}
        <Section background="ivory" id="crossed-a-line">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              You moved, work remotely, or crossed a city line
            </h2>
            <p className="mt-4 text-body text-graphite">
              Payroll withholds for the state it has on file. If that
              isn&rsquo;t where you live, or you lived in two places during the
              year, the tax lands on your return instead of on your paycheck.
              This is Marcus&rsquo;s section.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">You work remotely for an out-of-state employer.</strong>{' '}
                Your home state generally still expects tax on your wages. If
                payroll is set up for the employer&rsquo;s state, or for a state
                with no income tax, nothing goes to yours.
              </li>
              <li>
                <strong className="text-aubergine">You moved during the year.</strong>{' '}
                You usually file a part-year resident return in each state, and
                the new state&rsquo;s withholding only starts once payroll knows
                your new address. Updating it is the job everyone means to do
                after the boxes are unpacked. The boxes are never fully
                unpacked.
              </li>
              <li>
                <strong className="text-aubergine">You live in one state and work in another.</strong>{' '}
                You may file in both. Your home state often gives a credit for
                tax paid to the other, but only if you claim it.
              </li>
              <li>
                <strong className="text-aubergine">Your city taxes income too.</strong>{' '}
                Some cities run their own income tax on top of the state.{' '}
                <SourceLink href="https://codelibrary.amlegal.com/codes/cleveland/latest/cleveland_oh/0-0-0-42427">
                  Cleveland&rsquo;s municipal income tax has been 2.5% since
                  2017
                </SourceLink>
                , and residents who pay another city&rsquo;s tax on the same
                income can claim a credit for it. If that credit or the city
                withholding is missing, the balance turns up later.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              Marcus&rsquo;s fix was one email to the studio&rsquo;s payroll
              team with his San Diego address and a completed DE 4. If you run
              a business in one of these places, our{' '}
              <Link href="/locations/san-diego" className={linkClass}>
                San Diego bookkeeping and tax page
              </Link>{' '}
              and{' '}
              <Link href="/locations/cleveland" className={linkClass}>
                Cleveland bookkeeping and tax page
              </Link>{' '}
              cover the local rules in more detail.
            </p>
          </div>
        </Section>

        {/* BODY 4 */}
        <Section background="cream" id="side-income">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Side income and 1099 work: no state withholding either
            </h2>
            <p className="mt-4 text-body text-graphite">
              When a client pays your invoice, nobody holds back federal tax,
              and nobody holds back state tax either. If you freelance, run a
              small business or have rental or investment income, your state
              generally expects you to pay during the year through estimated
              payments.
            </p>
            <p className="mt-4 text-body text-graphite">
              The{' '}
              <SourceLink href="https://www.ftb.ca.gov/pay/estimated-tax-payments.html">
                California Franchise Tax Board&rsquo;s estimated tax rules
              </SourceLink>{' '}
              show how a state can differ from the IRS:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The threshold is $500.</strong>{' '}
                You generally must make estimated payments if you expect to owe
                at least $500, or $250 if married or RDP filing separately.
              </li>
              <li>
                <strong className="text-aubergine">The safe amount is 90% or 100%.</strong>{' '}
                Pay at least the smaller of 90% of this year&rsquo;s tax or 100%
                of last year&rsquo;s, or 110% of last year&rsquo;s if your prior
                California AGI was over $150,000.
              </li>
              <li>
                <strong className="text-aubergine">The four payments are not equal.</strong>{' '}
                For 2026 they are 30% by April 15, 40% by June 15, 0% on
                September 15 and 30% by January 15, 2027. The FTB itself notes
                that California differs from federal here.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              Yes, the third payment is zero percent. It&rsquo;s the only tax
              deadline in the country where the correct amount to pay is
              nothing, and people still manage to worry about it.
            </p>
            <p className="mt-4 text-body text-graphite">
              If you&rsquo;re an owner taking draws rather than a paycheck, our
              guide on{' '}
              <Link href="/blog/how-to-pay-yourself-as-a-small-business-owner" className={linkClass}>
                how to pay yourself as a small business owner
              </Link>{' '}
              explains why a draw has no withholding, for the state or anyone
              else.
            </p>
          </div>
        </Section>

        {/* BODY 5 */}
        <Section background="ivory" id="state-rules-differ">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Your state does not copy your federal return
            </h2>
            <p className="mt-4 text-body text-graphite">
              Most states start from a figure on your federal return, then make
              their own adjustments. When a state refuses a deduction you took
              federally, your state taxable income goes up while your
              withholding stays where it was.
            </p>
            <p className="mt-4 text-body text-graphite">
              The best-known example is the health savings account. The{' '}
              <SourceLink href="https://www.ftb.ca.gov/tax-pros/law/legislation/2025-2026/AB781-032825.pdf">
                FTB&rsquo;s own bill analysis says California does not conform
                to the federal HSA deduction
              </SourceLink>
              , so HSA contributions that lowered your federal income can be
              added back on a California return.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Federal changes don&rsquo;t travel automatically.</strong>{' '}
                When Congress changes a deduction, each state decides
                separately whether to follow, and some take years or never do.
              </li>
              <li>
                <strong className="text-aubergine">Credits are state-specific.</strong>{' '}
                A federal credit that wiped out your federal bill may have no
                state version at all.
              </li>
              <li>
                <strong className="text-aubergine">Software can hide the difference.</strong>{' '}
                The adjustment often sits on a separate state schedule that you
                click straight past on your way to the total.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              It&rsquo;s a bit like a recipe that two kitchens both claim to
              follow. Same ingredients list, but one of them quietly leaves out
              the butter, and you only find out when you taste it.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/hand-addressing-envelopes-marble-table.webp`}
              alt="Overhead view of a hand writing on a brown envelope on a white marble table, with more envelopes and gold pencils around it"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 6 — BEFORE YOU DECIDE */}
        <Section background="cream" id="before-you-decide">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Before you decide: fix it yourself or get help
            </h2>
            <p className="mt-4 text-body text-graphite">
              Most state balances have one cause and one fix. Before you pay
              anyone, work out which of the five reasons above is yours. Here
              is what to weigh.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Who should not hire anyone.</strong>{' '}
                One W-2 job, one state, and you owe because the state form was
                never filled in? You don&rsquo;t need an accountant. Fill in
                your state&rsquo;s withholding form, hand it to payroll, and
                keep our fee.
              </li>
              <li>
                <strong className="text-aubergine">What moves the cost of help.</strong>{' '}
                The number of states and cities you file in, whether you have
                self-employment or 1099 income, whether you moved, and whether
                prior years are unfiled. Our{' '}
                <Link href="/pricing" className={linkClass}>
                  plans start at $299 a month
                </Link>
                ; we don&rsquo;t quote a price for your situation before we
                have seen it.
              </li>
              <li>
                <strong className="text-aubergine">Your options.</strong>{' '}
                Do it yourself with the state&rsquo;s own form and estimated
                tax worksheet, use tax software that handles multi-state
                returns, or have an accountant set up withholding and
                quarterly estimates for you.
              </li>
              <li>
                <strong className="text-aubergine">The deadlines.</strong>{' '}
                Your state return is usually due around the federal deadline,
                and state estimated payments follow their own calendar, as
                California&rsquo;s 30/40/0/30 schedule shows. Check your
                state&rsquo;s tax agency for exact dates.
              </li>
              <li>
                <strong className="text-aubergine">Questions to ask any firm.</strong>{' '}
                Do you file returns in all my states? Do you handle city income
                tax? Will you set up my state estimated payments, or just tell
                me the number? Who answers if the state sends a letter?
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              Where we&rsquo;re actually useful: business owners with income
              in more than one state, a city tax, or quarterly estimates to
              juggle. That&rsquo;s the core of our{' '}
              <Link href="/services" className={linkClass}>
                bookkeeping and tax services
              </Link>
              . Njock is an accountant, not a CPA, and if your situation needs
              CPA-level representation we&rsquo;ll tell you up front. We are,
              admittedly, the kind of people who find a 0% deadline
              interesting, so you may want to bring snacks to the call.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-repeating">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What owing your state every spring costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              A state balance doesn&rsquo;t fix itself. If the cause is a
              missing state form or a payroll address, it repeats every year,
              at roughly the same size, until somebody changes the setting.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Illustrative arithmetic: if Marcus owes $4,000 each April for
              three years, that&rsquo;s $12,000 he could have paid a little at
              a time from each paycheck instead of from savings. And once you
              owe more than the state&rsquo;s threshold with nothing paid in,
              estimated tax penalties and interest can be added on top.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              The tax itself was always owed. What hurts is paying it in one
              go. One form, filled in once, and Marcus&rsquo;s payroll finally
              stops believing he lives in Texas.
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
              href: '/blog/why-do-i-owe-taxes',
              eyebrow: 'Federal taxes',
              title: 'Why Do I Owe Taxes? The Real Reasons and How to Fix Them',
              blurb:
                'Withholding, 1099 income, self-employment tax and the IRS penalty rules.',
            },
            {
              href: '/blog/what-are-back-taxes',
              eyebrow: 'Behind on taxes',
              title: 'What Are Back Taxes? How They Grow and How to Fix Them',
              blurb:
                'Penalties, interest, payment plans and penalty relief, sourced to the IRS.',
            },
            {
              href: '/locations/dallas',
              eyebrow: 'Texas',
              title: 'Bookkeeping and Tax for Dallas Small Businesses',
              blurb:
                'No state income tax, but franchise tax and sales tax still apply.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Owe more than one tax collector? Let&rsquo;s sort out which is which.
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
