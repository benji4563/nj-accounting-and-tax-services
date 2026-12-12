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

const SLUG = 'self-employed-tax-deductible-items';
const TITLE = 'Self Employed Tax Deductible Items: The 2026 List';
const DESCRIPTION =
  'Self employed tax deductible items for 2026: the Schedule C expenses, the deductions only the self-employed get, the traps, and the records each one needs.';
const PUBLISHED = '2026-12-12';
const MODIFIED = '2026-12-12';
const HERO = `/blog/${SLUG}/hero-cash-calculator-tax-forms-desk.webp`;
const HERO_ALT =
  'Overhead view of hands counting dollar bills over a wooden desk covered in printed financial forms, with a black calculator and a laptop';

const TOC = [
  { id: 'two-kinds', label: 'Two kinds of self-employed deductions' },
  { id: 'schedule-c-items', label: 'Business expenses you can deduct on Schedule C' },
  { id: 'only-self-employed', label: 'Deductions only the self-employed get' },
  { id: 'common-mistakes', label: 'The items people get wrong' },
  { id: 'records', label: 'What records each item needs' },
  { id: 'before-you-decide', label: 'Before you decide: do it yourself or get help' },
  { id: 'cost-of-skipping', label: 'What a forgotten deduction actually costs' },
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
    q: 'What can you claim on your taxes if you are self-employed?',
    a: "You can deduct ordinary and necessary business expenses on Schedule C, such as supplies, software, advertising, business mileage, the business share of your phone and internet, a qualifying home office and half of business meals. On top of that, the self-employed can deduct half of their self-employment tax, self-employed health insurance and contributions to a SEP or solo 401(k), and may qualify for the qualified business income deduction.",
  },
  {
    q: 'Can I deduct half of my self-employment tax?',
    a: "Yes. The IRS lets you deduct the employer-equivalent half of your self-employment tax when figuring your adjusted gross income. It lowers your income tax, but it does not lower the self-employment tax itself. You figure it on Schedule SE and claim it on Schedule 1.",
  },
  {
    q: 'Is health insurance tax deductible for self-employed people?',
    a: "Often, yes. If you had a net profit from self-employment, you may deduct premiums for medical, dental, vision and qualified long-term care insurance for yourself, your spouse and your dependents. You cannot take it for any month you were eligible for a health plan subsidized by your employer or your spouse's employer, even if you didn't enroll.",
  },
  {
    q: 'What can I claim on tax without receipts?',
    a: "No deduction is automatically safe without proof. Receipts are best, but invoices, bank and card statements and a written mileage log also help show what you paid, when, to whom and why it was for business. If the IRS asks and you cannot back up a deduction, it can be disallowed.",
  },
  {
    q: 'How does the new $6,000 deduction work?',
    a: "The $6,000 deduction is an extra deduction for people aged 65 and older for tax years 2025 through 2028, with income limits. It is a personal deduction, not a business expense, so self-employed and employed seniors can both qualify. It is separate from anything on your Schedule C.",
  },
  {
    q: 'Do I have to pay self-employment tax on small side income?',
    a: "You generally owe self-employment tax if your net earnings from self-employment are $400 or more for the year. The rate is 15.3%, and it generally applies to 92.35% of your net earnings. Deductions matter here because they lower the net earnings the tax is figured on.",
  },
  {
    q: 'Can I deduct both mileage and car depreciation?',
    a: "Not for the same car in the same year. The standard mileage rate already includes an allowance for depreciation, so you choose either the standard rate or actual expenses such as gas, repairs and depreciation. Parking fees and tolls for business trips can be deducted on top of the standard rate.",
  },
  {
    q: 'Are accountant fees tax deductible for self-employed people?',
    a: "Yes, fees for bookkeeping, accounting and tax preparation for your business are an ordinary and necessary business expense on Schedule C. The portion that relates to your personal return is not a business expense.",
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
            <div className="section-eyebrow mb-3">For the self-employed</div>
            <h1 className="font-display text-h1 text-aubergine">{TITLE}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-graphite/75">
              <time dateTime={PUBLISHED}>December 12, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 12, 2026</time>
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
                <strong>Short answer:</strong> Self employed tax deductible
                items fall into two groups. On Schedule C you deduct ordinary
                and necessary business costs: supplies, software, advertising,
                business mileage, the business share of your phone, a qualifying
                home office and half of business meals. Separately, you can
                deduct half your self-employment tax, health insurance premiums
                and SEP or solo 401(k) contributions.
              </p>
              <p className="mt-4 text-body text-graphite">
                Every item needs a business purpose and a record. Anything
                personal stays personal, however often you mention work while
                buying it.
              </p>
            </div>

            <p className="mb-10 text-body text-graphite">
              If your real question is why the bill is so big in the first
              place, start with our plain guide to{' '}
              <Link href="/blog/why-do-i-owe-taxes" className={linkClass}>
                why you owe taxes when you work for yourself
              </Link>
              .
            </p>

            <p className="text-body text-graphite">
              It&rsquo;s the last week of December and Dana &mdash; I&rsquo;ll
              call her Dana &mdash; is a freelance designer with a laptop open
              to her bank app and a mug of tea that went cold during the second
              scroll through October. She is hunting for anything that looks
              like a business expense. So far she has found her software
              subscription, a ream of printer paper and a $14 sandwich she
              is fairly sure she ate while thinking about a logo.
            </p>
            <p className="mt-4 text-body text-graphite">
              She isn&rsquo;t being greedy. She just never got the employee
              starter pack that tells you what counts.
            </p>
            <p className="mt-4 text-body text-graphite">
              Here is that starter pack: what goes on Schedule C, the extra
              deductions only people like Dana get, the mistakes that get
              deductions thrown out, and when it is worth paying someone to
              handle it. Every rule below is sourced to the IRS.
            </p>
          </div>
        </Section>

        {/* BODY 1 */}
        <Section background="ivory" id="two-kinds">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Two kinds of self-employed deductions
            </h2>
            <p className="mt-4 text-body text-graphite">
              Self-employed deductions come in two kinds: business expenses
              that reduce your profit on Schedule C, and personal-return
              deductions that only people who work for themselves can take.
              Most lists online mix them together, which is how people end up
              forgetting half of them.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  Schedule C expenses lower your profit.
                </strong>{' '}
                Supplies, software, mileage and the rest come off your business
                income. That lowers both your income tax and your
                self-employment tax, which is why they are worth the most.
              </li>
              <li>
                <strong className="text-aubergine">
                  Self-employed adjustments lower your income tax.
                </strong>{' '}
                Half of your self-employment tax, self-employed health
                insurance and retirement contributions go on Schedule 1. They
                reduce the income your income tax is figured on, not the profit
                your self-employment tax is figured on.
              </li>
              <li>
                <strong className="text-aubergine">
                  The qualified business income deduction sits on its own.
                </strong>{' '}
                It is a percentage of your business profit, taken after
                everything else. More on it below.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Think of it as two drawers in the same desk. Most people clean
              out the top one every April and never open the bottom one,
              which is a shame, because that is where the money tends to
              hide.
            </p>
          </div>
        </Section>

        {/* BODY 2 */}
        <Section background="cream" id="schedule-c-items">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Business expenses you can deduct on Schedule C
            </h2>
            <p className="mt-4 text-body text-graphite">
              You can deduct any cost that is ordinary and necessary for your
              line of work, the test set out in the{' '}
              <SourceLink href="https://www.irs.gov/publications/p334">
                IRS Tax Guide for Small Business (Publication 334)
              </SourceLink>
              . Ordinary means common in your trade. Necessary means helpful and
              appropriate, not that the business would collapse without it.
            </p>
            <p className="mt-4 text-body text-graphite">
              That second definition is more generous than most people assume,
              and less generous than Dana&rsquo;s sandwich would like.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Supplies and small tools.</strong>{' '}
                Paper, ink, packaging, the cables you keep buying because the
                old ones vanished.
              </li>
              <li>
                <strong className="text-aubergine">Software and subscriptions.</strong>{' '}
                Design tools, accounting software, cloud storage, scheduling
                apps, a website host.
              </li>
              <li>
                <strong className="text-aubergine">Advertising and marketing.</strong>{' '}
                Online ads, business cards, a website, printed flyers.
              </li>
              <li>
                <strong className="text-aubergine">Business mileage.</strong>{' '}
                The{' '}
                <SourceLink href="https://www.irs.gov/tax-professionals/standard-mileage-rates">
                  IRS standard mileage rate
                </SourceLink>{' '}
                for business use is 72.5 cents a mile for January 1 to June 30,
                2026 and 76 cents a mile for July 1 to December 31, 2026. Our
                guide to{' '}
                <Link href="/blog/can-i-write-off-my-car-for-business" className={linkClass}>
                  writing off your car for business
                </Link>{' '}
                covers the actual-expense method too.
              </li>
              <li>
                <strong className="text-aubergine">A qualifying home office.</strong>{' '}
                The space must be used regularly and only for business. The
                simplified method is $5 per square foot, up to 300 square feet.
                The rules are in our post on{' '}
                <Link href="/blog/home-office-deduction-requirements" className={linkClass}>
                  home office deduction requirements
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">Phone and internet, business share.</strong>{' '}
                If 40% of use is for business, 40% of the bill is deductible.
              </li>
              <li>
                <strong className="text-aubergine">Half of business meals.</strong>{' '}
                Meals with clients or while traveling for business are
                generally 50% deductible. Details in our{' '}
                <Link href="/blog/business-meal-deduction" className={linkClass}>
                  business meal deduction
                </Link>{' '}
                guide.
              </li>
              <li>
                <strong className="text-aubergine">Business travel.</strong>{' '}
                Airfare, lodging and transport when you travel away from home
                for business.
              </li>
              <li>
                <strong className="text-aubergine">Insurance, licenses and fees.</strong>{' '}
                Business liability insurance, professional licenses, bank and
                payment-processing fees.
              </li>
              <li>
                <strong className="text-aubergine">Contract labor and professional help.</strong>{' '}
                Subcontractors you pay, and the business share of accounting,
                bookkeeping and legal fees.
              </li>
              <li>
                <strong className="text-aubergine">Equipment.</strong>{' '}
                Computers, cameras, tools and furniture used for the business,
                deducted all at once or over several years depending on the
                rules you elect.
              </li>
              <li>
                <strong className="text-aubergine">Education for your current work.</strong>{' '}
                Courses that maintain or improve skills in the business you
                already run. Training for a new career does not count.
              </li>
            </ul>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/white-home-office-desk-laptop.webp`}
              alt="A tidy white desk in a home office with a laptop, a white desk lamp, two potted plants and a small globe"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 3 */}
        <Section background="ivory" id="only-self-employed">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Deductions only the self-employed get
            </h2>
            <p className="mt-4 text-body text-graphite">
              Four deductions exist mainly because you work for yourself, and
              they are the ones most often missed by people who file on their
              own. None of them is a Schedule C expense.
            </p>
            <p className="mt-4 text-body text-graphite">
              They are the bottom drawer. Nobody tells you it opens.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. Half of your self-employment tax.
                </strong>{' '}
                Self-employment tax is 15.3%, generally on 92.35% of your net
                earnings. According to{' '}
                <SourceLink href="https://www.irs.gov/taxtopics/tc554">
                  IRS Topic 554
                </SourceLink>
                , you can deduct one-half of it when figuring your adjusted
                gross income. It lowers your income tax, not the
                self-employment tax itself.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. Self-employed health insurance.
                </strong>{' '}
                If you had a net profit, the{' '}
                <SourceLink href="https://www.irs.gov/instructions/i7206">
                  Form 7206 instructions
                </SourceLink>{' '}
                let you deduct premiums for medical, dental, vision and
                qualified long-term care insurance for you, your spouse and
                your dependents. You can&rsquo;t take it for any month you were
                eligible for a plan subsidized by your employer or your
                spouse&rsquo;s employer, even if you didn&rsquo;t sign up.
              </li>
              <li>
                <strong className="text-aubergine">
                  3. Retirement contributions.
                </strong>{' '}
                A SEP lets you put in as much as 25% of your net earnings from
                self-employment, up to an annual dollar cap, and a one-participant
                401(k) is also open to you, per the IRS page on{' '}
                <SourceLink href="https://www.irs.gov/retirement-plans/retirement-plans-for-self-employed-people">
                  retirement plans for self-employed people
                </SourceLink>
                . The dollar caps change every year, so check the current one
                before you contribute.
              </li>
              <li>
                <strong className="text-aubergine">
                  4. The qualified business income deduction.
                </strong>{' '}
                Eligible owners can deduct up to 20% of their qualified business
                income, whether they itemize or take the standard deduction,
                per the{' '}
                <SourceLink href="https://www.irs.gov/newsroom/qualified-business-income-deduction">
                  IRS QBI page
                </SourceLink>
                . Limits apply at higher incomes and for some kinds of service
                business.
              </li>
            </ol>
          </div>
        </Section>

        {/* BODY 4 */}
        <Section background="cream" id="common-mistakes">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              The items people get wrong
            </h2>
            <p className="mt-4 text-body text-graphite">
              Most disallowed deductions are not fraud. They are a real
              business cost claimed the wrong way, or a personal cost dressed
              for a business meeting.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Claiming 100% of a meal.</strong>{' '}
                Business meals are generally 50% deductible, per{' '}
                <SourceLink href="https://www.irs.gov/publications/p463">
                  IRS Publication 463
                </SourceLink>
                . Lunch alone at your desk is just lunch.
              </li>
              <li>
                <strong className="text-aubergine">Stacking mileage and depreciation.</strong>{' '}
                The standard mileage rate already includes depreciation. Pick
                one method per car per year; parking and tolls for business
                trips can be added on top.
              </li>
              <li>
                <strong className="text-aubergine">Deducting your commute.</strong>{' '}
                Driving from home to a regular workplace is personal, even if
                you take a work call on the way.
              </li>
              <li>
                <strong className="text-aubergine">A home office that is also the guest room.</strong>{' '}
                Regular and exclusive business use is the test. A desk in the
                corner of the living room usually fails it.
              </li>
              <li>
                <strong className="text-aubergine">Clothes you could wear anywhere.</strong>{' '}
                A blazer for client meetings is still a blazer. Uniforms and
                safety gear are different.
              </li>
              <li>
                <strong className="text-aubergine">Mixed-use bills at 100%.</strong>{' '}
                The phone you also use to text your sister is a partly personal
                phone. Deduct the business share and keep a note of how you
                worked it out.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A useful test: if you would have bought it anyway, at the same
              price, with no business at all, it probably isn&rsquo;t a
              business expense. Dana&rsquo;s sandwich, regrettably, fails this
              test with some confidence.
            </p>
          </div>
        </Section>

        {/* BODY 5 */}
        <Section background="ivory" id="records">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What records each item needs
            </h2>
            <p className="mt-4 text-body text-graphite">
              Every deduction needs proof of what you paid, when, to whom and
              why it was for business. A deduction you can&rsquo;t back up can
              be disallowed, however real it was.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Purchases:</strong>{' '}
                receipts or invoices, plus the bank or card statement line.
              </li>
              <li>
                <strong className="text-aubergine">Mileage:</strong>{' '}
                a log with date, destination, business purpose and miles,
                written at the time rather than reconstructed in April.
              </li>
              <li>
                <strong className="text-aubergine">Meals:</strong>{' '}
                the receipt plus who you met and what business you discussed.
              </li>
              <li>
                <strong className="text-aubergine">Home office:</strong>{' '}
                the square footage of the space and of the home, and a photo
                of the room does no harm.
              </li>
              <li>
                <strong className="text-aubergine">Health insurance and retirement:</strong>{' '}
                premium statements and contribution confirmations.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A separate business bank account does more for your records than
              any app. It turns &ldquo;which of these 400 card charges were for
              work&rdquo; into a question with a short answer.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/notebook-expense-log-calculator.webp`}
              alt="Close-up of a hand writing figures in an open notebook while the other hand uses a black calculator on a wooden table"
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
              Before you decide: do it yourself or get help
            </h2>
            <p className="mt-4 text-body text-graphite">
              Plenty of self-employed people can claim their own deductions
              well. What decides it is how many items you have, how many are
              mixed-use, and whether you will keep the records through the
              year.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Who can do it alone.</strong>{' '}
                One or two clients, a handful of expenses, no employees, no
                home office or car questions. A spreadsheet and decent tax
                software may be all you need, and we would rather tell you that
                than sell you something.
              </li>
              <li>
                <strong className="text-aubergine">Who usually benefits from help.</strong>{' '}
                Mixed-use cars and homes, health insurance and retirement
                decisions, contractors to pay, income that jumps from year to
                year, or books that are months behind.
              </li>
              <li>
                <strong className="text-aubergine">What it costs.</strong>{' '}
                Software is cheapest in money and dearest in evenings. NJ&rsquo;s
                monthly plans start at $299 a month, with bookkeeping and tax
                prep in the same flat fee; the tiers are on our{' '}
                <Link href="/pricing" className={linkClass}>
                  pricing page
                </Link>
                . If you need CPA-level representation before the IRS, Njock is
                an accountant, not a CPA, and we will say so and bring in or
                refer you to one.
              </li>
              <li>
                <strong className="text-aubergine">Deadlines that matter.</strong>{' '}
                You generally owe self-employment tax once net earnings reach
                $400. Self-employed people usually pay quarterly estimated tax
                too, so deductions you track during the year also shrink those
                payments.
              </li>
              <li>
                <strong className="text-aubergine">Questions to ask any firm.</strong>{' '}
                What is included in the fee? Who actually does my books? How
                fast do you answer email? Will you tell me when I don&rsquo;t
                need you? You can see how we answer those on our{' '}
                <Link href="/services" className={linkClass}>
                  services page
                </Link>
                .
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Our fees are, for the record, deductible for your business. It is
              the only time we will describe ourselves as a write-off and mean
              it as a compliment.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-skipping">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What a forgotten deduction actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Take an illustrative $2,000 of real business expenses that never
              made it onto a Schedule C, for someone in the 22% federal bracket.
              Self-employment tax on that $2,000 is about $283 (15.3% of 92.35%
              of it). Income tax on what is left after the half-SE-tax
              adjustment is about $409. Together that is roughly $690 of
              federal tax paid on money that was never profit.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              That leaves out state tax and the QBI deduction, which would move
              the figure a little either way. The point holds: a forgotten
              expense is taxed twice, once as income and once as
              self-employment earnings.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Dana did, eventually, find $2,000. It was mostly mileage she had
              never logged. The sandwich stayed in October.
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
              href: '/blog/why-do-i-owe-taxes',
              eyebrow: 'Self-employed',
              title: 'Why Do I Owe Taxes? The Real Reasons and How to Fix Them',
              blurb: 'Self-employment tax, missed estimates and the W-4 fixes, worked through with real numbers.',
            },
            {
              href: '/blog/what-can-i-write-off-on-my-taxes',
              eyebrow: 'Write-offs',
              title: 'What Can I Write Off on My Taxes? A Plain 2026 Guide',
              blurb: 'The 2026 standard deduction, itemizing, and the new deductions you get without itemizing.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Want someone to open the bottom drawer for you?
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
