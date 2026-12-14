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

const SLUG = 'what-can-i-write-off-on-my-taxes';
const TITLE = 'What Can I Write Off on My Taxes? A Plain 2026 Guide';
const DESCRIPTION =
  'What can I write off on my taxes? It depends on whether you have a job, work for yourself, or both. See the 2026 deductions, what never counts, and when to get help.';
const PUBLISHED = '2026-12-07';
const MODIFIED = '2026-12-07';
const HERO = `/blog/${SLUG}/hero-cash-receipts-calculator-desk.webp`;
const HERO_ALT =
  'Overhead view of hands holding dollar bills over a wooden desk, with a blue calculator, a notebook, a glass of water and orange and white receipts spread out';

const TOC = [
  { id: 'what-a-write-off-is', label: 'What a write-off actually is' },
  { id: 'standard-or-itemize', label: 'Standard deduction or itemizing: the first fork' },
  { id: 'without-itemizing', label: 'Write-offs you can take without itemizing' },
  { id: 'if-you-work-for-yourself', label: 'What you can write off if you work for yourself' },
  { id: 'what-never-counts', label: 'What you can’t write off, however creative you get' },
  { id: 'before-you-decide', label: 'Before you decide: do it yourself or get help' },
  { id: 'cost-of-missing-one', label: 'What a missed write-off actually costs' },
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
    q: 'What personal things can I write off on my taxes?',
    a: "If you itemize, you can deduct home mortgage interest, state and local taxes up to a cap, gifts to charity, and medical and dental costs above 7.5% of your adjusted gross income. Without itemizing, you can still deduct things like student loan interest up to $2,500, IRA and HSA contributions, and, for 2025 through 2028, qualified tips, overtime, car loan interest and the extra $6,000 senior deduction if you qualify.",
  },
  {
    q: 'What expenses can I claim on my taxes?',
    a: "It depends on how you earn. W-2 employees mostly claim the standard deduction plus a short list of adjustments, because most unreimbursed job expenses are not deductible for employees. Self-employed people claim ordinary and necessary business expenses on Schedule C, such as supplies, software, business mileage, advertising and the business share of a phone.",
  },
  {
    q: 'What expenses are 100% tax-deductible?',
    a: "For a business, most ordinary and necessary expenses are fully deductible: supplies, software, advertising, contract labor, business insurance, rent for business space and professional fees. Business meals are the common exception at 50%, and anything used partly for personal reasons is deductible only for the business share.",
  },
  {
    q: 'What common expenses can be written off?',
    a: "For self-employed people, the common ones are business mileage, a qualifying home office, phone and internet for the business share, software subscriptions, supplies, and half of qualifying business meals. For individuals, the common ones are student loan interest, retirement and HSA contributions, charitable gifts and, if you itemize, mortgage interest and state and local taxes.",
  },
  {
    q: 'What are write-offs?',
    a: "A write-off is an expense the tax law lets you subtract from your income before tax is worked out. It lowers your taxable income, not your tax bill dollar for dollar. A $1,000 write-off saves you about $220 if your top federal bracket is 22%, not $1,000.",
  },
  {
    q: 'Can I write off my phone bill?',
    a: "If you are self-employed, you can deduct the business share of your phone and internet. If you use the phone for business 40% of the time, you deduct 40% of the bill. If you are a W-2 employee, your phone bill is generally not deductible on your federal return.",
  },
  {
    q: 'Do I need receipts for everything I write off?',
    a: "You need records that show what you paid, when, to whom, and why it was for business. Receipts, invoices, bank and card statements and a mileage log all count. If the IRS asks and you cannot back up a deduction, it can be disallowed.",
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
              <time dateTime={PUBLISHED}>December 7, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>December 7, 2026</time>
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
                <strong>Short answer:</strong> What you can write off on your
                taxes depends on how you earn. W-2 employees mostly take the
                standard deduction ($16,100 single, $32,200 married filing
                jointly for 2026) plus extras like student loan interest.
                Self-employed people can also write off ordinary and necessary
                business costs: supplies, software, business mileage, half of
                business meals and a qualifying home office.
              </p>
              <p className="mt-4 text-body text-graphite">
                A write-off lowers the income you are taxed on. It does not
                refund the money you spent, and anything personal stays
                personal however you describe it. The arithmetic of what one
                is really worth is in{' '}
                <Link href="/blog/what-are-write-offs" className={linkClass}>
                  what write-offs are and how they save you money
                </Link>
                .
              </p>
            </div>

            <p className="mb-10 text-body text-graphite">
              If you work for yourself, the full list of business deductions,
              with the records each one needs, is in our guide to{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                small business tax deductions
              </Link>
              .
            </p>

            <p className="text-body text-graphite">
              It&rsquo;s a Sunday in late January and Marcus &mdash; I&rsquo;ll
              call him Marcus &mdash; is holding a receipt for a $40 pair of
              running shoes up to the light, the way a jeweler inspects a
              diamond. He did take a work call on a run once. Surely that
              counts. Behind him on the counter sit a gym bill, a Netflix
              statement and a receipt for a birthday dinner where somebody
              definitely mentioned his side business.
            </p>
            <p className="mt-4 text-body text-graphite">
              He isn&rsquo;t trying to cheat. He&rsquo;s been told, by roughly
              everyone at every barbecue, that you can &ldquo;just write it
              off.&rdquo;
            </p>
            <p className="mt-4 text-body text-graphite">
              The real list is shorter than the barbecue version, and longer
              than most people actually claim. Here is how to sort yours, in the
              order the tax return itself asks the questions.
            </p>
          </div>
        </Section>

        {/* BODY 1 */}
        <Section background="ivory" id="what-a-write-off-is">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What a write-off actually is
            </h2>
            <p className="mt-4 text-body text-graphite">
              A write-off is an expense you subtract from your income before the
              tax is calculated. It shrinks the number the tax is applied to. It
              does not hand the money back.
            </p>
            <p className="mt-4 text-body text-graphite">
              That distinction is where most of the barbecue advice goes wrong.
              People say &ldquo;write it off&rdquo; the way they say &ldquo;put
              it on the company card,&rdquo; as if the purchase becomes free. It
              doesn&rsquo;t. A write-off is a coupon, not a refund &mdash; and a
              coupon for something you didn&rsquo;t need is still money you
              spent.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  The saving is your tax rate, not the price.
                </strong>{' '}
                If your top federal bracket is 22%, a $1,000 write-off saves
                about $220 of federal income tax. You still spent $1,000.
              </li>
              <li>
                <strong className="text-aubergine">
                  Self-employed write-offs save a little more.
                </strong>{' '}
                Business expenses also reduce the profit that self-employment
                tax is charged on, which is why the same receipt is worth more
                to a freelancer than to an employee.
              </li>
              <li>
                <strong className="text-aubergine">
                  Credits are a different animal.
                </strong>{' '}
                A credit comes off the tax itself, dollar for dollar. A
                deduction comes off income. A $1,000 credit beats a $1,000
                deduction every time.
              </li>
            </ul>
          </div>
        </Section>

        {/* BODY 2 */}
        <Section background="cream" id="standard-or-itemize">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Standard deduction or itemizing: the first fork
            </h2>
            <p className="mt-4 text-body text-graphite">
              Every individual return starts with one choice: take the standard
              deduction, or add up your personal deductions one by one
              (itemizing). You take whichever is bigger. Most people take the
              standard deduction, and for most people it is the right call.
            </p>
            <p className="mt-4 text-body text-graphite">
              Per the{' '}
              <SourceLink href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill">
                IRS inflation adjustments for tax year 2026
              </SourceLink>
              , the return you file in early 2027 gets a standard deduction of:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">$16,100</strong> for single
                filers and married filing separately
              </li>
              <li>
                <strong className="text-aubergine">$32,200</strong> for married
                couples filing jointly
              </li>
              <li>
                <strong className="text-aubergine">$24,150</strong> for heads of
                household
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              Itemizing only helps if these add up to more than that number:
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Home mortgage interest</strong>{' '}
                on your main home, within the loan limits.
              </li>
              <li>
                <strong className="text-aubergine">State and local taxes</strong>{' '}
                &mdash; income or sales tax plus property tax &mdash; up to a
                cap that changed under the 2025 tax law. We check the current
                cap for your income on a call rather than print a figure here.
              </li>
              <li>
                <strong className="text-aubergine">Gifts to charity</strong>{' '}
                with the right receipts.
              </li>
              <li>
                <strong className="text-aubergine">Medical and dental costs</strong>{' '}
                only to the extent they exceed 7.5% of your adjusted gross
                income, per{' '}
                <SourceLink href="https://www.irs.gov/taxtopics/tc502">
                  IRS Topic 502
                </SourceLink>
                . On $60,000 of income, the first $4,500 doesn&rsquo;t count.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              One change worth knowing: starting with tax year 2026, people who
              don&rsquo;t itemize can still deduct cash gifts to charity, up to
              $1,000 single or $2,000 married filing jointly, according to the
              IRS summary of the 2025 law. Donor-advised funds and gifts of
              goods don&rsquo;t qualify.
            </p>
            <p className="mt-4 text-body text-graphite">
              If you rent, have no big medical year and give modestly, itemizing
              is a lot of shoebox for no prize. Take the standard deduction and
              get your Sunday back.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/taxes-envelope-calculator-receipts-note.webp`}
              alt="A pale pink document envelope labelled TAXES beside a black calculator, red pens and a sticky note reading receipts, on a white desk"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY 3 */}
        <Section background="ivory" id="without-itemizing">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Write-offs you can take without itemizing
            </h2>
            <p className="mt-4 text-body text-graphite">
              Some deductions sit on top of the standard deduction, so you get
              them either way. These are the ones most often left on the table,
              usually because nobody asked the right question.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Student loan interest,</strong>{' '}
                up to $2,500 a year, subject to income limits.
              </li>
              <li>
                <strong className="text-aubergine">Educator expenses,</strong>{' '}
                up to $300 for teachers who buy classroom supplies with their
                own money, which is most of them.
              </li>
              <li>
                <strong className="text-aubergine">
                  IRA and health savings account contributions,
                </strong>{' '}
                within their annual limits.
              </li>
              <li>
                <strong className="text-aubergine">
                  New for 2025 through 2028: tips and overtime.
                </strong>{' '}
                Qualified tips up to $25,000, and qualified overtime pay up to
                $12,500 ($25,000 joint), both phasing out above $150,000 of
                modified income ($300,000 joint).
              </li>
              <li>
                <strong className="text-aubergine">
                  Car loan interest, also 2025 through 2028.
                </strong>{' '}
                Up to $10,000 a year on a loan for a personal vehicle with final
                assembly in the United States. Leases don&rsquo;t count, and you
                need the VIN on the return.
              </li>
              <li>
                <strong className="text-aubergine">The senior deduction.</strong>{' '}
                An extra $6,000 for each person 65 or older ($12,000 for a
                couple who both qualify), phasing out above $75,000 of modified
                income ($150,000 joint).
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              The tips, overtime, car loan and senior figures all come from the{' '}
              <SourceLink href="https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers">
                IRS page on the 2025 law for individuals and workers
              </SourceLink>
              , which also lists the eligibility rules. Each one expires after
              2028 unless Congress extends it, so treat them like a sale with an
              end date printed in small type.
            </p>
          </div>
        </Section>

        {/* BODY 4 */}
        <Section background="cream" id="if-you-work-for-yourself">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What you can write off if you work for yourself
            </h2>
            <p className="mt-4 text-body text-graphite">
              If you freelance, run a side business or own a small company, you
              can deduct business costs that are ordinary and necessary for your
              line of work &mdash; the test set out in the{' '}
              <SourceLink href="https://www.irs.gov/publications/p334">
                IRS Tax Guide for Small Business (Publication 334)
              </SourceLink>
              . Ordinary means common in your trade. Necessary means helpful
              and appropriate, not essential.
            </p>
            <p className="mt-4 text-body text-graphite">
              This is where the list gets long, and where Marcus&rsquo;s shoes
              finally have to face the question of whether they are in the
              running business or just running.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Business mileage.</strong>{' '}
                The{' '}
                <SourceLink href="https://www.irs.gov/tax-professionals/standard-mileage-rates">
                  IRS standard mileage rate
                </SourceLink>{' '}
                for 2026 is 72.5 cents a mile from January to June and 76 cents
                from July to December. Our post on{' '}
                <Link href="/blog/can-i-write-off-my-car-for-business" className={linkClass}>
                  writing off your car for business
                </Link>{' '}
                covers which miles count.
              </li>
              <li>
                <strong className="text-aubergine">A home office,</strong> if a
                space is used regularly and only for the business. The rules are
                in our guide to{' '}
                <Link href="/blog/home-office-deduction-requirements" className={linkClass}>
                  home office deduction requirements
                </Link>
                .
              </li>
              <li>
                <strong className="text-aubergine">Business meals at 50%,</strong>{' '}
                when a business purpose is real and the meal isn&rsquo;t lavish.
                Details in our{' '}
                <Link href="/blog/business-meal-deduction" className={linkClass}>
                  business meal deduction
                </Link>{' '}
                guide.
              </li>
              <li>
                <strong className="text-aubergine">
                  Supplies, software and equipment
                </strong>{' '}
                you buy for the work.
              </li>
              <li>
                <strong className="text-aubergine">
                  Phone and internet, business share only.
                </strong>{' '}
                Used 40% for work, deduct 40%.
              </li>
              <li>
                <strong className="text-aubergine">
                  Advertising, insurance, contract labor and professional fees.
                </strong>{' '}
                Including your accountant, which makes us the rare bill that
                arrives with its own small consolation prize.
              </li>
              <li>
                <strong className="text-aubergine">
                  Part of your self-employment tax.
                </strong>{' '}
                The IRS lets you deduct the employer-equivalent portion of the
                15.3% self-employment tax as an adjustment to income.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The full checklist, including the health insurance, retirement
              and QBI deductions only the self-employed get, is in our guide to{' '}
              <Link href="/blog/self-employed-tax-deductible-items" className={linkClass}>
                self employed tax deductible items
              </Link>
              .
            </p>
          </div>
        </Section>

        {/* BODY 5 */}
        <Section background="ivory" id="what-never-counts">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What you can&rsquo;t write off, however creative you get
            </h2>
            <p className="mt-4 text-body text-graphite">
              Personal living costs are not deductible, even when they make you
              better at your job. Feeling more productive after a gym session is
              real. It is also not a tax category.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Your commute.</strong> Driving
                from home to your regular workplace is personal, per{' '}
                <SourceLink href="https://www.irs.gov/publications/p463">
                  IRS Publication 463
                </SourceLink>
                , even if you take work calls on the way.
              </li>
              <li>
                <strong className="text-aubergine">
                  Clothes you could wear anywhere.
                </strong>{' '}
                A suit for meetings or Marcus&rsquo;s running shoes fail. A
                uniform or protective gear you couldn&rsquo;t wear to dinner can
                pass, for the self-employed.
              </li>
              <li>
                <strong className="text-aubergine">
                  Most unreimbursed job costs, if you&rsquo;re a W-2 employee.
                </strong>{' '}
                Your own laptop, home office or mileage for your employer
                generally aren&rsquo;t deductible on your federal return. Ask
                your employer about reimbursement instead.
              </li>
              <li>
                <strong className="text-aubergine">
                  Groceries, streaming, the gym and your own haircut.
                </strong>{' '}
                Personal, every one, whatever was said at dinner.
              </li>
              <li>
                <strong className="text-aubergine">
                  Fines, penalties and political donations.
                </strong>{' '}
                Not deductible, including the parking ticket outside the
                client&rsquo;s office.
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              And if you were hoping for a family-member angle, we&rsquo;ve
              already answered{' '}
              <Link href="/blog/can-you-file-a-dog-on-your-taxes" className={linkClass}>
                whether you can claim your dog
              </Link>
              . Short version: the dog is unimpressed and so is the IRS.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/yellow-pink-file-folders-wooden-table.webp`}
              alt="A fan of yellow and pink paper file folders with a mechanical pencil on top, lying on a dark wooden table"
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
              Plenty of people should do their own return. The question is how
              many moving parts yours has, and what a missed or disallowed
              deduction would cost you.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  You probably don&rsquo;t need us if
                </strong>{' '}
                you have one W-2 job, you take the standard deduction, and your
                only extras are student loan interest or an IRA. Decent tax
                software handles that well, and some filers qualify for IRS Free
                File.
              </li>
              <li>
                <strong className="text-aubergine">Help starts paying for itself when</strong>{' '}
                you have 1099 income, a side business, a car or home office used
                for work, rental property, or a year when itemizing might beat
                the standard deduction.
              </li>
              <li>
                <strong className="text-aubergine">What it costs with us.</strong>{' '}
                Our monthly plans are $299 Essential, $549 Growth and $949
                Full-Service, with what each includes on our{' '}
                <Link href="/pricing" className={linkClass}>
                  pricing page
                </Link>
                . Your books are current within 30 days or the next month is
                free. Njock is an accountant, not a CPA; if your situation needs
                CPA-level representation, we say so and refer you.
              </li>
              <li>
                <strong className="text-aubergine">The records you need either way.</strong>{' '}
                Receipts or statements showing what, when, to whom and why, plus
                a mileage log if you drive for work. A deduction you can&rsquo;t
                prove is one you may not get to keep.
              </li>
              <li>
                <strong className="text-aubergine">Dates to watch.</strong> The
                tips, overtime, car loan and senior deductions run 2025 through
                2028 only. Self-employed people also have quarterly estimated
                payments; our post on{' '}
                <Link href="/blog/why-do-i-owe-taxes" className={linkClass}>
                  why you might owe taxes
                </Link>{' '}
                explains how missing them shows up in April.
              </li>
              <li>
                <strong className="text-aubergine">Questions to ask any preparer.</strong>{' '}
                Is your fee flat or per form? Who answers my questions in July?
                Will you check whether itemizing beats the standard deduction?
                What do you need from me, and by when?
              </li>
            </ul>
            <p className="mt-8 text-body text-graphite">
              If you want someone to keep the books and the write-offs straight
              all year, our{' '}
              <Link href="/services" className={linkClass}>
                bookkeeping and tax services
              </Link>{' '}
              are built for exactly that. If you don&rsquo;t, a folder per year
              and an hour a month will do more than any app you don&rsquo;t open.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-missing-one">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What a missed write-off actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Take an illustrative freelancer who drives 4,000 business miles in
              the first half of 2026 and never logs them. At 72.5 cents a mile,
              that is a $2,900 deduction gone.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              If their top federal bracket is 22%, that alone is about $638 of
              income tax they paid for nothing. Self-employment tax savings would
              have come on top. Do that three years running and it&rsquo;s a
              holiday, paid to the Treasury instead.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              The fix isn&rsquo;t a cleverer write-off. It&rsquo;s writing
              things down when they happen, so the deductions you&rsquo;ve
              actually earned make it onto the return &mdash; and the running
              shoes stay where they belong, on your feet.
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
              title: 'Small business tax deductions',
              blurb: 'The business deductions in full, with the record each one needs.',
            },
            {
              href: '/blog/can-i-write-off-my-car-for-business',
              eyebrow: 'Vehicles',
              title: 'Can I write off my car for business?',
              blurb: 'Which miles count, the two 2026 rates, and the log the IRS expects.',
            },
            {
              href: '/blog/why-do-i-owe-taxes',
              eyebrow: 'Tax bills',
              title: 'Why do I owe taxes?',
              blurb: 'The common reasons a refund turns into a bill, and how to fix it.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Not sure which of your receipts count?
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
