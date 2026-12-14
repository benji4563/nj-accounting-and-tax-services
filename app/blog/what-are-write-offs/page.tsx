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

const SLUG = 'what-are-write-offs';
const TITLE = 'What Are Write Offs? A Plain Guide With Real Math';
const DESCRIPTION =
  'What are write offs? Costs you subtract from income before tax is figured. What one really saves, examples, write-offs vs credits, and the unpaid-invoice trap.';
const PUBLISHED = '2026-12-14';
const MODIFIED = '2026-12-14';
const HERO = `/blog/${SLUG}/hero-cash-receipts-calculator-desk.webp`;
const HERO_ALT =
  'Overhead view of a wooden desk with dollar bills, orange and white receipts, a blue calculator and an open notebook, as someone counts cash';

const TOC = [
  { id: 'two-meanings', label: 'Two meanings of write-off' },
  { id: 'how-it-saves', label: 'How a tax write-off actually saves you money' },
  { id: 'examples', label: 'Examples of common write-offs' },
  { id: 'write-off-vs-credit', label: 'Write-off vs deduction vs credit' },
  { id: 'unpaid-invoices', label: 'Can you write off an unpaid invoice?' },
  { id: 'before-you-decide', label: 'Before you decide: claim it yourself or get help' },
  { id: 'its-a-write-off', label: 'The most expensive sentence in small business' },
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
        width: 2560,
        height: 1440,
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
    q: 'What do you mean by "write off"?',
    a: 'In tax, a write-off is an expense or deduction you subtract from your income before tax is figured, so you are taxed on less. In bookkeeping, writing something off means removing an amount you will never collect or recover, such as an unpaid invoice or damaged stock, from your books.',
  },
  {
    q: 'Does a write-off mean it is free?',
    a: 'No. A write-off lowers the income your tax is figured on, so it saves you your tax rate times the cost, not the whole cost. A self-employed person in the 22% federal bracket saves roughly a third of a business expense in federal income and self-employment tax and still pays the rest.',
  },
  {
    q: 'Do you get money back from write-offs?',
    a: 'Only indirectly. A write-off reduces your taxable income, which lowers the tax you owe. If you already paid more than that lower amount through withholding or estimated payments, the difference comes back as a refund. The write-off itself is not paid out to you.',
  },
  {
    q: 'What are examples of write-offs?',
    a: 'For a business: supplies, software, advertising, business mileage, a qualifying home office, half of business meals, business insurance and professional fees. For individuals who itemize: mortgage interest, state and local taxes up to a cap, charitable gifts and medical costs above 7.5% of adjusted gross income.',
  },
  {
    q: 'Is a write-off the same as a tax deduction?',
    a: 'Yes, in everyday speech. "Write-off" is the informal name for a deduction or a deductible business expense. It is different from a tax credit, which comes off your tax bill dollar for dollar rather than off your income.',
  },
  {
    q: 'Can an employee have write-offs?',
    a: 'Employees can take the standard deduction or itemize, and some personal deductions apply whatever your job. Most of what people call write-offs, such as supplies, mileage and a home office, are business expenses that belong on a self-employed person\'s Schedule C.',
  },
  {
    q: 'Can I write off an invoice a customer never paid?',
    a: 'It depends on your accounting method. If you use the cash method, the unpaid amount was never counted as income, so the IRS generally does not allow a bad debt deduction for it. If you use the accrual method and already reported the income, a business bad debt can be deducted on Schedule C once it becomes worthless.',
  },
  {
    q: 'How much does a $1,000 write-off save?',
    a: 'It depends on your tax rate. For an employee who itemizes in the 22% bracket, about $220 in federal income tax. For a self-employed person in the 22% bracket, roughly $345 in federal income and self-employment tax, before state tax and the qualified business income deduction.',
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
              <time dateTime={PUBLISHED}>December 14, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 14, 2026</time>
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
                <strong>Short answer:</strong> Write offs are expenses you
                subtract from your income before tax is figured, so you pay
                tax on less. A write-off is not free: a $1,000 business expense
                saves roughly your tax rate times $1,000, not $1,000. In
                bookkeeping, a write-off also means removing a debt or asset
                you will never recover from your books.
              </p>
              <p className="mt-4 text-body text-graphite">
                Every write-off needs a real purpose and a record. A purchase
                does not become cheaper because it is deductible; it becomes
                slightly less expensive.
              </p>
            </div>

            <p className="mb-10 text-body text-graphite">
              If you already know what a write-off is and want the full list,
              go straight to our guide to{' '}
              <Link href="/blog/what-can-i-write-off-on-my-taxes" className={linkClass}>
                what you can write off on your taxes
              </Link>
              .
            </p>

            <p className="text-body text-graphite">
              It&rsquo;s a Saturday afternoon and Teo &mdash; I&rsquo;ll call
              him Teo &mdash; runs a mobile dog-grooming van and is standing in
              an appliance store, holding a $1,200 espresso machine like a
              newborn. The salesperson hasn&rsquo;t said a word. Teo has
              already said it for both of them: &ldquo;It&rsquo;s fine.
              It&rsquo;s a write-off.&rdquo;
            </p>
            <p className="mt-4 text-body text-graphite">
              He isn&rsquo;t reckless. He just heard the phrase a hundred times
              and nobody ever showed him the math.
            </p>
            <p className="mt-4 text-body text-graphite">
              Here is the math, and everything around it: the two things
              &ldquo;write-off&rdquo; can mean, what one is actually worth,
              real examples, how it differs from a credit, what happens to the
              invoice a customer never paid, and when it is worth paying
              someone to handle it. Every rule below is sourced to the IRS.
            </p>
          </div>
        </Section>

        {/* BODY 1 */}
        <Section background="ivory" id="two-meanings">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Two meanings of write-off
            </h2>
            <p className="mt-4 text-body text-graphite">
              &ldquo;Write-off&rdquo; means two related things: a tax write-off,
              which lowers the income you pay tax on, and a bookkeeping
              write-off, which removes something you will never collect or
              recover from your books. Most confusion comes from mixing them.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The tax write-off.</strong>{' '}
                A deduction or deductible business expense. You subtract it
                from your income on your return, and tax is figured on what is
                left. This is what people mean in the appliance store.
              </li>
              <li>
                <strong className="text-aubergine">The bookkeeping write-off.</strong>{' '}
                An entry in your books that admits a loss: an invoice that will
                never be paid, inventory that spoiled, a laptop that went for a
                swim. It makes your records honest. Whether it also lowers your
                tax depends on the rules covered further down.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Think of the tax version as a discount on the tax, and the
              bookkeeping version as finally admitting the gym membership is
              not getting used. Both are useful. Only one of them is a
              shopping strategy, and even that one is a weak one.
            </p>
          </div>
        </Section>

        {/* BODY 2 */}
        <Section background="cream" id="how-it-saves">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How a tax write-off actually saves you money
            </h2>
            <p className="mt-4 text-body text-graphite">
              A write-off saves you the tax you would have paid on that money,
              which is your tax rate times the cost. The IRS describes
              deductions as amounts that{' '}
              <SourceLink href="https://www.irs.gov/credits-deductions-for-individuals">
                reduce the amount of income you pay tax on
              </SourceLink>
              , not amounts it hands back to you.
            </p>
            <p className="mt-4 text-body text-graphite">
              Here is an illustrative $1,000 expense, worked out loud:
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. An employee who itemizes, in the 22% bracket, saves about
                  $220.
                </strong>{' '}
                $1,000 less income times 22% is $220 less federal income tax.
                The other $780 is still spent.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. A self-employed person in the 22% bracket saves about $345.
                </strong>{' '}
                A business expense also lowers self-employment tax, which is
                15.3% on 92.35% of net earnings, per{' '}
                <SourceLink href="https://www.irs.gov/taxtopics/tc554">
                  IRS Topic 554
                </SourceLink>
                . That is about $141. Income tax on what remains after the
                half-SE-tax adjustment is about $204. Together, roughly $345.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. Someone who takes the standard deduction and has no
                  business saves nothing.
                </strong>{' '}
                A personal itemized expense only helps if your itemized total
                beats the standard deduction. For most households it
                doesn&rsquo;t.
              </li>
            </ol>
            <p className="mt-6 text-body text-graphite">
              So the espresso machine, even if it qualified, would cost Teo
              about $785 instead of $1,200. That is a discount. It is not a
              gift. It is roughly the same deal as a store coupon that only
              works on things you were going to buy anyway.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/pink-calculator-receipts-pile.webp`}
              alt="Close-up of hands pressing keys on a pink calculator over a pile of white and orange paper receipts and a pencil"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 3 */}
        <Section background="ivory" id="examples">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Examples of common write-offs
            </h2>
            <p className="mt-4 text-body text-graphite">
              The most common write-offs are ordinary and necessary business
              expenses, the test in the{' '}
              <SourceLink href="https://www.irs.gov/publications/p334">
                IRS Tax Guide for Small Business (Publication 334)
              </SourceLink>
              . Ordinary means common in your trade; necessary means helpful
              and appropriate for it.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Supplies and tools.</strong>{' '}
                For Teo, clippers, shampoo, towels and the dryer that sounds
                like a small aircraft.
              </li>
              <li>
                <strong className="text-aubergine">Vehicle costs.</strong>{' '}
                Business mileage or actual expenses for a work vehicle. Our
                guide to{' '}
                <Link href="/blog/can-i-write-off-my-car-for-business" className={linkClass}>
                  writing off your car for business
                </Link>{' '}
                covers both methods.
              </li>
              <li>
                <strong className="text-aubergine">Software, phone and internet.</strong>{' '}
                The business share of each.
              </li>
              <li>
                <strong className="text-aubergine">Advertising.</strong>{' '}
                Ads, a website, business cards, the magnet on the van door.
              </li>
              <li>
                <strong className="text-aubergine">Insurance and professional fees.</strong>{' '}
                Liability insurance, licenses, and bookkeeping or tax help for
                the business.
              </li>
              <li>
                <strong className="text-aubergine">Half of business meals.</strong>{' '}
                Generally 50%, with conditions.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              For people without a business, the write-offs are mostly the
              standard deduction or itemized deductions such as mortgage
              interest and charitable gifts. We cover those, with 2026 figures,
              in{' '}
              <Link href="/blog/what-can-i-write-off-on-my-taxes" className={linkClass}>
                what you can write off on your taxes
              </Link>
              , and the business side in full in{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                small business tax deductions that hold up
              </Link>
              .
            </p>
            <p className="mt-4 text-body text-graphite">
              The espresso machine, for the record, is not on this list.
              Nobody&rsquo;s dog has ever asked for a flat white.
            </p>
          </div>
        </Section>

        {/* BODY 4 */}
        <Section background="cream" id="write-off-vs-credit">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Write-off vs deduction vs credit
            </h2>
            <p className="mt-4 text-body text-graphite">
              A write-off and a deduction are the same thing in everyday
              speech; a tax credit is different and usually worth more, because
              it comes off your tax bill dollar for dollar instead of off your
              income.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">A $1,000 deduction</strong>{' '}
                in the 22% bracket lowers federal income tax by about $220.
              </li>
              <li>
                <strong className="text-aubergine">A $1,000 credit</strong>{' '}
                lowers the tax itself by $1,000. Some credits are refundable,
                which means they can produce a refund even if they exceed the
                tax you owe.
              </li>
              <li>
                <strong className="text-aubergine">The standard deduction</strong>{' '}
                is a flat deduction almost everyone gets without receipts. It
                is the bar your itemized deductions have to clear before they
                do anything.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              If someone at a party offers you a write-off or a credit of the
              same size, take the credit. Then ask why people at your parties
              are handing out tax benefits.
            </p>
          </div>
        </Section>

        {/* BODY 5 */}
        <Section background="ivory" id="unpaid-invoices">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Can you write off an unpaid invoice?
            </h2>
            <p className="mt-4 text-body text-graphite">
              Usually only if you already counted it as income. Under{' '}
              <SourceLink href="https://www.irs.gov/taxtopics/tc453">
                IRS Topic 453, the bad debt deduction
              </SourceLink>
              , a cash-method taxpayer generally can&rsquo;t deduct unpaid
              fees, because that money was never included in income in the
              first place.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Cash method.</strong>{' '}
                You report income when you are paid. An unpaid invoice was
                never taxed, so there is nothing to take back. You still write
                it off in your books so your receivables are honest. Our guide
                to{' '}
                <Link href="/blog/cash-basis-accounting" className={linkClass}>
                  cash basis accounting
                </Link>{' '}
                explains the method.
              </li>
              <li>
                <strong className="text-aubergine">Accrual method.</strong>{' '}
                You report income when you invoice. If the customer never pays,
                that income was taxed without arriving, and a business bad debt
                can be deducted on Schedule C once it becomes worthless.
              </li>
              <li>
                <strong className="text-aubergine">What &ldquo;worthless&rdquo; takes.</strong>{' '}
                The IRS expects you to show you took reasonable steps to
                collect. You don&rsquo;t need to go to court if a judgment
                would be uncollectible, and you take the deduction in the year
                the debt becomes worthless.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              On the cash method, the client who ghosted you cost you the work,
              not the tax. Small comfort, but it is the comfort available.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/hand-pen-filling-form.webp`}
              alt="Close-up of a hand holding a white pen and filling in a printed form on a clipboard resting on a wooden table"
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
              Before you decide: claim it yourself or get help
            </h2>
            <p className="mt-4 text-body text-graphite">
              Most people can understand and claim their own write-offs. What
              decides whether help pays for itself is how many business
              expenses you have, how many are partly personal, and whether
              your records exist before April.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Who doesn&rsquo;t need us.</strong>{' '}
                If you have a W-2 job, no business, and take the standard
                deduction, there is little to write off and tax software will
                handle it. We would rather say that than sell you a plan.
              </li>
              <li>
                <strong className="text-aubergine">Who usually benefits from help.</strong>{' '}
                Self-employed people with a vehicle, a home office, unpaid
                invoices, inventory or contractors, and anyone whose books are
                months behind. The self-employed list is in{' '}
                <Link href="/blog/self-employed-tax-deductible-items" className={linkClass}>
                  self employed tax deductible items
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">What it costs.</strong>{' '}
                NJ&rsquo;s monthly plans are $299 Essential, $549 Growth and
                $949 Full-Service, with bookkeeping and tax prep in a flat fee;
                the details are on our{' '}
                <Link href="/pricing" className={linkClass}>
                  pricing page
                </Link>
                . Njock is an accountant, not a CPA; if you need CPA-level
                representation before the IRS, we will say so and bring in or
                refer you to one.
              </li>
              <li>
                <strong className="text-aubergine">The risk of doing it wrong.</strong>{' '}
                A write-off you can&rsquo;t support with a receipt, a log or a
                business purpose can be disallowed. The tax comes back, usually
                with interest.
              </li>
              <li>
                <strong className="text-aubergine">Questions to ask any firm.</strong>{' '}
                Which accounting method will you use for me? What is included
                in the fee? Who does my books? How fast do you answer? You can
                see our answers on the{' '}
                <Link href="/services" className={linkClass}>
                  services page
                </Link>
                .
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Our fees are themselves a business expense for you. We are, in
              the most literal sense, a write-off. We try to be the useful kind.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="its-a-write-off">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              The most expensive sentence in small business
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              &ldquo;It&rsquo;s a write-off&rdquo; is how good businesses talk
              themselves into spending. Spend $1,000 you didn&rsquo;t need to
              spend, and in the self-employed 22% example above you save about
              $345 in federal tax. You are still $655 poorer than if you had
              kept the money.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Do that ten times a year and the &ldquo;savings&rdquo; cost you
              about $6,550. The figures leave out state tax and the qualified
              business income deduction, which would move them a little. They
              would not change the direction.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Teo put the espresso machine back. He bought new clippers instead,
              which really are a write-off, and a coffee from the place next
              door, which really isn&rsquo;t.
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
              href: '/blog/what-can-i-write-off-on-my-taxes',
              eyebrow: 'Write-offs',
              title: 'What Can I Write Off on My Taxes? A Plain 2026 Guide',
              blurb: 'The 2026 standard deduction, itemizing, and the new deductions you get without itemizing.',
            },
            {
              href: '/blog/small-business-tax-deductions',
              eyebrow: 'Deductions',
              title: 'Small Business Tax Deductions That Hold Up in 2026',
              blurb: 'The business deductions that survive a question from the IRS, and the records behind each one.',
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
              Want the write-offs without the guesswork?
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
