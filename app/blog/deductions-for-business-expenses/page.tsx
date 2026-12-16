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

const SLUG = 'deductions-for-business-expenses';
const TITLE = 'Deductions for Business Expenses: How and When They Count';
const DESCRIPTION =
  'Deductions for business expenses, explained: what qualifies, what never does, when to spread a cost over years, which year it lands in, and where it goes in 2026.';
const PUBLISHED = '2026-12-16';
const MODIFIED = '2026-12-16';
const HERO = `/blog/${SLUG}/hero-accordion-file-box-desk.webp`;
const HERO_ALT =
  'Overhead view of an open pale-blue accordion file box full of papers, sitting on a light wooden desk';

const TOC = [
  { id: 'what-qualifies', label: 'Which expenses qualify as business deductions' },
  { id: 'not-deductible', label: 'Business expenses you still can’t deduct' },
  { id: 'now-or-later', label: 'Deduct it now or spread it over years' },
  { id: 'which-year', label: 'Which year the deduction lands in' },
  { id: 'where-it-goes', label: 'Where business expenses go on your return' },
  { id: 'before-you-decide', label: 'Before you decide: sort it yourself or get help' },
  { id: 'one-big-pile', label: 'What one big pile of receipts costs' },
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
        height: 1068,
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
    q: 'What qualifies as a deductible business expense?',
    a: 'A business expense is deductible when it is both ordinary and necessary for your trade. Ordinary means common and accepted in your field; necessary means helpful and appropriate for your business. If an expense is partly personal, only the business part is deductible.',
  },
  {
    q: 'What business expenses are not deductible?',
    a: 'IRS Publication 334 lists bribes and kickbacks, charitable contributions, club dues, entertainment, improvements to property, lobbying, fines paid to a government agency for breaking the law, personal and family expenses, and political contributions. Improvements are not lost; they are depreciated over time instead.',
  },
  {
    q: 'Can I deduct a large purchase all in one year?',
    a: 'Often, yes. Items up to $2,500 per invoice or item can be deducted at once under the de minimis safe harbor election. Larger equipment can usually be expensed with the Section 179 deduction, which for 2026 allows up to $2,560,000. Otherwise the cost is depreciated over its useful life.',
  },
  {
    q: 'Can I deduct business start-up costs?',
    a: 'Yes, partly. In the year your business begins you can elect to deduct up to $5,000 of start-up costs. That $5,000 shrinks by the amount your total start-up costs exceed $50,000, and the rest is amortized over 180 months from the month the business began.',
  },
  {
    q: 'When do I deduct an expense I paid in advance?',
    a: 'Only in the year it applies to. IRS Publication 334 gives the example of a $1,000 one-year insurance policy starting July 1: a calendar-year, cash-method taxpayer deducts $500 this year and $500 next year, even though it was all paid this year.',
  },
  {
    q: 'Is a parking ticket a deductible business expense?',
    a: 'No. Penalties and fines paid to a government agency because you broke the law are not deductible, even if you got the ticket on a business errand. Penalties you pay a customer for late performance of a contract are a different matter and are generally deductible.',
  },
  {
    q: 'Where do business expenses go on a tax return?',
    a: 'Sole proprietors and single-member LLCs report them on Schedule C (Form 1040), in Part II, line by line: insurance on line 15, legal and professional fees on line 17, supplies on line 22, depreciation and Section 179 on line 13. Anything without its own line is listed in Part V and carried to line 27b.',
  },
  {
    q: 'Are business meals still deductible in 2026?',
    a: 'Generally yes, at 50% of the allowable cost. Starting with expenses paid or incurred after 2025, an employer, including a sole proprietor, can no longer deduct meals provided to employees at an employer-operated eating facility or for the employer’s convenience, according to the 2026 Schedule C instructions.',
  },
];

const CANONICAL_URL = `https://njaccountstax.com/blog/${SLUG}`;
const IMAGE_URL = `https://njaccountstax.com${HERO}`;

const linkClass =
  'border-b-[1.5px] border-aubergine pb-0.5 font-medium text-aubergine hover:border-persimmon hover:text-persimmon';

