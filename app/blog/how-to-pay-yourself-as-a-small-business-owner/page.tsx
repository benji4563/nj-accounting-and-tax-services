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

const SLUG = 'how-to-pay-yourself-as-a-small-business-owner';
const TITLE = 'How to Pay Yourself as a Small Business Owner';
const DESCRIPTION =
  'How to pay yourself as a small business owner: owner draws, partner payments, S corp salary vs distributions, the taxes on each, and how much to take out.';
const PUBLISHED = '2026-11-23';
const MODIFIED = '2026-11-23';
const HERO = `/blog/${SLUG}/hero-calculator-cash-budget-notebook.webp`;

const TOC = [
  { id: 'structure-decides', label: 'Your business structure decides how you get paid' },
  { id: 'sole-proprietor', label: 'Sole proprietors and single-member LLCs: the owner’s draw' },
  { id: 'partners', label: 'Partners and multi-member LLCs: guaranteed payments and distributions' },
  { id: 's-corporation', label: 'S corporations: a reasonable salary, then distributions' },
  { id: 'how-much', label: 'How much to pay yourself, and how often' },
  { id: 'records', label: 'Keeping it clean: the account, the record and the tax set-aside' },
  { id: 'cost-of-winging-it', label: 'What paying yourself at random actually costs' },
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
        alt: 'A black calculator, a fan of dollar bills, a few coins and a spiral notebook with a handwritten monthly budget on a grey desk',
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
    q: 'How do I pay myself as a sole proprietor?',
    a: "As a sole proprietor or single-member LLC, you pay yourself with an owner's draw: you transfer money from the business account to your personal account. A draw is not a business expense and is not a paycheck. You are taxed on the business's profit, whether you draw it out or not, and you pay self-employment tax and income tax on that profit.",
  },
  {
    q: 'Is an owner’s draw taxable?',
    a: "The draw itself is not what is taxed. A sole proprietor is taxed on the business's net profit for the year. If the business earned $80,000 of profit and you drew only $50,000, you still owe tax on the $80,000.",
  },
  {
    q: 'Can I pay myself a salary from my LLC?',
    a: "A single-member LLC taxed as a sole proprietorship cannot put its owner on payroll; the owner takes draws instead. If the LLC elects to be taxed as an S corporation, the owner who works in the business becomes an employee and must be paid a reasonable salary through payroll.",
  },
  {
    q: 'What is reasonable compensation for an S corporation owner?',
    a: "Reasonable compensation is the salary an S corporation must pay a shareholder who works in the business before taking non-wage distributions. The IRS looks at factors such as the owner's training and experience, duties, time devoted to the business, and what comparable businesses pay for similar services.",
  },
  {
    q: 'Do partners get a W-2?',
    a: "No. Partners are not employees of the partnership and should not receive a Form W-2. Payments to partners, including guaranteed payments and distributions, are reported on Schedule K-1 from the partnership's Form 1065.",
  },
  {
    q: 'How much should I pay myself from my business?',
    a: "There is no fixed percentage. A practical approach is to pay the business's bills, set aside money for taxes, keep a cash cushion of a month or more of expenses, and pay yourself a fixed amount on a fixed schedule from what remains. Adjust the amount once a quarter based on actual profit.",
  },
  {
    q: 'Do I need to make estimated tax payments if I take owner’s draws?',
    a: "Usually, yes. No tax is withheld from an owner's draw, so sole proprietors and partners generally pay income tax and self-employment tax through quarterly estimated payments during the year.",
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
              <time dateTime={PUBLISHED}>November 23, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>November 23, 2026</time>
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
              alt="A black calculator, a fan of dollar bills, a few coins and a spiral notebook with a handwritten monthly budget on a grey desk"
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
                <strong>Short answer:</strong> How to pay yourself as a small
                business owner depends on how the business is taxed. Sole
                proprietors and single-member LLCs take an owner&rsquo;s draw.
                Partners take guaranteed payments and distributions. S
                corporation owners who work in the business must take a
                reasonable salary through payroll, and can take distributions on
                top.
              </p>
              <p className="mt-4 text-body text-graphite">
                Whichever applies, set aside money for taxes first, keep a cash
                cushion, and pay yourself a fixed amount on a fixed schedule
                rather than whatever is left at the end of the month.
              </p>
            </div>

            <p className="text-body text-graphite">
              It&rsquo;s the last Sunday of the month and Dana &mdash; I&rsquo;ll
              call her Dana &mdash; is looking at two banking apps on one phone.
              She runs a small bakery. The business account looks healthy after a
              good wedding season. Her personal account looks like it belongs to
              someone who has not been paid since August, because she
              hasn&rsquo;t.
            </p>
            <p className="mt-4 text-body text-graphite">
              She moves $1,500 across, feels guilty about it, and moves $500
              back.
            </p>
            <p className="mt-4 text-body text-graphite">
              Dana isn&rsquo;t careless with money. She is careful with the
              wrong money. Paying yourself is a normal, planned part of running a
              business, and the rules for doing it properly are simpler than the
              guilt suggests.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 1 */}
        <Section background="ivory" id="structure-decides">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Your business structure decides how you get paid
            </h2>
            <p className="mt-4 text-body text-graphite">
              The IRS is direct about it. Its page on{' '}
              <SourceLink href="https://www.irs.gov/businesses/small-businesses-self-employed/paying-yourself">
                paying yourself
              </SourceLink>{' '}
              says the way you compensate yourself depends on the business
              structure you chose. The name on the paperwork matters less than
              how the business is taxed.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Sole proprietorship or single-member LLC:</strong>{' '}
                owner&rsquo;s draw. No payroll for you.
              </li>
              <li>
                <strong className="text-aubergine">Partnership or multi-member LLC:</strong>{' '}
                guaranteed payments and distributions, reported on a Schedule
                K-1.
              </li>
              <li>
                <strong className="text-aubergine">S corporation, including an LLC that elected it:</strong>{' '}
                a salary through payroll, then distributions.
              </li>
              <li>
                <strong className="text-aubergine">C corporation:</strong> a
                salary through payroll, and possibly dividends, which are taxed
                once at the corporation and again to you.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              If you are not sure which one you are, check last year&rsquo;s
              return before you check anything else. The form you filed is the
              answer, even if the LLC certificate on the wall says otherwise.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 2 */}
        <Section background="cream" id="sole-proprietor">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Sole proprietors and single-member LLCs: the owner&rsquo;s draw
            </h2>
            <p className="mt-4 text-body text-graphite">
              An owner&rsquo;s draw is a transfer from the business account to
              your own. It is not a business expense, it is not a paycheck, and
              no tax is withheld from it. The thing that is taxed is the
              business&rsquo;s profit for the year, whether you drew it out or
              left it in the account.
            </p>
            <p className="mt-4 text-body text-graphite">
              That last point catches people every April. Leaving money in the
              business does not make it tax-free. It just makes it unspent.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Self-employment tax applies to the profit.</strong>{' '}
                Under{' '}
                <SourceLink href="https://www.irs.gov/taxtopics/tc554">
                  IRS Topic 554
                </SourceLink>
                , it is 15.3% on 92.35% of net earnings once they reach $400, and
                half of it is deductible.
              </li>
              <li>
                <strong className="text-aubergine">An illustrative example.</strong>{' '}
                $80,000 of profit gives $73,880 of net earnings for this tax.
                At 15.3%, that is about $11,304 of self-employment tax, before
                income tax, however much or little you drew.
              </li>
              <li>
                <strong className="text-aubergine">Nothing is withheld, so you pay as you go.</strong>{' '}
                Most owners cover income tax and self-employment tax with
                quarterly estimated payments. Skip them and you find out in
                April &mdash; our guide to{' '}
                <Link href="/blog/why-do-i-owe-taxes" className={linkClass}>
                  why you owe taxes at filing time
                </Link>{' '}
                explains how that happens and how to stop it.
              </li>
            </ul>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/bakery-shelves-bread-display.webp`}
              alt="Wooden shelves of fresh loaves and pastries along the back wall of a warmly lit artisan bakery, with no one behind the counter"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 3 */}
        <Section background="ivory" id="partners">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Partners and multi-member LLCs: guaranteed payments and distributions
            </h2>
            <p className="mt-4 text-body text-graphite">
              The IRS says partners are not employees and should not be issued a
              Form W-2. Instead, what a partner receives shows up on the Schedule
              K-1 that comes with the partnership&rsquo;s Form 1065.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Guaranteed payments</strong>{' '}
                are fixed amounts for a partner&rsquo;s work, paid whether or not
                the partnership makes a profit. Think of them as the agreed
                payment for showing up and doing the job.
              </li>
              <li>
                <strong className="text-aubergine">Distributions</strong> are a
                partner&rsquo;s share of the profits being taken out, in line
                with the partnership agreement.
              </li>
              <li>
                <strong className="text-aubergine">Taxes still follow the profit.</strong>{' '}
                Like a sole proprietor, each partner generally pays income tax on
                their share and makes estimated payments, since nothing is
                withheld.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Put the payment rules in the partnership agreement before money
              starts moving. Two friends splitting profits on a handshake is a
              lovely idea right up until one of them takes a holiday.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 4 */}
        <Section background="cream" id="s-corporation">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              S corporations: a reasonable salary, then distributions
            </h2>
            <p className="mt-4 text-body text-graphite">
              If you work in your S corporation, you are its employee. The IRS
              guidance on{' '}
              <SourceLink href="https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues">
                S corporation compensation
              </SourceLink>{' '}
              says the company must pay you reasonable compensation for your
              services before it makes non-wage distributions. The salary runs
              through{' '}
              <Link href="/blog/payroll-taxes-explained" className={linkClass}>
                payroll taxes
              </Link>{' '}
              like anyone else&rsquo;s. Distributions are not subject to
              employment taxes.
            </p>
            <p className="mt-4 text-body text-graphite">
              That gap is why people get excited about S corporations. Here is
              an illustrative business with $100,000 of profit:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">As a sole proprietor:</strong>{' '}
                self-employment tax on $92,350 at 15.3% is about $14,130.
              </li>
              <li>
                <strong className="text-aubergine">As an S corporation paying a $60,000 salary:</strong>{' '}
                employee and employer FICA on the salary is $9,180, and the other
                $40,000 comes out as a distribution without employment tax.
              </li>
              <li>
                <strong className="text-aubergine">The catch:</strong> the
                roughly $4,950 difference is before the cost of running payroll,
                a separate corporate return and any state fees, and the salary
                has to be genuinely reasonable. The IRS weighs your training,
                duties, hours and what comparable businesses pay, and it can
                reclassify distributions as wages.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A $10,000 salary on $100,000 of profit is not a tax strategy. It
              is a conversation with the IRS that you have scheduled in advance.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 5 */}
        <Section background="ivory" id="how-much">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              How much to pay yourself, and how often
            </h2>
            <p className="mt-4 text-body text-graphite">
              There is no magic percentage. There is an order of operations, and
              following it removes most of the guilt.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">1. Pay the business&rsquo;s bills.</strong>{' '}
                Suppliers, rent, staff and the boring subscriptions you forgot
                you had.
              </li>
              <li>
                <strong className="text-aubergine">2. Set aside the tax.</strong>{' '}
                Move a fixed share of every deposit into a separate tax account.
                The right share depends on your profit and your state, so
                confirm it once with a professional, then automate it.
              </li>
              <li>
                <strong className="text-aubergine">3. Keep a cushion.</strong> A
                month or more of operating costs left in the business account
                covers a slow month without a panic.
              </li>
              <li>
                <strong className="text-aubergine">4. Pay yourself a fixed amount on a fixed date.</strong>{' '}
                Twice a month or once a month, the same amount, like a salary
                even if it is legally a draw. Review it every quarter against
                real profit.
              </li>
            </ol>
            <p className="mt-6 text-body text-graphite">
              The honest part: if you are a sole proprietor with steady, modest
              profit, you probably do not need an S corporation or an accountant
              to pay yourself properly. A separate bank account, a tax savings
              account and a calendar reminder will do most of the work. The{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                small business tax deductions
              </Link>{' '}
              you track along the way lower the profit you are taxed on, which
              is the other half of this.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/writing-notebook-cash-coins.webp`}
              alt="Hands writing figures in a small notebook on a wooden table next to a few dollar bills, gold coins and a phone"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 6 */}
        <Section background="cream" id="records">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Keeping it clean: the account, the record and the tax set-aside
            </h2>
            <p className="mt-4 text-body text-graphite">
              The way you pay yourself is also the way your books either stay
              readable or turn into a puzzle. A few habits keep them readable.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">One business account, used only for business.</strong>{' '}
                Pay yourself by transfer, not by paying your personal bills
                straight from the business card.
              </li>
              <li>
                <strong className="text-aubergine">Record draws as draws.</strong>{' '}
                In the books they reduce owner&rsquo;s equity. If they are
                booked as an expense, your profit looks smaller than it is,
                right up until someone checks.
              </li>
              <li>
                <strong className="text-aubergine">For an S corporation, salary first.</strong>{' '}
                Run the salary through payroll before distributions, and keep a
                short note of how you chose the salary figure. Our guide to{' '}
                <Link href="/blog/how-to-do-payroll-for-a-small-business" className={linkClass}>
                  how to do payroll for a small business
                </Link>{' '}
                covers the setup.
              </li>
              <li>
                <strong className="text-aubergine">Keep the tax money out of reach.</strong>{' '}
                A separate savings account that you never look at on a bad day is
                the cheapest financial advice in this article.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              If you would like someone to set the salary, run the payroll and
              keep the books lined up with it, that is exactly what our{' '}
              <Link href="/services" className={linkClass}>
                bookkeeping and tax services
              </Link>{' '}
              do. We are not CPAs, and when a situation needs one we say so up
              front.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-winging-it">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What paying yourself at random actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Take the illustrative sole proprietor with $80,000 of profit and
              about $11,304 of self-employment tax, plus income tax. If nothing
              was set aside and no estimated payments were made, the whole bill
              arrives at once in April, with an underpayment penalty and
              interest on top.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Meanwhile the owner has spent a year taking money out in guilty
              bursts, never knowing what they can afford, and usually paying
              themselves less than the business could support. The cost is not
              only the penalty. It is a year of running a profitable business
              while feeling broke.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Dana now pays herself on the 1st and the 15th, the same amount
              each time. She has stopped moving the $500 back.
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
              Our{' '}
              <Link href="/pricing" className={linkClass}>
                flat monthly pricing
              </Link>{' '}
              starts at $299, and if your books are not current within 30 days,
              the next month is free.
            </p>

            <AuthorBio />
          </div>
        </Section>

        {/* RELATED */}
        <RelatedPosts
          items={[
            {
              href: '/blog/payroll-taxes-explained',
              eyebrow: 'Payroll',
              title: 'Payroll Taxes Explained: Who Pays What in 2026',
              blurb:
                'What is withheld, what the employer pays on top, the 2026 rates and a worked $50,000 example.',
            },
            {
              href: '/blog/how-to-do-payroll-for-a-small-business',
              eyebrow: 'Payroll',
              title: 'How to Do Payroll for a Small Business',
              blurb:
                'The setup list, pay schedules, a worked paycheck and the forms that follow.',
            },
            {
              href: '/blog/small-business-tax-deductions',
              eyebrow: 'Deductions',
              title: 'Small Business Tax Deductions for 2026',
              blurb:
                'The IRS test every write-off has to pass, and the records behind each one.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Not sure what you can afford to pay yourself? Ask us.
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
