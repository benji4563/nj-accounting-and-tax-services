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

const SLUG = 'can-you-file-a-dog-on-your-taxes';
const TITLE = 'Can You File a Dog on Your Taxes? What Actually Counts';
const DESCRIPTION =
  'Can you file a dog on your taxes? Not as a dependent. But service animals, working dogs in a business and foster costs can be deductible. Here are the rules.';
const PUBLISHED = '2026-11-23';
const MODIFIED = '2026-11-23';
const HERO = `/blog/${SLUG}/hero-dog-lying-sunny-home-office.webp`;

const TOC = [
  { id: 'not-a-dependent', label: 'Why a dog cannot be a dependent' },
  { id: 'service-animals', label: 'Service animals: a medical expense' },
  { id: 'working-dogs', label: 'Working dogs in a business' },
  { id: 'hobby-or-business', label: 'Breeding and showing: hobby or business?' },
  { id: 'fostering', label: 'Fostering for a charity' },
  { id: 'what-does-not-count', label: 'The dog costs that never count' },
  { id: 'cost-of-guessing', label: 'What a creative dog deduction actually costs' },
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
        alt: 'A black and tan dog lying on a sunlit wooden floor under a home office desk, next to an office chair and a bag',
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
    q: 'Can you claim a dog as a dependent?',
    a: "No. The IRS defines a dependent as a qualifying child or a qualifying relative, and a dependent must be a U.S. citizen, resident alien or national, or a resident of Canada or Mexico. A pet does not meet those rules, however much it relies on you for support.",
  },
  {
    q: 'Are vet bills tax deductible?',
    a: "Vet bills for an ordinary pet are personal expenses and are not deductible. Vet costs for a guide dog or other service animal that assists a person with a disability can be included in medical expenses, and vet costs for a dog that works in your business can be a business expense.",
  },
  {
    q: 'Can I deduct my service dog?',
    a: "Yes, as a medical expense. IRS Publication 502 says you can include the costs of buying, training and maintaining a guide dog or other service animal that assists a person who is visually impaired, hearing disabled or has other physical disabilities, including food, grooming and veterinary care. You must itemize, and only medical expenses above 7.5% of your adjusted gross income are deductible.",
  },
  {
    q: 'Can a business deduct a guard dog?',
    a: "A dog that genuinely works in a business, such as a guard dog for a warehouse or a herding dog on a farm, can be a business expense, because its costs are ordinary and necessary for that business. A pet that lives at home and occasionally visits the office does not qualify.",
  },
  {
    q: 'Can I deduct the cost of fostering a dog?',
    a: "Possibly. If you foster for a qualified charitable organization and pay unreimbursed costs that are directly connected with that volunteer service, such as food and supplies for the foster animal, they may be deductible as a charitable contribution if you itemize. For expenses of $250 or more you need records and a written acknowledgment from the organization.",
  },
  {
    q: 'Is a dog adoption fee tax deductible?',
    a: "Usually not. An adoption fee is generally a payment for the dog you receive, not a gift. Only an amount you pay to a qualified charity above the value of what you receive in return could count as a contribution.",
  },
  {
    q: 'Is dog breeding income taxable?',
    a: "Yes. Income from breeding or selling dogs is taxable whether the activity is a business or a hobby. The difference is the expenses: a real business can deduct its ordinary and necessary costs, while hobby expenses can no longer be deducted.",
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
              <span>8 min read</span>
              <span aria-hidden>·</span>
              <span>Written by Njock</span>
            </div>
          </header>

          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={HERO}
              alt="A black and tan dog lying on a sunlit wooden floor under a home office desk, next to an office chair and a bag"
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
                <strong>Short answer:</strong> No, you cannot file a dog on your
                taxes as a dependent, because the IRS only allows qualifying
                children and qualifying relatives. Some dog costs can still be
                deductible: a guide dog or other service animal as a medical
                expense, a dog that genuinely works in your business as a
                business expense, and unreimbursed foster costs for a qualified
                charity as a donation.
              </p>
              <p className="mt-4 text-body text-graphite">
                Food, vet bills and grooming for an ordinary family pet are
                personal expenses and are not deductible.
              </p>
            </div>

            <p className="text-body text-graphite">
              It&rsquo;s February and Luis &mdash; I&rsquo;ll call him Luis
              &mdash; is gathering his tax paperwork. He runs a one-man
              landscaping business from home. On the floor under his desk, in a
              patch of sunlight, is Biscuit, who has eaten roughly $1,400 of
              premium kibble this year and once chewed through a client invoice.
            </p>
            <p className="mt-4 text-body text-graphite">
              Luis has one question. Biscuit relies on him for literally
              everything. Surely that makes her a dependent.
            </p>
            <p className="mt-4 text-body text-graphite">
              It doesn&rsquo;t. But the question is not as silly as it sounds,
              because a handful of dog costs really are deductible, and the line
              between those and Biscuit&rsquo;s kibble is worth knowing.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 1 */}
        <Section background="ivory" id="not-a-dependent">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Why a dog cannot be a dependent
            </h2>
            <p className="mt-4 text-body text-graphite">
              The IRS page on{' '}
              <SourceLink href="https://www.irs.gov/credits-deductions/individuals/dependents">
                who counts as a dependent
              </SourceLink>{' '}
              is short on this point. A dependent must be a qualifying child or
              a qualifying relative, and must be a U.S. citizen, resident alien
              or national, or a resident of Canada or Mexico. A dog is none of
              those things, whatever its passport photo suggests.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Support alone is not enough.</strong>{' '}
                Paying for everything a dog needs does not make it a qualifying
                relative. The rules are written for people.
              </li>
              <li>
                <strong className="text-aubergine">No dependent credits.</strong>{' '}
                That also rules out the child tax credit, the credit for other
                dependents and anything else tied to claiming a dependent.
              </li>
              <li>
                <strong className="text-aubergine">The exceptions are about what the dog does.</strong>{' '}
                Where a dog cost is deductible, it is because of the job the dog
                performs, not because of who the dog is to you.
              </li>
            </ul>
          </div>
        </Section>

        {/* BODY SECTION 2 */}
        <Section background="cream" id="service-animals">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Service animals: a medical expense
            </h2>
            <p className="mt-4 text-body text-graphite">
              <SourceLink href="https://www.irs.gov/publications/p502">
                IRS Publication 502 on medical and dental expenses
              </SourceLink>{' '}
              lets you include the costs of buying, training and maintaining a
              guide dog or other service animal that assists a person who is
              visually impaired, hearing disabled or has other physical
              disabilities. That covers food, grooming and veterinary care that
              keep the animal able to do its work.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">You have to itemize.</strong>{' '}
                Medical expenses go on Schedule A, so this only helps if your
                itemized deductions beat the standard deduction.
              </li>
              <li>
                <strong className="text-aubergine">Only the part above 7.5% of income counts.</strong>{' '}
                With an adjusted gross income of $60,000, the first $4,500 of
                total medical expenses does nothing. Only spending above that is
                deductible.
              </li>
              <li>
                <strong className="text-aubergine">Keep the paperwork.</strong>{' '}
                Training records and receipts show the animal is a service
                animal and what it cost to keep.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              A pet that makes you feel calmer after a long day is wonderful.
              On its own, it is not a service animal for this rule, and the IRS
              is unmoved by how good it is at listening.
            </p>
          </div>
        </Section>

        {/* INLINE IMAGE 1 */}
        <Section background="cream" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/dog-sleeping-beside-keyboard.webp`}
              alt="A shaggy grey dog resting its head on a white desk right beside a keyboard and mouse"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 3 */}
        <Section background="ivory" id="working-dogs">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Working dogs in a business
            </h2>
            <p className="mt-4 text-body text-graphite">
              The standard for any business deduction is that the cost is
              ordinary and necessary for your trade, the same test every expense
              in our guide to{' '}
              <Link href="/blog/small-business-tax-deductions" className={linkClass}>
                small business tax deductions
              </Link>{' '}
              has to pass. A dog can pass it when the dog has a real job.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Guard dogs.</strong> A dog
                that protects a warehouse, yard or shop after hours is doing a
                security job.
              </li>
              <li>
                <strong className="text-aubergine">Farm and herding dogs.</strong>{' '}
                Working livestock is work.
              </li>
              <li>
                <strong className="text-aubergine">Dogs that earn the income.</strong>{' '}
                A dog that appears in paid advertising work, or that is part of
                a dog training or breeding business, is part of how the business
                makes money.
              </li>
              <li>
                <strong className="text-aubergine">The office dog, usually not.</strong>{' '}
                A family pet that keeps you company in your home office is still
                a family pet. Being in the{' '}
                <Link href="/blog/home-office-deduction-requirements" className={linkClass}>
                  home office
                </Link>{' '}
                is not the same as working in it.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              Biscuit, for the record, supervises Luis&rsquo;s invoicing from a
              sunny spot on the floor. She has not caught a single error. That
              is not a job.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 4 */}
        <Section background="cream" id="hobby-or-business">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Breeding and showing: hobby or business?
            </h2>
            <p className="mt-4 text-body text-graphite">
              Plenty of people sell the odd litter of puppies or win prize money
              at shows. Whether that is a business or a hobby changes everything
              about the expenses. The IRS explains{' '}
              <SourceLink href="https://www.irs.gov/newsroom/heres-how-to-tell-the-difference-between-a-hobby-and-a-business-for-tax-purposes">
                how to tell a hobby from a business
              </SourceLink>
              : a business is run to make a profit, a hobby is done for
              enjoyment.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The income is taxable either way.</strong>{' '}
                Puppy sales and prize money get reported whether it is a
                business or a hobby.
              </li>
              <li>
                <strong className="text-aubergine">The expenses are not equal.</strong>{' '}
                A real business deducts its costs. Hobby expenses can no longer
                be deducted, so a hobby breeder pays tax on the income with
                nothing to offset it.
              </li>
              <li>
                <strong className="text-aubergine">Act like a business if it is one.</strong>{' '}
                A separate account, real records, a plan to make a profit and
                time spent on it all point toward business.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              One litter a decade because your dog charmed the neighbour&rsquo;s
              dog is not a breeding business. It is a romance with paperwork.
            </p>
          </div>
        </Section>

        {/* BODY SECTION 5 */}
        <Section background="ivory" id="fostering">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              Fostering for a charity
            </h2>
            <p className="mt-4 text-body text-graphite">
              Fostering is volunteer work, and the IRS treats it that way.{' '}
              <SourceLink href="https://www.irs.gov/publications/p526">
                IRS Publication 526 on charitable contributions
              </SourceLink>{' '}
              says you cannot deduct the value of your time, but you may deduct
              amounts you pay while volunteering for a qualified organization if
              they are unreimbursed, directly connected with the service, only
              incurred because of it, and not personal or family expenses.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">The charity must be qualified.</strong>{' '}
                Fostering for a registered rescue counts. Taking in a stray on
                your own does not.
              </li>
              <li>
                <strong className="text-aubergine">Only the foster animal&rsquo;s costs.</strong>{' '}
                Food, supplies and vet bills for the foster dog, not for your own
                dog who has suddenly developed opinions about the newcomer.
              </li>
              <li>
                <strong className="text-aubergine">$250 or more needs paperwork.</strong>{' '}
                You need records of the spending and a written acknowledgment
                from the organization, received by the time you file.
              </li>
              <li>
                <strong className="text-aubergine">You still have to itemize</strong>{' '}
                for this to reduce your tax.
              </li>
            </ul>
          </div>
        </Section>

        {/* INLINE IMAGE 2 */}
        <Section background="ivory" className="!py-0">
          <figure className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-card">
            <Image
              src={`/blog/${SLUG}/labrador-on-leash-indoors.webp`}
              alt="A calm yellow Labrador lying on a light tiled floor indoors, wearing a black collar with a leash attached"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </figure>
        </Section>

        {/* BODY SECTION 6 */}
        <Section background="cream" id="what-does-not-count">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-aubergine">
              The dog costs that never count
            </h2>
            <p className="mt-4 text-body text-graphite">
              For most households the honest answer is short. The family dog is
              a personal expense, like a gym membership or a very enthusiastic
              alarm clock.
            </p>
            <ul className="mt-8 space-y-4 text-body text-graphite">
              <li>
                <strong className="text-aubergine">Food, toys and treats</strong>{' '}
                for a pet.
              </li>
              <li>
                <strong className="text-aubergine">Routine vet bills, insurance and grooming</strong>{' '}
                for a pet.
              </li>
              <li>
                <strong className="text-aubergine">Boarding and dog walkers</strong>{' '}
                while you are away, even on a business trip.
              </li>
              <li>
                <strong className="text-aubergine">Adoption fees,</strong>{' '}
                generally, because you receive the dog in return.
              </li>
            </ul>
            <p className="mt-6 text-body text-graphite">
              The honest part: if your dog is a much-loved pet and nothing more,
              you do not need an accountant to settle this one. The answer is
              no, and you can stop looking. If your dog really does work, in a
              business or as a service animal, or you foster regularly, the
              rules are worth getting right, and our{' '}
              <Link href="/services" className={linkClass}>
                tax preparation and bookkeeping services
              </Link>{' '}
              can sort the records for you.
            </p>
          </div>
        </Section>

        {/* EMPHASIS */}
        <Section background="aubergine" id="cost-of-guessing">
          <div className="container-prose">
            <h2 className="font-display text-h2 text-ivory">
              What a creative dog deduction actually costs
            </h2>
            <p className="mt-4 text-body text-ivory/85">
              Say a sole proprietor books $1,400 of pet food and vet bills as a
              business expense because the dog lives where the business is run.
              At an illustrative combined income and self-employment tax rate of
              about 30%, that saves around $420 on the return.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              If the IRS asks about it, the $420 comes back with interest and
              possibly a penalty, and a deduction that looks personal invites
              questions about the rest of the return. That is a lot of exposure
              for the price of a few bags of kibble.
            </p>
            <p className="mt-4 text-body text-ivory/85">
              Luis left Biscuit off his return. She did not seem to mind. She
              had found a new patch of sun.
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
              Have a stranger question than this one? We have probably heard it.
              Our{' '}
              <Link href="/pricing" className={linkClass}>
                flat monthly pricing
              </Link>{' '}
              starts at $299, with email answers within four business hours.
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
                'The ordinary-and-necessary test every write-off has to pass, plus the records behind each one.',
            },
            {
              href: '/blog/home-office-deduction-requirements',
              eyebrow: 'Deductions',
              title: 'Home Office Deduction Requirements, Plainly Explained',
              blurb:
                'The two tests every home office has to pass, whoever is asleep under the desk.',
            },
            {
              href: '/blog/do-babysitters-have-to-pay-taxes',
              eyebrow: 'Tax questions',
              title: 'Do Babysitters Have to Pay Taxes?',
              blurb:
                'Another everyday question with a more interesting answer than you would expect.',
            },
          ]}
        />

        {/* CTA */}
        <Section background="blush">
          <div className="container-prose text-center">
            <h2 className="font-display text-h2 text-aubergine">
              Got a tax question you feel silly asking? Ask us anyway.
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