// Inline citation to an authoritative external source. Opens in a new tab and
// drops the referrer/opener for safety.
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
              <time dateTime={PUBLISHED}>December 16, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 16, 2026</time>
              </span>
              <span aria-hidden>·</span>
              <span>10 min read</span>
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
                <strong>Short answer:</strong> Deductions for business expenses
                let you subtract ordinary and necessary business costs from
                your income before tax is figured. Most everyday costs are
                deducted in the year they apply to. Equipment and start-up
                costs may have to be spread over several years, and some
                business costs, like government fines, are never deductible.
              </p>
              <p className="mt-4 text-body text-graphite">
                Whether an expense counts is one question. When it counts, and
                where it goes on the return, are two more.
              </p>
            </div>

            <p className="mb-10 text-body text-graphite">
              If you want the full list of what to deduct rather than how it
              works, start with our guide to{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                small business tax deductions that hold up
              </Link>
              .
            </p>

            <p className="text-body text-graphite">
              It&rsquo;s the last week of December and Dara &mdash; I&rsquo;ll
              call her Dara &mdash; runs a twelve-seat caf&eacute; and is
              sitting at a back table after closing with a laptop, a cold
              cortado and an accordion file she bought in January with the
              best of intentions. Every pocket is labelled. Every receipt is in
              the front pocket.
            </p>
            <p className="mt-4 text-body text-graphite">
              In it: a $1,900 coffee grinder, a year of insurance she paid in
              October, a parking ticket from a supply run, a raffle donation to
              the school down the road, and the paint and permits from before
              she opened. Her plan is to type the total into &ldquo;business
              expenses&rdquo; and go home.
            </p>
            <p className="mt-4 text-body text-graphite">
              She isn&rsquo;t careless. She&rsquo;s just never been told that
              every receipt has to answer three questions, not one.
            </p>
            <p className="mt-4 text-body text-graphite">
              Here they are, one by one, with Dara&rsquo;s receipts as the
              examples and every rule sourced to the IRS.
            </p>
          </div>
        </Section>

        {/* BODY 1 */}
        <Section background="ivory" id="what-qualifies">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Which expenses qualify as business deductions
            </h2>
            <p className="mt-4 text-body text-graphite">
              An expense qualifies when it is both ordinary and necessary for
              your business. The{' '}
              <SourceLink href="https://www.irs.gov/publications/p334">
                IRS Tax Guide for Small Business (Publication 334)
              </SourceLink>{' '}
              defines ordinary as common and accepted in your field, and
              necessary as helpful and appropriate for your business.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">It doesn&rsquo;t have to be essential.</strong>{' '}
                The IRS says an expense does not have to be indispensable to
                be necessary. A caf&eacute; can run without a second grinder.
                It can still deduct one.
              </li>
              <li>
                <strong className="text-aubergine">It has to be common in your trade.</strong>{' '}
                Milk, cups and an espresso machine are ordinary for Dara. A
                jet ski is not, however hard she argues it attracts customers.
              </li>
              <li>
                <strong className="text-aubergine">Mixed use gets split.</strong>{' '}
                If an expense is partly business and partly personal, you
                separate the two and deduct only the business part. Her phone
                takes supplier orders and also plays cooking videos at 1am. Only
                one of those is on the return.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The bar is lower than most people think and higher than most
              people hope. Think of it like a dress code that says &ldquo;smart
              casual&rdquo;: almost anything sensible gets in, and the people
              who get turned away always knew it.
            </p>
          </div>
        </Section>

        {/* BODY 2 */}
        <Section background="cream" id="not-deductible">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Business expenses you still can&rsquo;t deduct
            </h2>
            <p className="mt-4 text-body text-graphite">
              Some costs are genuinely for the business and still can&rsquo;t
              be deducted as business expenses. Publication 334 lists them,
              and two of Dara&rsquo;s receipts are on it.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Government fines.</strong>{' '}
                Penalties and fines paid to a government agency because you
                broke the law are out, even if the parking ticket happened on
                a supply run. A penalty you pay a customer for late delivery
                under a contract, by contrast, is on the deductible list.
              </li>
              <li>
                <strong className="text-aubergine">Charitable contributions.</strong>{' '}
                The school raffle donation is not a business expense for a sole
                proprietor. It may still count as a personal charitable
                deduction; it just goes somewhere else.
              </li>
              <li>
                <strong className="text-aubergine">Entertainment and club dues.</strong>{' '}
                Tickets, golf and membership dues to business, social or
                athletic clubs are not deductible. Business meals are a
                separate rule, covered in our{' '}
                <Link href="/blog/business-meal-deduction" className={linkClass}>
                  business meal deduction guide
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">Political contributions and lobbying.</strong>{' '}
                Neither is deductible.
              </li>
              <li>
                <strong className="text-aubergine">Improvements.</strong>{' '}
                Betterments, restorations or work that adapts property to a
                new use can&rsquo;t be deducted as a current expense. They are
                not lost; they are depreciated, which is the next question.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The pattern is easy to remember. The IRS is fairly relaxed about
              you letting a customer down. It is not relaxed about you letting
              the city down.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/cafe-counter-grinder-tools.webp`}
              alt="A small cafe counter with a coffee grinder, a white canister and espresso tools, with plants on a lit shelf behind"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 3 */}
        <Section background="ivory" id="now-or-later">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Deduct it now or spread it over years
            </h2>
            <p className="mt-4 text-body text-graphite">
              Everyday costs are deducted in full in the year they apply to.
              Things that last longer than the year, and the costs of getting
              a business started, are normally spread out, though several
              rules let small businesses deduct them sooner.
            </p>
            <p className="mt-4 text-body text-graphite">
              Think of it as the difference between a sandwich and a fridge.
              The sandwich is used up this year. The fridge keeps working for
              years, so the tax code wants its cost spread across those years
              unless a rule says otherwise.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The $2,500 rule.</strong>{' '}
                Under the de minimis safe harbor election, items up to $2,500
                per invoice or item can be deducted at once. Dara&rsquo;s $1,900
                grinder fits, if she makes the election with her return.
              </li>
              <li>
                <strong className="text-aubergine">Section 179.</strong>{' '}
                Larger equipment can usually be expensed in the year it is
                placed in service. Per the{' '}
                <SourceLink href="https://www.irs.gov/instructions/i1040sc">
                  2026 Instructions for Schedule C
                </SourceLink>
                , the maximum for 2026 is $2,560,000, reduced once equipment
                placed in service passes $4,090,000. Few caf&eacute;s are in
                danger.
              </li>
              <li>
                <strong className="text-aubergine">Depreciation.</strong>{' '}
                Anything not expensed is depreciated over its useful life,
                including improvements to property.
              </li>
              <li>
                <strong className="text-aubergine">Start-up costs.</strong>{' '}
                In the year the business begins, you can elect to deduct up to
                $5,000 of start-up costs. The $5,000 shrinks by however much
                your total start-up costs exceed $50,000, and the rest is
                amortized over 180 months from the month you opened. Dara&rsquo;s
                pre-opening paint and permits belonged in the year she opened,
                not this one.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A fair amount of tax planning is just deciding which pocket of
              the accordion file a receipt lives in. It sounds dull. It is
              dull. It is also where the money is.
            </p>
          </div>
        </Section>

        {/* BODY 4 */}
        <Section background="cream" id="which-year">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Which year the deduction lands in
            </h2>
            <p className="mt-4 text-body text-graphite">
              On the cash method you generally deduct an expense in the year
              you pay it; on the accrual method, in the year you incur it.
              Either way, you can&rsquo;t deduct something paid in advance
              until the year it actually applies to.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Prepaid expenses get split.</strong>{' '}
                Publication 334&rsquo;s own example: a calendar-year, cash-method
                business pays $1,000 for a one-year insurance policy starting
                July 1. It deducts $500 this year and $500 next year. Dara paid
                for a year starting October 1, so only three months of it
                belong on this year&rsquo;s return.
              </li>
              <li>
                <strong className="text-aubergine">Multi-year contracts too.</strong>{' '}
                Pay three years of premiums at once and you still deduct one
                year at a time.
              </li>
              <li>
                <strong className="text-aubergine">Accrual works the other way round.</strong>{' '}
                An accrual-method business that receives supplies and the bill
                in December, then pays in January, deducts them in December&rsquo;s
                year. Our guide to the{' '}
                <Link
                  href="/blog/difference-between-cash-and-accrual-accounting"
                  className={linkClass}
                >
                  difference between cash and accrual accounting
                </Link>{' '}
                explains which method you are probably on.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Paying next year&rsquo;s bills in December feels like getting
              ahead. To the IRS, it is paying for a meal you will eat next
              year: you can do it, you just can&rsquo;t claim you are full.
            </p>
          </div>
        </Section>

        {/* BODY 5 */}
        <Section background="ivory" id="where-it-goes">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Where business expenses go on your return
            </h2>
            <p className="mt-4 text-body text-graphite">
              Sole proprietors and single-member LLCs report business expenses
              on Schedule C (Form 1040), Part II, each on its own line.
              Partnerships, S corporations and C corporations deduct them on
              their own returns: Forms 1065, 1120-S and 1120.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Line 13:</strong>{' '}
                depreciation and the Section 179 deduction, with Form 4562.
              </li>
              <li>
                <strong className="text-aubergine">Line 15:</strong>{' '}
                business insurance premiums.
              </li>
              <li>
                <strong className="text-aubergine">Line 17:</strong>{' '}
                legal and professional services, including accountants&rsquo;
                fees directly related to running the business.
              </li>
              <li>
                <strong className="text-aubergine">Line 22:</strong>{' '}
                supplies, generally to the extent you actually used them in the
                year.
              </li>
              <li>
                <strong className="text-aubergine">Part V, carried to line 27b:</strong>{' '}
                ordinary and necessary expenses with no line of their own,
                each listed by type and amount, plus start-up costs and
                amortization.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              One thing worth knowing: the IRS discontinued Publication 535,
              Business Expenses, after its 2022 revision, and points readers
              to its{' '}
              <SourceLink href="https://www.irs.gov/forms-pubs/guide-to-business-expense-resources">
                guide to business expense resources
              </SourceLink>{' '}
              instead. Plenty of websites still send people to Publication 535.
              It is a bit like getting directions to a shop that closed.
            </p>
            <p className="mt-4 text-body text-graphite">
              And yes, our own fee goes on line 17. We looked it up before we
              wrote this sentence, which is the most accountant thing we have
              done all week.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/hourglass-sunlit-table.webp`}
              alt="A sand timer on a dark wooden table, with stripes of morning sunlight falling across the wood"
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
              Before you decide: sort it yourself or get help
            </h2>
            <p className="mt-4 text-body text-graphite">
              Many owners can deduct their own business expenses with good
              software and a receipt habit. Help starts to pay for itself when
              you buy equipment, prepay bills, are in your first year, or have
              more expenses than you can sort in an evening.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Who doesn&rsquo;t need us.</strong>{' '}
                A one-person, cash-method business with a few dozen expenses a
                year, no equipment and no employees can usually handle this
                with tax software. We would rather tell you that than sell you
                a plan.
              </li>
              <li>
                <strong className="text-aubergine">Who usually benefits.</strong>{' '}
                Businesses with equipment, a vehicle, start-up costs, employees,
                inventory or contractors. From 2026 the reporting threshold for
                certain contractor payments on Forms 1099 rose from $600 to
                $2,000, one more thing to track. The self-employed list is in{' '}
                <Link href="/blog/self-employed-tax-deductible-items" className={linkClass}>
                  self employed tax deductible items
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">What it costs.</strong>{' '}
                NJ&rsquo;s monthly plans are $299 Essential, $549 Growth and
                $949 Full-Service, with bookkeeping and tax prep in one flat
                fee; details on our{' '}
                <Link href="/pricing" className={linkClass}>
                  pricing page
                </Link>
                . Njock is an accountant, not a CPA. If you need CPA-level
                representation, we will say so and bring one in or refer you.
              </li>
              <li>
                <strong className="text-aubergine">The risk of guessing.</strong>{' '}
                A deduction taken in the wrong year, or one you can&rsquo;t
                back with a record and a business purpose, can be disallowed.
                The tax comes back, usually with interest.
              </li>
              <li>
                <strong className="text-aubergine">Questions to ask any firm.</strong>{' '}
                Will you make the de minimis election for me each year? Which
                accounting method am I on? Who categorizes my expenses, and how
                often? What does the fee include? Our answers are on the{' '}
                <Link href="/services" className={linkClass}>
                  services page
                </Link>
                .
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Hiring help to sort deductions you could sort yourself is like
              paying someone to fold your laundry. Perfectly reasonable, if
              the laundry is taking over the house.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="one-big-pile">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What one big pile of receipts costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Typing everything into one &ldquo;business expenses&rdquo; total
              feels efficient. In Dara&rsquo;s file it would have deducted a
              parking ticket that isn&rsquo;t deductible, a donation that
              belongs elsewhere, nine months of insurance that belongs to next
              year, and pre-opening costs that belonged to the year she opened.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              None of that is fraud. All of it is the kind of thing that gets
              adjusted later, with interest, usually at the least convenient
              moment of the year.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Dara used the pockets this time. The grinder went in the front,
              deducted in full. The accordion file, for the record, cost $14.
              Also deductible. Also the best $14 she spent all year.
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
              href: '/blog/small-business-tax-deductions',
              eyebrow: 'Deductions',
              title: 'Small Business Tax Deductions That Hold Up in 2026',
              blurb: 'The business deductions that survive a question from the IRS, and the records behind each one.',
            },
            {
              href: '/blog/what-are-write-offs',
              eyebrow: 'Write-offs',
              title: 'What Are Write Offs? A Plain Guide With Real Math',
              blurb: 'What a write-off is really worth, worked out for an employee and a self-employed owner.',
            },
            {
              href: '/blog/self-employed-tax-deductible-items',
              eyebrow: 'Self-employed',
              title: 'Self Employed Tax Deductible Items: The 2026 List',
              blurb: 'Schedule C expenses plus the deductions only the self-employed get.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Want every receipt in the right pocket?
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
