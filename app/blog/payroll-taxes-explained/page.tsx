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

const SLUG = 'payroll-taxes-explained';
const TITLE = 'Payroll Taxes Explained: Who Pays What in 2026';
const DESCRIPTION =
  'Payroll taxes explained in plain English: what is withheld, what the employer pays on top, the 2026 rates and wage base, and a worked $50,000 example.';
const PUBLISHED = '2026-11-23';
const MODIFIED = '2026-11-23';
const HERO = `/blog/${SLUG}/hero-hand-calculator-notes-desk.webp`;

const TOC = [
  { id: 'what-they-are', label: 'What payroll taxes actually are' },
  { id: 'employee-side', label: 'The employee side: what comes out of the paycheck' },
  { id: 'employer-side', label: 'The employer side: what you pay on top' },
  { id: 'worked-example', label: 'One $50,000 employee, worked through' },
  { id: 'deposits-and-forms', label: 'Deposits, forms and the trust fund idea' },
  { id: 'who-is-exempt', label: 'Owners, contractors and when payroll tax does not apply' },
  { id: 'cost-of-getting-it-wrong', label: 'What late payroll tax actually costs' },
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
        alt: 'Top view of a hand pressing keys on a large black calculator beside a notebook full of handwritten sums',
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
    q: 'What are payroll taxes?',
    a: "Payroll taxes are the taxes tied to wages you pay employees. They include federal income tax withholding, Social Security and Medicare taxes, federal unemployment tax (FUTA), and state taxes such as state unemployment insurance. Some are withheld from the employee's pay and some are paid by the employer on top of wages.",
  },
  {
    q: 'What percentage of payroll taxes does the employer pay?',
    a: "The employer pays 6.2% Social Security tax on wages up to the annual wage base and 1.45% Medicare tax on all wages, matching what is withheld from the employee. The employer also pays FUTA, which is 6.0% of the first $7,000 of each employee's wages but usually 0.6% after the state unemployment credit, plus state unemployment tax at a rate set by the state.",
  },
  {
    q: 'What is the Social Security wage base for 2026?',
    a: "For 2026, Social Security tax applies to the first $184,500 of an employee's wages. Wages above that amount are not subject to Social Security tax for the year. Medicare tax has no wage limit.",
  },
  {
    q: 'What is the Additional Medicare Tax?',
    a: "The Additional Medicare Tax is an extra 0.9% withheld from an employee's wages above $200,000 in a calendar year, regardless of filing status. The employer must withhold it, but there is no employer match.",
  },
  {
    q: 'Do I pay payroll taxes on independent contractors?',
    a: "No. You do not withhold income tax or pay Social Security, Medicare or FUTA on payments to genuine independent contractors. Instead, you may need to file a Form 1099-NEC for them. Contractors pay self-employment tax on their own earnings.",
  },
  {
    q: 'Do sole proprietors pay payroll tax on themselves?',
    a: "No. A sole proprietor is not an employee of their own business, so there is no payroll on the owner. Instead, the owner pays self-employment tax of 15.3% on 92.35% of net earnings if those earnings are $400 or more, usually through quarterly estimated payments.",
  },
  {
    q: 'Which forms report payroll taxes?',
    a: "Most employers file Form 941 every quarter to report withheld income tax and Social Security and Medicare taxes, Form 940 once a year for FUTA, and Forms W-2 and W-3 after year end. State payroll returns are filed separately with the state.",
  },
  {
    q: 'When is Form 940 due?',
    a: "Form 940 is due January 31 for the previous year. If you deposited all your FUTA tax when it was due, you have until February 10 to file.",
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
              alt="Top view of a hand pressing keys on a large black calculator beside a notebook full of handwritten sums"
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
                <strong>Short answer:</strong> Payroll taxes explained simply:
                they are the taxes on wages, split between the employee and the
                employer. The employee has federal income tax, 6.2% Social
                Security and 1.45% Medicare withheld from pay. The employer
                matches the 6.2% and 1.45%, and also pays federal and state
                unemployment tax on top of wages.
              </p>
              <p className="mt-4 text-body text-graphite">
                For 2026, Social Security tax stops at $184,500 of wages per
                employee, Medicare has no cap, and wages above $200,000 carry an
                extra 0.9% Medicare withholding with no employer match.
              </p>
            </div>

            <p className="text-body text-graphite">
              It&rsquo;s a Friday afternoon and Marcus &mdash; I&rsquo;ll call
              him Marcus &mdash; has just run payroll for the first time. He
              owns a small print shop, he hired his first two employees last
              month, and he agreed to pay each of them $20 an hour. Simple. Then
              the payroll app showed him two numbers: what his people would take
              home, and what the payroll would actually cost him.
            </p>
            <p className="mt-4 text-body text-graphite">
              Neither number was the one he had in his head.
            </p>
            <p className="mt-4 text-body text-graphite">
              Marcus isn&rsquo;t bad at math. Nobody tells new employers that a
              wage is really three numbers wearing one name tag. Here is what
              sits between the gross wage, the paycheck and the real cost.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 1 */}
        <Section background="ivory" id="what-they-are">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              What payroll taxes actually are
            </h2>
            <p className="mt-4 text-body text-graphite">
              &ldquo;Payroll taxes&rdquo; is a bucket label. Inside the bucket
              are four or five separate taxes, each with its own rate, its own
              limit and its own form. Some belong to the employee and you only
              hold them on the way through. Others are yours alone.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Federal income tax withholding.</strong>{' '}
                Employee money. The amount depends on the wage and on the Form
                W-4 your employee filled in.
              </li>
              <li>
                <strong className="text-aubergine">Social Security tax.</strong>{' '}
                6.2% from the employee and 6.2% from you, up to the yearly wage
                base.
              </li>
              <li>
                <strong className="text-aubergine">Medicare tax.</strong> 1.45%
                from the employee and 1.45% from you, on every dollar, with no
                cap.
              </li>
              <li>
                <strong className="text-aubergine">Federal unemployment tax (FUTA).</strong>{' '}
                Employer only. Nothing comes out of the paycheck for it.
              </li>
              <li>
                <strong className="text-aubergine">State taxes.</strong> State
                unemployment insurance almost everywhere, state income tax
                withholding in most states, and in some states extra items such
                as disability or paid family leave. The rules vary by state, so
                this is the part to check for where your employees work.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Social Security and Medicare together are often called FICA, after
              the law that created them. You will see the acronym on pay stubs,
              usually right next to the employee&rsquo;s quiet sigh.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 2 */}
        <Section background="cream" id="employee-side">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              The employee side: what comes out of the paycheck
            </h2>
            <p className="mt-4 text-body text-graphite">
              The rates come straight from{' '}
              <SourceLink href="https://www.irs.gov/taxtopics/tc751">
                IRS Topic 751 on Social Security and Medicare withholding
              </SourceLink>
              . The employee&rsquo;s share is 6.2% for Social Security and 1.45%
              for Medicare, 7.65% in all. For 2026, Social Security only applies
              to the first $184,500 an employee earns, so the most any one
              employee pays toward it this year is $11,439.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Medicare keeps going.</strong>{' '}
                There is no wage base for Medicare. The 1.45% applies to the
                first dollar and the last.
              </li>
              <li>
                <strong className="text-aubergine">High earners get an extra 0.9%.</strong>{' '}
                Once an employee&rsquo;s wages pass $200,000 in a calendar year,
                you withhold the Additional Medicare Tax on everything above
                that, whatever their filing status. You do not match it.
              </li>
              <li>
                <strong className="text-aubergine">Income tax withholding is the moving part.</strong>{' '}
                It follows the employee&rsquo;s Form W-4 and the IRS tables, so
                two people on the same wage can take home different amounts.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              None of this is your money, which is the single most important
              thing to understand about payroll. You are holding it for your
              employee and the government, the way a friend holds your phone
              while you are on a ride. Spending it is not an option, however
              tight the month feels.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/hands-highlighting-payroll-documents.webp`}
              alt="Overhead view of two hands on a dark wooden desk, one marking printed figures with an orange highlighter, with pens and loose papers nearby"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 3 */}
        <Section background="ivory" id="employer-side">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              The employer side: what you pay on top
            </h2>
            <p className="mt-4 text-body text-graphite">
              This is the part that surprises new employers, because none of it
              shows on the paycheck. It comes out of the business on top of the
              wage you agreed.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The FICA match.</strong>{' '}
                6.2% Social Security up to the $184,500 wage base and 1.45%
                Medicare on all wages, exactly matching the employee.
              </li>
              <li>
                <strong className="text-aubergine">FUTA, which is smaller than it looks.</strong>{' '}
                According to{' '}
                <SourceLink href="https://www.irs.gov/taxtopics/tc759">
                  IRS Topic 759 on Form 940
                </SourceLink>
                , FUTA is 6.0% of the first $7,000 of each employee&rsquo;s
                wages. If you pay your state unemployment tax in full and on
                time, you usually get a credit of up to 5.4%, which leaves 0.6%,
                or $42 per employee for the year. Employers in a state the
                government treats as a credit reduction state get a smaller
                credit.
              </li>
              <li>
                <strong className="text-aubergine">State unemployment tax.</strong>{' '}
                Your state sets your rate and its own wage base. New employers
                usually start on a standard rate and the rate moves with your
                history of claims.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              So a wage is never just the wage. If that sentence feels like it
              should come with a small violin, you have run payroll before.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 4 */}
        <Section background="cream" id="worked-example">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              One $50,000 employee, worked through
            </h2>
            <p className="mt-4 text-body text-graphite">
              Here is one illustrative full-time employee on a $50,000 salary
              in 2026. Income tax withholding is left out because it depends on
              the employee&rsquo;s W-4, and state taxes are left out because
              they depend on the state.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Withheld from the employee:</strong>{' '}
                Social Security $3,100 and Medicare $725. That is $3,825 in
                FICA, before any income tax.
              </li>
              <li>
                <strong className="text-aubergine">Paid by you on top:</strong>{' '}
                your matching Social Security $3,100, Medicare $725 and FUTA $42,
                assuming the full state credit. That is $3,867, plus your state
                unemployment tax.
              </li>
              <li>
                <strong className="text-aubergine">The real cost of the job:</strong>{' '}
                at least <strong className="text-aubergine">$53,867</strong> for
                a $50,000 salary, before state unemployment tax, workers&rsquo;
                compensation insurance and any benefits.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A quick rule of thumb for budgeting a new hire: add at least 7.65%
              to the wage for federal payroll tax, then add your state costs and
              insurance on top. If you price your work off the bare wage, the
              difference comes out of your profit, quietly, every single pay
              period. Our step-by-step guide to{' '}
              <Link href="/blog/how-to-do-payroll-for-a-small-business" className={linkClass}>
                how to do payroll for a small business
              </Link>{' '}
              walks the same math through a single paycheck.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 5 */}
        <Section background="ivory" id="deposits-and-forms">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Deposits, forms and the trust fund idea
            </h2>
            <p className="mt-4 text-body text-graphite">
              Payroll tax is paid in two steps. You deposit the money on a
              schedule, then you file a return that shows what the deposits
              were for. All federal tax deposits are made electronically, through
              your IRS business tax account, IRS Direct Pay for businesses or
              EFTPS.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Form 941, every quarter.</strong>{' '}
                It reports withheld income tax plus both halves of Social
                Security and Medicare. Our plain guide to{' '}
                <Link href="/blog/what-is-form-941" className={linkClass}>
                  what Form 941 is
                </Link>{' '}
                covers the line-by-line.
              </li>
              <li>
                <strong className="text-aubergine">Form 940, once a year.</strong>{' '}
                It reports FUTA. It is due January 31, or February 10 if every
                FUTA deposit was made on time. If your FUTA owed passes $500 in
                a year, you deposit at least quarterly, by the last day of the
                month after the quarter ends.
              </li>
              <li>
                <strong className="text-aubergine">W-2s and W-3, after year end.</strong>{' '}
                One W-2 per employee, plus the W-3 summary to the Social Security
                Administration.
              </li>
              <li>
                <strong className="text-aubergine">State returns, separately.</strong>{' '}
                State withholding and unemployment returns run on the
                state&rsquo;s own calendar.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The withheld taxes are called trust fund taxes, because you hold
              them in trust. The IRS treats unpaid trust fund taxes far more
              seriously than an ordinary late bill, and the people responsible
              for paying them can be held personally liable. It is the one tax
              where &ldquo;the business owes it, not me&rdquo; stops being true.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/tax-folder-colorful-numbers.webp`}
              alt="Colourful plastic numbers scattered across a pale pink folder with the word taxes printed on its flap"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 6 */}
        <Section background="cream" id="who-is-exempt">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Owners, contractors and when payroll tax does not apply
            </h2>
            <p className="mt-4 text-body text-graphite">
              Not everyone who gets paid by your business goes through payroll.
              Getting this wrong in either direction is expensive, which is a
              phrase we would put on a mug if we sold mugs.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Sole proprietors are not on payroll.</strong>{' '}
                You cannot be your own employee. Instead, under{' '}
                <SourceLink href="https://www.irs.gov/taxtopics/tc554">
                  IRS Topic 554 on self-employment tax
                </SourceLink>
                , you pay 15.3% on 92.35% of your net earnings once they reach
                $400, and you can deduct half of it. Our guide on{' '}
                <Link href="/blog/how-to-pay-yourself-as-a-small-business-owner" className={linkClass}>
                  how to pay yourself as a small business owner
                </Link>{' '}
                covers how that changes by business structure.
              </li>
              <li>
                <strong className="text-aubergine">S corporation owners usually are.</strong>{' '}
                If you work in your S corporation, you are its employee and your
                salary runs through payroll like anyone else&rsquo;s.
              </li>
              <li>
                <strong className="text-aubergine">Independent contractors are not.</strong>{' '}
                No withholding and no FICA or FUTA. You may owe them a 1099-NEC
                instead. If you are not sure which side of the line someone is
                on, start with{' '}
                <Link href="/blog/who-gets-a-1099" className={linkClass}>
                  who gets a 1099
                </Link>
                .
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The honest part: if you have one or two employees on a simple
              salary, a reputable payroll app will calculate, deposit and file
              most of this for you, and you may not need an accountant for
              payroll at all. Where we help is everything around it, such as
              employees in more than one state, an S corporation owner&rsquo;s
              salary, or a quarter that has already gone wrong. Our{' '}
              <Link href="/services" className={linkClass}>
                bookkeeping and payroll support
              </Link>{' '}
              is built for exactly those.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-getting-it-wrong">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What late payroll tax actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Payroll tax is the bill that grows fastest when it is ignored.
              Late deposits draw failure-to-deposit penalties that climb the
              longer they sit, late returns draw their own penalties, and
              interest runs on top of both.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Take the $50,000 employee above. Every year that one job carries
              $3,825 withheld from the employee and $3,825 in your matching
              FICA. With five employees like that, around $38,000 a year passes
              through your hands on its way to the IRS. Borrowing from it during
              a slow month feels temporary. It almost never is.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Marcus, for the record, now keeps a separate account for payroll
              tax and moves the money the day he runs payroll. It is the dullest
              habit in his business. It is also the one that lets him sleep.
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
              If you would rather someone else watched the deposit calendar, our{' '}
              <Link href="/pricing" className={linkClass}>
                flat monthly pricing
              </Link>{' '}
              starts at $299, and we answer email within four business hours.
            </p>

            <AuthorBio />
          </div>
        </Section>

        {/* RELATED */}
        <RelatedPosts
          items={[
            {
              href: '/blog/how-to-do-payroll-for-a-small-business',
              eyebrow: 'Payroll',
              title: 'How to Do Payroll for a Small Business',
              blurb:
                'The five-item setup list, pay schedules, a worked paycheck and the deposits and forms that follow.',
            },
            {
              href: '/blog/what-is-form-941',
              eyebrow: 'Payroll',
              title: 'What Is Form 941?',
              blurb:
                'The quarterly payroll return, what goes on it, when it is due and what happens if it is late.',
            },
            {
              href: '/blog/how-to-pay-yourself-as-a-small-business-owner',
              eyebrow: 'Payroll',
              title: 'How to Pay Yourself as a Small Business Owner',
              blurb:
                'Owner draws, guaranteed payments and S corporation salaries, and how much to take out.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Hiring your first employee? Talk it through first.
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
