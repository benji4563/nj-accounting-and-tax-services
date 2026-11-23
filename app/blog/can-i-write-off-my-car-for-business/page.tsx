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

const SLUG = 'can-i-write-off-my-car-for-business';
const TITLE = 'Can I Write Off My Car for Business? 2026 Rules Explained';
const DESCRIPTION =
  'Can I write off my car for business? Yes, the business share. The 2026 mileage rates, mileage vs actual costs with real numbers, commuting rules and the log.';
const PUBLISHED = '2026-11-21';
const MODIFIED = '2026-11-21';
const HERO = `/blog/${SLUG}/hero-odometer-miles-dashboard.webp`;

const TOC = [
  { id: 'who-can-claim', label: 'Who can write off a car, and who cannot' },
  { id: 'business-miles', label: 'Which miles count as business, and which are just commuting' },
  { id: 'two-methods', label: 'Standard mileage vs actual expenses, with real numbers' },
  { id: 'method-rules', label: 'The method rules that trip people up' },
  { id: 'buying-a-car', label: 'Buying a car for the business: depreciation and the heavy-SUV rule' },
  { id: 'mileage-log', label: 'The mileage log: what the IRS actually wants to see' },
  { id: 'cost-of-skipping', label: 'What an unlogged car actually costs' },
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
        alt: 'Close-up of a car instrument cluster in the dark, with the speedometer needle at zero and a red odometer reading of 10,343 miles',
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
    q: 'Can I write off my car for business?',
    a: "Yes, if you are self-employed you can deduct the business share of the cost of a car you use in your business. You figure it with either the standard mileage rate or your actual expenses multiplied by your business-use percentage. Most W-2 employees cannot deduct unreimbursed car expenses, and commuting is never deductible.",
  },
  {
    q: 'What is the 2026 standard mileage rate for business?',
    a: "The IRS business standard mileage rate for 2026 is 72.5 cents per mile for January 1 through June 30, and 76 cents per mile for July 1 through December 31. Miles driven in each half of the year use that period's rate, so your log needs dates.",
  },
  {
    q: 'Can I write off my car payment?',
    a: "No, a car loan payment itself is not deductible, because most of it repays the purchase price. If you are self-employed, you can deduct the business share of the interest on the loan, and you recover the cost of the car through depreciation or the standard mileage rate. Lease payments are different: under the actual expense method you can deduct the business share of them.",
  },
  {
    q: 'Can I write off 100% of my car?',
    a: "Only if you use the car 100% for business. If you use it for both business and personal driving, the IRS lets you deduct only the business share, measured by miles. Commuting from home to your regular place of business counts as personal miles, which is why very few cars are truly 100% business.",
  },
  {
    q: 'Is it better to take the standard mileage rate or actual expenses?',
    a: "It depends on the car and how much you drive it. The standard mileage rate often wins for a modest, fuel-efficient car driven a lot of business miles. Actual expenses can win for an expensive vehicle with high costs and a high business-use percentage. The IRS suggests figuring it both ways in a year you can use either.",
  },
  {
    q: 'Is driving from home to work deductible?',
    a: "No. Driving between your home and your main or regular place of work is personal commuting, no matter how far it is or whether you work during the drive. Trips from your regular workplace to clients, job sites or suppliers are business miles. If your home office is your principal place of business, trips from home to other work locations can count as business.",
  },
  {
    q: 'Can I deduct gas if I use the standard mileage rate?',
    a: "No. The standard mileage rate already covers gas, oil, repairs, tires, insurance, registration and depreciation, so you cannot deduct those separately. You can still deduct business parking fees and tolls on top of it. If you are self-employed, you can also deduct the business share of car loan interest.",
  },
  {
    q: 'Do I need a mileage log to write off my car?',
    a: "Yes. The IRS requires adequate records for car expenses, which means the date, destination, business purpose and miles for each business trip, plus your total miles for the year. A log kept at or near the time of each trip is the standard, and a phone app that records trips automatically satisfies it.",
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
              <time dateTime={PUBLISHED}>November 21, 2026</time>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={MODIFIED}>November 21, 2026</time>
              </span>
              <span aria-hidden>·</span>
              <span>11 min read</span>
              <span aria-hidden>·</span>
              <span>Written by Njock</span>
            </div>
          </header>

          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={HERO}
              alt="Close-up of a car instrument cluster in the dark, with the speedometer needle at zero and a red odometer reading of 10,343 miles"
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
                <strong>Short answer:</strong> Yes, you can write off your car
                for business if you are self-employed, but only the share of it
                you use for business. You figure the deduction with either the
                IRS standard mileage rate, which for 2026 is 72.5 cents a mile
                through June 30 and 76 cents a mile from July 1, or your actual
                car costs multiplied by your business-use percentage.
              </p>
              <p className="mt-4 text-body text-graphite">
                Commuting from home to your regular workplace never counts, most
                W-2 employees cannot claim the deduction at all, and without a
                dated mileage log the deduction does not survive an IRS
                question.
              </p>
            </div>

            <p className="text-body text-graphite">
              It&rsquo;s a Saturday morning and Teresa &mdash; I&rsquo;ll call
              her Teresa &mdash; is driving her silver van to her niece&rsquo;s
              soccer game. Monday through Friday the van is a rolling workshop:
              ladders on the roof, a drill case behind the seat, and invoices
              for her one-woman handyman business tucked into the sun visor.
              Today it is carrying orange slices, three folding chairs and a
              juice box that has rolled somewhere under the passenger seat and
              will not be seen again until spring.
            </p>
            <p className="mt-4 text-body text-graphite">
              At tax time, Teresa&rsquo;s question is simple. The van is
              obviously a work van. Can she write the whole thing off?
            </p>
            <p className="mt-4 text-body text-graphite">
              Not the whole thing. Her van has two jobs, and the IRS only helps
              pay for one of them. The good news is that the business job is
              usually the bigger one, and getting full credit for it mostly
              comes down to a few rules and one boring habit.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 1 */}
        <Section background="ivory" id="who-can-claim">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Who can write off a car, and who cannot
            </h2>
            <p className="mt-4 text-body text-graphite">
              The deduction belongs to people who run a business, not to
              people who drive to one. According to{' '}
              <SourceLink href="https://www.irs.gov/taxtopics/tc510">
                IRS Topic 510 on business use of a car
              </SourceLink>
              , most employees cannot deduct unreimbursed car expenses. The
              exceptions are narrow: Armed Forces reservists, qualified
              performing artists, fee-basis state or local government
              officials, and the self-employed.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  Sole proprietors and single-member LLCs can claim it.
                </strong>{' '}
                The deduction goes on Schedule C with the rest of the
                business&rsquo;s expenses.
              </li>
              <li>
                <strong className="text-aubergine">
                  W-2 employees generally cannot.
                </strong>{' '}
                If your employer expects you to drive and does not pay you back,
                that is a conversation for your employer, not your tax return.
              </li>
              <li>
                <strong className="text-aubergine">
                  S corporation owners are employees of their own company.
                </strong>{' '}
                The usual route is for the corporation to reimburse the owner
                for business miles under an accountable plan, which keeps the
                deduction at the company level. It is a setup step, and it is
                worth doing on purpose rather than discovering in March.
              </li>
              <li>
                <strong className="text-aubergine">
                  Mixed use means a partial deduction.
                </strong>{' '}
                If the car does business and personal duty, you deduct only the
                business share. If it truly does nothing but business, the whole
                cost of owning and running it is in play, subject to the limits
                below.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Think of the business as a roommate who pays rent. It is happy to
              cover its share of the apartment. It is not covering the room
              where you keep your bike, your guitar and the folding chairs for
              soccer.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 2 */}
        <Section background="cream" id="business-miles">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Which miles count as business, and which are just commuting
            </h2>
            <p className="mt-4 text-body text-graphite">
              This is where most car deductions quietly go wrong. The IRS is
              firm that driving between home and your main or regular place of
              work is commuting, and commuting is personal. It does not matter
              how far you live, and it does not matter that you took two client
              calls on the way.
            </p>
            <p className="mt-4 text-body text-graphite">
              Yes, even the call where you solved a client&rsquo;s whole
              problem at a red light. The IRS admires your hustle and still
              files it under personal.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Business:</strong> driving
                from your shop or office to a client, a job site, a supplier, the
                bank for a business deposit, or a second work location.
              </li>
              <li>
                <strong className="text-aubergine">Business:</strong> driving
                from home to a temporary work location in the same line of work,
                if you also have a regular workplace. Publication 463 treats a
                location as temporary when the work there is realistically
                expected to last a year or less.
              </li>
              <li>
                <strong className="text-aubergine">
                  Business, if your home office qualifies:
                </strong>{' '}
                when your home is your principal place of business, trips from
                home to clients and job sites are business trips, not commutes.
                That is one quiet reason the{' '}
                <Link href="/blog/home-office-deduction-requirements" className={linkClass}>
                  home office deduction requirements
                </Link>{' '}
                matter even if the home office deduction itself is small.
              </li>
              <li>
                <strong className="text-aubergine">Personal:</strong> home to
                your regular shop, the grocery run, the soccer game, and the
                detour for coffee that you are fairly sure was a client meeting
                with yourself.
              </li>
            </ul>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/laptop-notebook-car-keys-desk.webp`}
              alt="A laptop on a bright white desk beside a spiral notebook, a stack of envelopes and a car key fob, with a sunlit window behind"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 3 */}
        <Section background="ivory" id="two-methods">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Standard mileage vs actual expenses, with real numbers
            </h2>
            <p className="mt-4 text-body text-graphite">
              You get two ways to figure the deduction, and the IRS openly
              suggests running both before you pick. The{' '}
              <SourceLink href="https://www.irs.gov/tax-professionals/standard-mileage-rates">
                IRS standard mileage rates page
              </SourceLink>{' '}
              shows something unusual for 2026: two business rates in one year.
              Miles from January 1 through June 30 are worth 72.5 cents each.
              Miles from July 1 through December 31 are worth 76 cents.
            </p>
            <ol className="mt-8 space-y-6 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  1. Standard mileage: business miles times the rate.
                </strong>{' '}
                The rate is meant to cover gas, oil, repairs, tires, insurance,
                registration and depreciation in one number. You add business
                parking and tolls on top.
              </li>
              <li>
                <strong className="text-aubergine">
                  2. Actual expenses: total car costs times your business-use
                  percentage.
                </strong>{' '}
                You add up everything the car really cost for the year,
                including depreciation or lease payments, then multiply by the
                share of miles that were business.
              </li>
            </ol>
            <p className="mt-8 text-body text-graphite">
              Publication 463 uses a contractor who drives 20,000 miles in a
              year, 12,000 of them for business. That is 60% business use.
              Here is that same driver worked through both ways, with
              illustrative costs and the miles split evenly across the two
              halves of 2026:
            </p>
            <ul className="mt-6 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Standard mileage:</strong>{' '}
                6,000 miles at 72.5 cents is $4,350, plus 6,000 miles at 76
                cents is $4,560. Total: <strong className="text-aubergine">$8,910</strong>.
              </li>
              <li>
                <strong className="text-aubergine">Actual expenses:</strong>{' '}
                gas $2,800, insurance $1,600, repairs, tires and oil $700,
                registration $200, and depreciation of $4,000 comes to $9,300.
                At 60% business use, that is{' '}
                <strong className="text-aubergine">$5,580</strong>.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              For a sensible, paid-off-ish car driven a lot, the standard rate
              often wins, and it wins with far less paperwork. Actual expenses
              tend to win when the vehicle is expensive, costs a lot to run and
              does almost nothing but business. The math is the only honest
              way to find out, which is a sentence we realize sounds like
              something only an accountant would find exciting. We do find it
              exciting. We are working on it.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 4 */}
        <Section background="cream" id="method-rules">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              The method rules that trip people up
            </h2>
            <p className="mt-4 text-body text-graphite">
              Picking a method is a bit like picking a phone plan. One choice
              keeps your options open later. The other one locks you in, and the
              fine print does not care that you were in a hurry.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  For a car you own, choose standard mileage in year one if you
                  ever want it.
                </strong>{' '}
                Topic 510 says you must use it in the first year the car is
                available for business. After that you can move between the
                standard rate and actual expenses. Start with actual expenses
                and accelerated depreciation, and standard mileage is off the
                table for that car.
              </li>
              <li>
                <strong className="text-aubergine">
                  For a leased car, standard mileage is a commitment.
                </strong>{' '}
                If you pick it, you use it for the entire lease, renewals
                included.
              </li>
              <li>
                <strong className="text-aubergine">
                  Some situations rule out the standard rate.
                </strong>{' '}
                Running five or more cars at the same time, or having already
                claimed Section 179, bonus depreciation or accelerated
                depreciation on the car, means actual expenses only.
              </li>
              <li>
                <strong className="text-aubergine">
                  Parking and tolls ride along either way.
                </strong>{' '}
                Business parking fees and tolls are deductible on top of
                whichever method you use. Parking tickets and speeding fines are
                not deductible under any method, however urgent the client
                emergency felt.
              </li>
              <li>
                <strong className="text-aubergine">
                  Loan interest is separate too.
                </strong>{' '}
                If you are self-employed, the business share of car loan
                interest is deductible even with the standard rate. The loan
                payment itself is not, because most of it is just paying for
                the car.
              </li>
            </ul>
          </div>
        </Section>

        {/* BODY SECTION 5 */}
        <Section background="ivory" id="buying-a-car">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Buying a car for the business: depreciation and the heavy-SUV rule
            </h2>
            <p className="mt-4 text-body text-graphite">
              Somewhere right now, someone is being told at a dealership that a
              new truck is &ldquo;basically free, because you can write it
              off.&rdquo; A write-off is not a refund. It lowers your taxable
              income, which means a $50,000 vehicle still costs most of $50,000.
              The salesperson&rsquo;s math tends to stop right before that part.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">
                  Depreciation on ordinary cars is capped each year.
                </strong>{' '}
                <SourceLink href="https://www.irs.gov/publications/p463">
                  IRS Publication 463
                </SourceLink>{' '}
                sets first-year limits for passenger cars. For a car placed in
                service in 2025, the cap was $20,200 with the special
                depreciation allowance and $12,200 without it. The limits are
                adjusted for inflation, so confirm the figure for the year your
                car goes into service.
              </li>
              <li>
                <strong className="text-aubergine">
                  Heavier vehicles play by different rules.
                </strong>{' '}
                Trucks and SUVs above 6,000 pounds gross vehicle weight are not
                subject to the passenger-car caps in the same way, which is
                where the &ldquo;6,000-pound rule&rdquo; comes from. Section 179
                for those SUVs still has its own limit, $31,300 for 2025 in
                Publication 463.
              </li>
              <li>
                <strong className="text-aubergine">
                  Business use has to stay above 50%.
                </strong>{' '}
                The faster write-offs need more than half the use to be
                business. Drop below that in a later year and some of the
                earlier deduction can come back as income.
              </li>
              <li>
                <strong className="text-aubergine">
                  Selling the car settles the account.
                </strong>{' '}
                Depreciation you took, including the part built into the
                standard mileage rate, reduces your basis. Sell for more than
                that reduced basis and part of the gain is taxable.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              If you are weighing a vehicle purchase around year-end, this is
              the one corner of car taxes where an hour of planning can be worth
              real money. It is also the corner where our{' '}
              <Link href="/services" className={linkClass}>
                tax planning and bookkeeping services
              </Link>{' '}
              earn their keep.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/silver-work-van-parked.webp`}
              alt="A plain silver compact cargo van with a blank license plate parked outside a long white modern building on a sunny day"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 6 */}
        <Section background="cream" id="mileage-log">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              The mileage log: what the IRS actually wants to see
            </h2>
            <p className="mt-4 text-body text-graphite">
              Topic 510 says you have to substantiate car expenses with
              adequate records. In practice, the log is the deduction. A
              perfect method choice with no log behind it is a very confident
              guess.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">For every business trip:</strong>{' '}
                the date, where you went, why it was business, and the miles.
              </li>
              <li>
                <strong className="text-aubergine">For the year:</strong>{' '}
                total miles on the car, so the business percentage can be
                worked out. An odometer photo on January 1 and December 31 is
                the cheapest insurance you will ever buy.
              </li>
              <li>
                <strong className="text-aubergine">For actual expenses:</strong>{' '}
                the receipts too. Gas, insurance, repairs and registration, plus
                the purchase or lease paperwork.
              </li>
              <li>
                <strong className="text-aubergine">For 2026 especially:</strong>{' '}
                dates that show which half of the year each trip was in, since
                the two halves use different rates.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The honest part: if you drive one car, use the standard rate and
              let a phone app record your trips, you probably do not need an
              accountant for this deduction. The app does the logging, the
              rate does the math, and the{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                rest of your small business tax deductions
              </Link>{' '}
              follow the same keep-the-record logic. Where we help is the
              messier stuff: two vehicles, an S corporation, a big purchase,
              or a year of driving reconstructed from a calendar. Our{' '}
              <Link href="/pricing" className={linkClass}>
                flat monthly pricing
              </Link>{' '}
              starts at $299 if that is you.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-skipping">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What an unlogged car actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Take an illustrative owner who drives 8,000 genuine business
              miles in 2026, split evenly across the year. At the standard
              rates, 4,000 miles at 72.5 cents plus 4,000 at 76 cents is a
              $5,940 deduction.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Now say there is no log, so the deduction gets skipped out of
              caution, or it gets claimed and then disallowed when the IRS
              asks for records that do not exist. At an illustrative combined
              income and self-employment tax rate of about 30%, that is roughly
              $1,780 of extra tax for one year. Your real rate may be higher or
              lower, and a disallowed claim can add penalties and interest on
              top.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              The fix costs about four seconds a trip. The van already did the
              driving. It deserves credit for it.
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
              As for Teresa: she logs the van&rsquo;s work trips on her phone
              now and leaves the soccer Saturdays off. The juice box, we are
              told, turned up in April. It did not qualify either.
            </p>

            <AuthorBio />
          </div>
        </Section>

        {/* RELATED */}
        <RelatedPosts
          items={[
            {
              href: '/blog/small-business-tax-deductions',
              eyebrow: 'Deductions',
              title: 'Small Business Tax Deductions for 2026',
              blurb:
                'The IRS test every write-off has to pass, plus meals, mileage, equipment and the records behind each one.',
            },
            {
              href: '/blog/home-office-deduction-requirements',
              eyebrow: 'Deductions',
              title: 'Home Office Deduction Requirements, Plainly Explained',
              blurb:
                'The two tests every home office has to pass, and why a qualifying one turns commutes into business miles.',
            },
            {
              href: '/blog/business-meal-deduction',
              eyebrow: 'Deductions',
              title: 'Business Meal Deduction Rules for 2026',
              blurb:
                'What is 50%, what is 100%, what is now zero, and the habit that keeps a receipt deductible.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Not sure which method wins for your car? Ask us.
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
