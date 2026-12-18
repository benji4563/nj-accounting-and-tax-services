/**
 * Single source of truth for the blog index.
 *
 * Extracted from app/blog/page.tsx on 2026-09-25 so that the blog index, the
 * RSS feed (app/rss.xml/route.ts) and the sitemap all read the same list
 * instead of drifting apart. Add a new post here once; every consumer picks
 * it up.
 *
 * Keep newest-first — the index, the feed and `latestPosts()` all rely on
 * that ordering rather than re-sorting.
 */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  minutes: number;
  cover: string;
  coverAlt: string;
  /**
   * The LinkedIn post copy for this article.
   *
   * This is NOT the excerpt and NOT a summary — it is its own piece of
   * writing, run through the `anthropic-skills:seo-blog-humor-style` skill,
   * with its own hook, analogy and callback. Accounting is a boring niche;
   * funny and interesting is the differentiator, and a feed-templated post
   * throws that away.
   *
   * It is published in the RSS feed as `<content:encoded>`, which is what the
   * "RSS by Zapier" trigger maps onto LinkedIn's Update Content field. That
   * is why the good copy lives here rather than only in a routine's report:
   * Zapier polls the feed from its own cloud, so posting keeps working when
   * this machine is closed.
   *
   * Constraints, enforced by scripts/post_to_linkedin.py and by LinkedIn:
   *   - 3,000 characters max
   *   - no unescaped `(` or `)` — LinkedIn's Little Text Format treats them as
   *     reserved. Easiest fix is to write copy that needs none.
   *
   * Optional: a post without it falls back to the excerpt in the feed, which
   * still works but reads flat.
   */
  linkedin?: string;
};

export const POSTS: Post[] = [
  {
    slug: 'why-do-i-owe-state-tax',
    title: 'Why Do I Owe State Tax? The Real Reasons and the Fixes',
    excerpt:
      'Why do I owe state tax when my federal return is fine? Because state tax is withheld and calculated separately. The five causes: a state withholding form never filed, a move or remote job across state lines, city income tax, 1099 income with no state estimates, and state rules that differ from federal ones. Sourced to California, Ohio and Texas agencies.',
    date: '2026-12-18',
    minutes: 9,
    cover: '/blog/why-do-i-owe-state-tax/hero-atlas-us-states-map.webp',
    coverAlt:
      'An open atlas lying on a table, showing a map of the United States with each state printed in a different colour',
    linkedin: `The federal return finishes. Small refund. A quiet fist pump at the kitchen table.

Then the software moves on to the state return, thinks for a second, and asks for a few thousand dollars.

If that was you this year, here is what nobody mentions: you have two tax collectors, and they do not compare notes.

Think of it as two tabs at two bars on the same street. Paying the first one in full does not settle the second, however nicely you explain it to the second bartender.

The usual reasons the state tab runs up:
→ In many states your W-4 only sets federal withholding. California says so outright: with no state DE 4 on file, you are withheld as Single with zero allowances.
→ You work remotely for a company in another state, and payroll still thinks you live there.
→ You freelance or have 1099 income, so nobody withheld state tax either.
→ Your state does not copy your federal return. California, for one, does not allow the federal HSA deduction.

Bonus fact: California's estimated tax payments are 30%, 40%, 0% and 30% of the year. One of the deadlines asks you to pay nothing at all. We find this more exciting than is probably healthy.

If you have one job in one state and simply never filled in the state form, honestly, you do not need us. One form handed to payroll fixes it.

The full guide, with the state sources:

https://njaccountstax.com/blog/why-do-i-owe-state-tax

Fix the form once, and next spring the fist pump lasts through both returns.

#SmallBusiness #StateTaxes #RemoteWork #TaxTips #Freelancing`,
  },
  {
    slug: 'deductions-for-business-expenses',
    title: 'Deductions for Business Expenses: How and When They Count',
    excerpt:
      'Deductions for business expenses let you subtract ordinary and necessary business costs from your income before tax is figured. What qualifies, the business costs that never do, when equipment and start-up costs must be spread over years, which year a prepaid bill lands in, and which Schedule C line each cost goes on in 2026. Sourced to the IRS.',
    date: '2026-12-16',
    minutes: 10,
    cover: '/blog/deductions-for-business-expenses/hero-accordion-file-box-desk.webp',
    coverAlt:
      'Overhead view of an open pale-blue accordion file box full of papers, sitting on a light wooden desk',
    linkedin: `Every small business owns an accordion file with twelve labelled pockets.

Every receipt is in the front one.

Then December arrives, and the plan is to type the whole pile into "business expenses" and go home.

The trouble is that a business expense has to answer three questions, not one. Is it deductible? Which year does it belong to? Where does it go?

Think of it as a sandwich versus a fridge. The sandwich gets used up this year, so you deduct it this year. The fridge works for years, so the tax code wants it spread out, unless a rule lets you deduct it sooner.

A few that surprise people:
→ A parking ticket from a business errand is never deductible. A late-delivery penalty you owe a customer under a contract generally is.
→ Pay a year of insurance on October 1 and, on the cash method, only three months belong on this year's return.
→ Items up to $2,500 each can usually be deducted at once if you make the de minimis election.
→ In your first year you can elect to deduct up to $5,000 of start-up costs. The rest is spread over 180 months.

In the interest of full disclosure, our own fee is a deductible expense too. It goes on line 17 of Schedule C. We checked before writing this, which is the most accountant thing we have done all week.

The full guide, with the IRS sources:

https://njaccountstax.com/blog/deductions-for-business-expenses

Use the pockets. The accordion file was deductible too.

#SmallBusiness #SmallBusinessTaxes #TaxDeductions #Bookkeeping #SmallBusinessOwner`,
  },
  {
    slug: 'what-are-write-offs',
    title: 'What Are Write Offs? A Plain Guide With Real Math',
    excerpt:
      'Write offs are expenses you subtract from your income before tax is figured, so you pay tax on less. What one is really worth, worked out for an employee and a self-employed owner, common examples, write-offs vs credits, and why a cash-basis business generally cannot deduct an unpaid invoice. Sourced to the IRS.',
    date: '2026-12-14',
    minutes: 9,
    cover: '/blog/what-are-write-offs/hero-cash-receipts-calculator-desk.webp',
    coverAlt:
      'Overhead view of a wooden desk with dollar bills, orange and white receipts, a blue calculator and an open notebook, as someone counts cash',
    linkedin: `Somewhere right now, a small-business owner is holding a $1,200 espresso machine and saying four words to nobody in particular.

"It's a write-off."

Here is the thing nobody says back. A write-off is not a refund. It is a coupon for the tax on the money, not for the thing you bought.

Think of it like a store coupon that only knocks off your tax rate, and only works on things you genuinely needed for the business.

The math, for a self-employed person in the 22% federal bracket:
→ A $1,000 business expense saves about $141 in self-employment tax
→ Plus about $204 in federal income tax
→ Roughly $345 saved. The other $655 is still gone.

Two more things that surprise people:
→ A tax credit beats a deduction of the same size, because it comes off the bill, not the income.
→ On the cash method, an invoice a client never paid generally can't be deducted. It was never counted as income, so there is no tax to take back. IRS Topic 453 spells it out.

In fairness to the phrase, our own fees are a write-off for your business. We are trying very hard to be the useful kind.

The full guide, with examples and the bookkeeping meaning of write-off too:

https://njaccountstax.com/blog/what-are-write-offs

#SmallBusiness #TaxTips #SelfEmployed #Bookkeeping

As for the espresso machine, it went back on the shelf. The dog it was meant to impress never noticed.`,
  },
  {
    slug: 'self-employed-tax-deductible-items',
    title: 'Self Employed Tax Deductible Items: The 2026 List',
    excerpt:
      'Self employed tax deductible items come in two groups: Schedule C business expenses such as supplies, software, mileage, a home office and half of meals, and the deductions only the self-employed get, from half of self-employment tax to health insurance, SEP or solo 401(k) contributions and the QBI deduction. The traps, the records, and when to get help. Sourced to the IRS.',
    date: '2026-12-12',
    minutes: 10,
    cover: '/blog/self-employed-tax-deductible-items/hero-cash-calculator-tax-forms-desk.webp',
    coverAlt:
      'Overhead view of hands counting dollar bills over a wooden desk covered in printed financial forms, with a black calculator and a laptop',
    linkedin: `Every freelancer has a sandwich.

Not a real one. A sandwich-shaped hope. The $14 lunch you ate while thinking about a client, now sitting in your bank app, waiting to be promoted to a business expense.

It will not be promoted. But something better is probably being ignored.

Self-employed deductions live in two drawers of the same desk.

The top drawer is Schedule C, the one everyone opens in April: supplies, software, advertising, business mileage at 72.5 cents a mile for January to June 2026 and 76 cents from July, the business share of your phone, a home office used only for work, half of business meals.

The bottom drawer is the one nobody mentions:
→ Half of your self-employment tax, deductible per IRS Topic 554
→ Health insurance premiums for you, your spouse and dependents, unless you could have joined an employer-subsidized plan that month
→ SEP or solo 401k contributions
→ The qualified business income deduction, up to 20%, whether or not you itemize

Why it matters: a forgotten $2,000 expense in the 22% bracket costs roughly $690 in federal tax, because it gets taxed twice, once as income and once as self-employment earnings.

Full disclosure: our fees are deductible for your business. It is the only time we will call ourselves a write-off and mean it nicely.

The full list, the traps, and the records each item needs, sourced to the IRS:

https://njaccountstax.com/blog/self-employed-tax-deductible-items

#SelfEmployed #Freelancer #TaxDeductions #SmallBusiness

The sandwich stays personal. Eat it anyway. You have a bottom drawer to open.`,
  },
  {
    slug: 'what-can-i-write-off-on-my-taxes',
    title: 'What Can I Write Off on My Taxes? A Plain 2026 Guide',
    excerpt:
      'What can I write off on my taxes? It depends on how you earn. The 2026 standard deduction, what is worth itemizing, the write-offs you get without itemizing including the new 2025 to 2028 tips, overtime, car loan and senior deductions, what self-employed people can deduct, what never counts, and when to get help. Sourced to the IRS.',
    date: '2026-12-07',
    minutes: 10,
    cover: '/blog/what-can-i-write-off-on-my-taxes/hero-cash-receipts-calculator-desk.webp',
    coverAlt:
      'Overhead view of hands holding dollar bills over a wooden desk, with a blue calculator, a notebook, a glass of water and orange and white receipts spread out',
    linkedin: `Somewhere right now, a person is holding a receipt for running shoes up to the light, building a legal argument.

They did take a work call on a jog once. That has to count.

It does not. And neither does most of what gets called a write-off at barbecues.

Here is the thing nobody at the barbecue mentions: a write-off is a coupon, not a refund. It lowers the income you are taxed on. It does not hand back what you spent.

A $1,000 write-off at a 22% federal bracket saves about $220. You are still out the other $780.

What actually counts depends on how you earn:

→ W-2 employees mostly take the standard deduction. For 2026 that is $16,100 single and $32,200 married filing jointly, per the IRS.
→ Self-employed people can also deduct ordinary and necessary business costs: supplies, software, business mileage at 72.5 cents a mile for January to June 2026, half of business meals, a qualifying home office.
→ New for 2025 through 2028: qualified tips up to $25,000, overtime up to $12,500, car loan interest up to $10,000 and an extra $6,000 for people 65 and over. All without itemizing. All with income limits.
→ Never deductible: your commute, clothes you could wear to dinner, groceries, the gym.

Full disclosure: our fees are a deductible business expense for your business. It is the only time we will ever describe ourselves as a discount.

The new guide sorts it by who you are, with every figure sourced to the IRS:

https://njaccountstax.com/blog/what-can-i-write-off-on-my-taxes

#SmallBusiness #TaxDeductions #SelfEmployed #TaxTips

The running shoes, sadly, remain a personal expense. They can still run to the mailbox when the refund arrives.`,
  },
  {
    slug: 'why-do-i-owe-taxes',
    title: 'Why Do I Owe Taxes? The Real Reasons and How to Fix Them',
    excerpt:
      'Why do I owe taxes? Because less was paid in during the year than the tax on your return. The common causes for W-2 employees and the self-employed, including 15.3% self-employment tax, the $1,000 and 90% penalty rules, what to do if you owe now, and how to stop it next year. Sourced to the IRS.',
    date: '2026-12-05',
    minutes: 9,
    cover: '/blog/why-do-i-owe-taxes/hero-taxes-card-on-1040-forms.webp',
    coverAlt:
      'A white card printed with the word TAXES lying on blank Form 1040 pages, with a grey pencil and an orange calculator on a marble desk',
    linkedin: `There is a special silence that falls over a kitchen when the tax software stops spinning and the number at the top turns red.

You had already spent the refund in your head. New clippers. A weekend away. Whatever it was, it is now a payment to the IRS.

If that was you last spring, you did not fill in the form wrong. You just met the part of the tax system nobody explains: it is pay-as-you-go.

Think of it like a bar tab. The IRS expects you to pay as you order, through paycheck withholding or quarterly estimates. Your return is just the bartender adding it up at closing time. A refund means you overpaid the tab. Owing means you ran one.

The usual reasons the tab runs up:

- A W-4 that never caught up with a new job, a marriage or a baby.
- Two jobs or two earners, each withholding as if it were the only income.
- Freelance or 1099 income with no tax taken out at all.
- Self-employment tax: 15.3% for Social Security and Medicare, on top of income tax, because you are now both the employee and the employer.

That last one is the big surprise for anyone who went out on their own this year. Nobody sends a warning. The van, the chair, the laptop all get paid for. The IRS gets paid in April, all at once.

If your problem is just an old W-4, honestly, you do not need us. The IRS Withholding Estimator fixes it in twenty minutes. If you run your own business, that is where we come in. We get a little too excited about turning a scary April into four boring quarterly payments.

Fix the timing, and next spring you buy the clippers.

Why you owe, whether there is a penalty, and how to stop it next year, with IRS sources:
https://njaccountstax.com/blog/why-do-i-owe-taxes

#SmallBusiness #SelfEmployed #TaxTips #Freelancing #EstimatedTaxes`,
  },
  {
    slug: 'what-are-back-taxes',
    title: 'What Are Back Taxes? How They Grow and How to Fix Them',
    excerpt:
      'What are back taxes? Past-year taxes that were filed but not paid, never filed, or underreported. How the 5% late-filing and 0.5% late-payment penalties and interest grow, how to find out what you owe, payment plans, penalty relief, and when to get help. Sourced to the IRS.',
    date: '2026-12-04',
    minutes: 9,
    cover: '/blog/what-are-back-taxes/hero-income-tax-envelope-on-pile-of-mail.webp',
    coverAlt:
      'A white envelope with INCOME TAX handwritten in red, a red pen lying across it, on top of a loose pile of plain white envelopes',
    linkedin: `Every kitchen has the drawer. Rubber bands. A charger for a phone you no longer own. One AA battery of unknown loyalties. And, in a surprising number of small-business homes, a neat little stack of unopened envelopes from the IRS.

If that is your drawer, you are not a tax cheat. You are a person who had one bad quarter and then stopped opening mail. Very common. Very fixable.

Back taxes are just past-year taxes that were not paid in full. Filed but not paid, never filed, or a 1099 that went missing from the return.

The trouble is that they do not sit still. Think of a library late fee that went to law school:

- Filing late costs 5% of the unpaid tax per month, up to 25%.
- Paying late costs 0.5% per month, also up to 25%.
- Interest runs on top, including on the penalties.

Notice which one is ten times bigger. If you cannot pay, file anyway. Filing on time and paying late is the cheap way to be behind.

Individuals who owe $50,000 or less and have filed every return can set up an IRS payment plan online in an evening. If that is you, you honestly do not need us. Spend the fee on the balance.

If it is several unfiled years, payroll tax, or a letter that says "intent to levy," that is where we come in. We will admit we enjoy turning a drawer of envelopes into one spreadsheet with one number on it more than is probably healthy.

The tax is already owed. Opening the envelopes does not make it bigger. The battery can stay.

What back taxes are, how they grow, and how to get out from under them, with IRS sources:
https://njaccountstax.com/blog/what-are-back-taxes

#SmallBusiness #TaxTips #BackTaxes #SelfEmployed #IRS`,
  },
  {
    slug: 'how-to-file-past-years-taxes',
    title: 'How to File Past Years Taxes: A Step-by-Step Catch-Up Plan',
    excerpt:
      'How to file past years taxes, step by step: work out which years are missing, pull your wage and income transcripts from the IRS, use each year’s own forms, e-file the last two years or mail older ones, and claim refunds before the three-year window closes. Sourced to the IRS.',
    date: '2026-12-02',
    minutes: 9,
    cover: '/blog/how-to-file-past-years-taxes/hero-accordion-file-one-pocket-per-year.webp',
    coverAlt:
      'An open pale blue accordion file on a wooden table, its brown pockets holding loose papers, seen from above',
    linkedin: `Somewhere tonight there is an accordion file with a pocket for every tax year. One pocket holds two 1099s and a takeout menu. The next pocket is empty, which is somehow worse.

If that is your file, you are not a tax dodger. You are a person who skipped one messy year, and then the skipping became its own thing. Like a dentist you missed once and now can never call again.

Here is the part nobody tells you: catching up is a list, not a reckoning.

- Find out which years are actually missing. Your IRS online account shows it, and memory is usually off by one.
- Download your wage and income transcript. The IRS already has the W-2s and 1099s, generally for the last ten years.
- Prepare each year on that year's own forms. One return per year, oldest first.
- The last two years can often be e-filed. Older ones go in an envelope, yes, with a stamp.
- Refunds expire about three years after the original due date. A 2023 refund generally disappears in April 2027.

Think of it like a box set. You can start at season three, but nothing makes sense and somebody is carrying over a loss.

The honest bit: if you are a year or two behind with only W-2 income, you can probably do this yourself. We will cheerfully tell you so.

We will also admit catch-up work is our favourite job. Clients arrive looking like they are at the dentist and leave looking like they had a nap.

Go fill that empty pocket. The takeout menu can stay.

The full step-by-step, with IRS sources:
https://njaccountstax.com/blog/how-to-file-past-years-taxes

#SmallBusiness #TaxTips #SelfEmployed #BackTaxes #Freelancers`,
  },
  {
    slug: 'can-you-file-a-dog-on-your-taxes',
    title: 'Can You File a Dog on Your Taxes? What Actually Counts',
    excerpt:
      'Can you file a dog on your taxes? Not as a dependent. What does count: service animals as a medical expense, working dogs in a business, breeding as a business rather than a hobby, and foster costs for a qualified charity, plus the dog costs that never count. Sourced to the IRS.',
    date: '2026-11-23',
    minutes: 8,
    cover: '/blog/can-you-file-a-dog-on-your-taxes/hero-dog-lying-sunny-home-office.webp',
    coverAlt:
      'A black and tan dog lying on a sunlit wooden floor under a home office desk, next to an office chair and a bag',
    linkedin: `Every February, somewhere in America, a small-business owner looks at the dog asleep under the desk and thinks: she depends on me for literally everything. Surely that counts.

It does not. The IRS dependent rules are written for qualifying children and qualifying relatives. Your dog is neither, whatever the family group chat says.

Think of the tax code as a very strict landlord. It is fine with the dog living there. It just will not let the dog sign the lease.

But a few dog costs really are deductible:
- A guide dog or other service animal can be a medical expense, including food, grooming and vet care, if you itemize.
- A dog with a real job in a business, like guarding a warehouse or working a farm, can be a business expense.
- Food and supplies for a dog you foster for a qualified charity can count as a donation.
- Breeding income is taxable either way. Only a real business gets to deduct the costs.

The honest bit: if your dog is a much-loved pet and nothing more, you do not need us for this one. The answer is no.

We did spend longer than we would like to admit checking whether "emotional support during invoicing" was a recognised category. It is not.

The dog under the desk is still the best employee you have. She is just not on the return.

The full guide, with IRS sources:
https://njaccountstax.com/blog/can-you-file-a-dog-on-your-taxes

#SmallBusiness #TaxTips #SelfEmployed #SmallBusinessTaxes #TaxDeductions`,
  },
  {
    slug: 'how-to-pay-yourself-as-a-small-business-owner',
    title: 'How to Pay Yourself as a Small Business Owner',
    excerpt:
      'How to pay yourself as a small business owner: owner draws for sole proprietors and single-member LLCs, guaranteed payments for partners, reasonable salary plus distributions for S corporations, a worked $100,000 comparison, and a simple order of operations for how much to take. Sourced to the IRS.',
    date: '2026-11-23',
    minutes: 10,
    cover: '/blog/how-to-pay-yourself-as-a-small-business-owner/hero-calculator-cash-budget-notebook.webp',
    coverAlt:
      'A black calculator, a fan of dollar bills, a few coins and a spiral notebook with a handwritten monthly budget on a grey desk',
    linkedin: `The last Sunday of the month. Two banking apps open on one phone. The business account looks great. The personal account looks like it belongs to someone who has not been paid since August.

You move $1,500 across. You feel guilty. You move $500 back.

Paying yourself is not stealing from your business. It is the business doing the one job you started it for.

Think of the business as a fruit tree. Picking fruit is the point. Sawing off branches whenever you are hungry is the problem.

How it actually works:
- Sole proprietors and single-member LLCs take an owner's draw. You are taxed on the profit, not on what you draw, so leaving money in the account does not make it tax-free.
- Partners take guaranteed payments and distributions, reported on a K-1, not a W-2.
- S corporation owners who work in the business need a reasonable salary through payroll first. Distributions come after.
- On $100,000 of profit, an illustrative S corporation paying a $60,000 salary saves about $4,950 in employment tax before the extra costs of running it.

The order that removes the guilt: bills, tax set-aside, cash cushion, then a fixed amount on a fixed date.

The honest bit: a sole proprietor with steady, modest profit probably does not need an S corporation or an accountant to do this well. A second bank account and a calendar reminder go a long way.

We will admit we get unreasonably excited about the words "fixed date." It is a whole thing at our office.

Leave the $500 where it is. You earned it.

The full guide, with IRS sources:
https://njaccountstax.com/blog/how-to-pay-yourself-as-a-small-business-owner

#SmallBusiness #SmallBusinessOwner #SCorp #SelfEmployed #SmallBusinessTaxes`,
  },
  {
    slug: 'payroll-taxes-explained',
    title: 'Payroll Taxes Explained: Who Pays What in 2026',
    excerpt:
      'Payroll taxes explained in plain English: federal income tax withholding, the 6.2% Social Security and 1.45% Medicare split, the 2026 $184,500 wage base, the 0.9% Additional Medicare Tax, FUTA after the state credit, a worked $50,000 employee, Forms 941 and 940, and who is not on payroll. Sourced to the IRS.',
    date: '2026-11-23',
    minutes: 10,
    cover: '/blog/payroll-taxes-explained/hero-hand-calculator-notes-desk.webp',
    coverAlt:
      'Top view of a hand pressing keys on a large black calculator beside a notebook full of handwritten sums',
    linkedin: `Your first payroll run. You agreed to pay someone $20 an hour. Simple.

Then the payroll app shows you two numbers: what they take home, and what the job actually costs you. Neither is the number in your head.

A wage is really three numbers wearing one name tag.

Think of payroll tax like holding a friend's phone while they are on a ride. Part of what passes through your hands was never yours. You are just holding it, and spending it is not an option.

What is actually going on in 2026:
- The employee has 6.2% Social Security and 1.45% Medicare withheld, plus federal income tax.
- You match the 6.2% and 1.45% on top of the wage.
- Social Security stops at $184,500 of wages this year. Medicare never stops.
- FUTA is 6% of the first $7,000, but usually works out to $42 a year per employee after the state credit.
- One illustrative $50,000 employee costs you at least $53,867 before state taxes and insurance.

The honest bit: with one or two salaried employees, a good payroll app handles most of this and you may not need an accountant for it at all.

We would put "getting this wrong in either direction is expensive" on a mug, if we sold mugs. We do not sell mugs. We are accountants.

The $20 an hour is still $20 an hour. It just brought friends.

The full guide, with IRS sources:
https://njaccountstax.com/blog/payroll-taxes-explained

#SmallBusiness #Payroll #PayrollTaxes #SmallBusinessTaxes #Employer`,
  },
  {
    slug: 'can-i-write-off-my-car-for-business',
    title: 'Can I Write Off My Car for Business? 2026 Rules Explained',
    excerpt:
      'Can you write off your car for business? Who qualifies, which miles are business and which are commuting, the two 2026 mileage rates, standard mileage against actual expenses with real numbers, the method lock-in rules, depreciation and the heavy-SUV rule, and the log the IRS expects. Sourced to IRS Topic 510 and Publication 463.',
    date: '2026-11-21',
    minutes: 11,
    cover: '/blog/can-i-write-off-my-car-for-business/hero-odometer-miles-dashboard.webp',
    coverAlt:
      'Close-up of a car instrument cluster in the dark, with the speedometer needle at zero and a red odometer reading of 10,343 miles',
    linkedin: `Every small-business vehicle has a secret second career. Monday to Friday it is the work van. Saturday it is the soccer shuttle, with a juice box rolling around under the passenger seat that will not be seen again until spring.

The IRS is happy to help pay for the first job. The second one is on you.

Think of your business as a roommate. It pays its share of the rent. It is not paying for the room where you keep the folding chairs.

What actually counts in 2026:
- Self-employed people can write off the business share of a car. Most W-2 employees cannot.
- The business mileage rate is 72.5 cents a mile for January through June and 76 cents from July 1. Two rates, one year, so your log needs dates.
- Commuting from home to your regular workplace is personal, even if you closed a deal at a red light.
- Standard mileage or actual costs: one illustrative driver with 12,000 business miles out of 20,000 gets $8,910 the mileage way and $5,580 the actual-cost way. Run both.
- Car loan payments are not deductible. The business share of the interest is, if you are self-employed.

Honest bit: one car, the standard rate and a mileage app on your phone, and you probably do not need an accountant for this one.

We will admit we find the two-rates-in-one-year thing genuinely thrilling. We have been asked to stop bringing it up at lunch.

The van did the driving. Give it the credit. The juice box, sadly, does not qualify.

The full guide, with IRS sources:
https://njaccountstax.com/blog/can-i-write-off-my-car-for-business

#SmallBusiness #TaxDeductions #SelfEmployed #MileageLog #SmallBusinessTaxes`,
  },
  {
    slug: 'home-office-deduction-requirements',
    title: 'Home Office Deduction Requirements, Plainly Explained',
    excerpt:
      'The home office deduction requirements: the regular and exclusive use tests, when your home is your principal place of business, why W-2 employees cannot claim it, the inventory, daycare and separate-structure exceptions, the $5 simplified method against actual expenses with real numbers, and the income limit and records. Sourced to IRS Publication 587.',
    date: '2026-11-18',
    minutes: 10,
    cover: '/blog/home-office-deduction-requirements/hero-wooden-desk-by-window.webp',
    coverAlt:
      'A home office with a rustic wooden desk, a laptop and a black chair beside a bright window with sheer curtains',
    linkedin: `Every home office has one. The ironing board that went up "just for this week" and has now been there long enough to qualify for squatter's rights.

It is also the most expensive piece of furniture you own, tax-wise.

The home office deduction works like a members-only room. The IRS does not care how nice it is. It cares that nobody else is allowed in.

What actually qualifies:
- Regular and exclusive use. A defined corner counts, no wall needed. A room the family also uses does not.
- It has to be your principal place of business, where you meet clients, or a separate structure like a backyard studio.
- Doing your billing and admin at home counts if there is no other fixed place where you do it. A plumber who works in customers' kitchens all day can still qualify.
- W-2 employees cannot claim it. Self-employed people can, renters included.
- Simplified method: $5 per square foot, up to 300 square feet, so $1,500 max. The regular method uses your real rent, utilities and insurance, and can be worth a lot more.

An illustrative 150 square foot office in a $1,800 a month apartment, counting utilities and insurance: $750 the simple way, about $2,484 the regular way.

Honest bit: if you rent, use one room and are happy with the simple number, you do not need an accountant for this. Measure, multiply by five, done.

We will admit we own a laser tape measure and have been known to bring it up at dinner parties. We are not invited to many dinner parties.

So fold the ironing board. It has had a good run. Its tax career is over.

The full guide, with IRS sources:
https://njaccountstax.com/blog/home-office-deduction-requirements

#SmallBusiness #HomeOffice #TaxDeductions #SelfEmployed #SmallBusinessTaxes`,
  },
  {
    slug: 'business-meal-deduction',
    title: 'Business Meal Deduction Rules for 2026, Plainly Explained',
    excerpt:
      'The business meal deduction for 2026: the 50% rule and its three tests, which meals are 100% deductible, what is now zero including staff meals at the office, travel and entertainment, and the records the IRS expects. Sourced to the IRS and the Treasury regulations.',
    date: '2026-11-16',
    minutes: 10,
    cover: '/blog/business-meal-deduction/hero-two-coffees-cafe-table.webp',
    coverAlt:
      'Two coffees side by side on a round white cafe table in bright sunlight, with red chairs behind',
    linkedin: `Every business owner has a receipt like this. An $11 flat white, bought for a prospective client, sometime last fall. You remember the coffee was excellent. You do not remember who drank it.

That receipt is currently worth exactly nothing.

The business meal deduction works like a two-for-one deal in reverse. You buy lunch for two, and the IRS lets you deduct lunch for one.

Here is what actually holds up in 2026:
- Most business meals are 50% deductible. Tax and tip included.
- Three tests: not lavish, you or an employee is there, and the other person is a real or likely business contact.
- Holiday parties and picnics for your staff are still 100%.
- Entertainment is zero. Take a client to a game and the tickets get nothing. The hot dogs bought separately get 50%.
- New for 2026: meals you provide employees at your workplace for your own convenience went from 50% to zero.
- No receipt needed under $75, but you still need the amount, date, place, business purpose and who you ate with.

The fix is an eight-second habit. Write the name and the purpose on the receipt before you leave the table.

Honest bit: a handful of client lunches a year and you do not need an accountant for this. A note on the receipt and a Meals category in your software will do it.

We will admit we get unreasonably excited about a well-labeled receipt. It is the closest thing we have to a hobby.

So write a name on the next flat white. It was excellent coffee. It deserves to be remembered for tax reasons too.

The full guide, with IRS sources:
https://njaccountstax.com/blog/business-meal-deduction

#SmallBusiness #TaxDeductions #BusinessMeals #SmallBusinessTaxes #Bookkeeping`,
  },
  {
    slug: 'how-to-calculate-food-cost-percentage',
    title: 'How to Calculate Food Cost Percentage, With Examples',
    excerpt:
      'How to calculate food cost percentage: the inventory formula, one month worked through, costing a plate and pricing the menu at a 30% target, what a good number is, and how the same formula becomes cost of goods sold on your tax return. Sourced to the IRS.',
    date: '2026-11-12',
    minutes: 10,
    cover: '/blog/how-to-calculate-food-cost-percentage/hero-restaurant-kitchen-prep-table-evening.webp',
    coverAlt:
      'A dim restaurant kitchen in the evening with a wooden prep table holding trays of ingredients, a grill and steel shelving behind',
    linkedin: `Every restaurant owner has had this week. The dining room was packed, the kitchen never stopped, the dishwasher asked for a raise. Then the bank balance came in and looked like it had spent the whole week somewhere else.

Somewhere in the walk-in there is usually an avocado that knows why.

Food cost percentage is the bathroom scale of a restaurant. Nobody enjoys stepping on it, and it does not lie just because you had a good feeling about the week.

Here is the whole calculation:
- Food used = beginning inventory + purchases - ending inventory.
- Food cost % = food used / food sales x 100.
- Illustrative month: $6,200 + $9,800 - $5,400 = $10,600 of food used. On $34,000 of food sales, that is 31.2%.
- To price a plate at a 30% target, divide the ingredient cost by 0.30. A $3.85 plate becomes about $12.95.

The bit most guides skip: that same formula is almost exactly how the IRS has you figure cost of goods sold on Schedule C. Count properly every month and half your tax prep is already done.

Honest bit: one location, a weekly count and a tidy spreadsheet, and you probably do not need an accountant for this at all.

We will confess to finding a clean inventory reconciliation more exciting than dessert. Our friends have stopped inviting us to dessert.

The full guide, with a worked month and IRS sources:
https://njaccountstax.com/blog/how-to-calculate-food-cost-percentage

#RestaurantOwners #FoodCost #SmallBusiness #RestaurantManagement #Bookkeeping

Count the avocados. They have been counting you.`,
  },
  {
    slug: 'how-to-do-payroll-for-a-small-business',
    title: 'How to Do Payroll for a Small Business, Step by Step',
    excerpt:
      'How to do payroll for a small business: the five-item setup list, one paycheck worked through with 2026 Social Security, Medicare and FUTA rates, the deposits and forms that follow, how to pay yourself, and when software is enough. Sourced to the IRS, USCIS and DOL.',
    date: '2026-11-11',
    minutes: 11,
    cover: '/blog/how-to-do-payroll-for-a-small-business/hero-time-clock-punch-cards-brick-wall.webp',
    coverAlt:
      'A retro wall-mounted time clock beside a rack of paper punch cards and a notice board on a dimly lit brick wall',
    linkedin: `Your first employee starts Monday. You have already bought a little frame for the first paycheck, the way shops frame their first dollar. Then you sit down to write it and realise you have no idea what number goes on it.

Here is the part nobody mentions at the hiring stage: payroll is the only purchase where the receipt and the price tag disagree in both directions at once.

Take one illustrative week, 30 hours at $20. Gross pay is $600. Out of that you withhold 6.2% for Social Security and 1.45% for Medicare, plus federal income tax from the employee's W-4, plus state tax. So the check is smaller than $600.

Then you add your own matching Social Security and Medicare, plus federal unemployment tax. Using the 2026 IRS rates, that week costs you about $649.50 before state unemployment and workers' comp. So the cost is bigger than $600.

The rest, in short:
- Before the first payday: EIN, state registration, a W-4 and an I-9 for each hire.
- Every payday: calculate, withhold, pay.
- On schedule: deposit the taxes, file Form 941 every quarter, Form 940 and W-2s every year.
- Withheld tax is never your money. Unpaid, it can follow you home, personally.

Honest bit: with one to five employees on steady hours, decent payroll software handles most of this and you may not need us at all.

We will admit to checking pay stubs the way other people check the weather. It has not made us more interesting at dinner.

The full step-by-step guide, with IRS sources:
https://njaccountstax.com/blog/how-to-do-payroll-for-a-small-business

May your frame hold a paycheck you actually understand.

#SmallBusiness #Payroll #SmallBusinessOwner #TaxTips #Bookkeeping`,
  },
  {
    slug: 'is-labor-taxable',
    title: 'Is Labor Taxable? Sales Tax on Labor, State by State',
    excerpt:
      'Is labor taxable? Usually not on its own, but repair labor, labor with parts and listed services often are. The two questions that decide it, and how New York, Florida, Texas, California, Louisiana, Hawaii and South Dakota differ.',
    date: '2026-11-10',
    minutes: 10,
    cover: '/blog/is-labor-taxable/hero-multimeter-repair-tools-workbench.webp',
    coverAlt:
      'A digital multimeter with red and black test leads on a workbench, with pliers, a screwdriver and other repair tools behind it',
    linkedin: `A repairman fixes the same dryer twice this year. Same part, same two hours, same rattle that turned out to be a sock.

One job is in New York. One is in Florida.

The tax on his labor is different in each.

That is the whole problem with sales tax on labor. There is no national rule. Every state writes its own, and they disagree.

But almost every state sorts jobs with the same two questions:

→ Did you work on a movable thing, like an appliance or a car, or on a building?
→ Did the work repair it, make something new, or permanently improve it?

Repair labor on movable items is taxed in a lot of states. Permanent improvements to buildings usually are not. And in Florida, one washer handed over during a repair can turn the whole bill taxable.

Plumbers always suspected washers were up to something.

The full guide walks through New York, Florida, Texas, California, Louisiana, Hawaii and South Dakota, plus a five-minute check to run before your next invoice.

And if you work in one state and your jobs are clearly off its taxable list, you may never collect sales tax at all. Bookmark the state page and get on with your day.

#SmallBusiness #SalesTax #Contractors #Bookkeeping #TaxTips`,
  },
  {
    slug: 'small-business-tax-deductions',
    title: 'Small Business Tax Deductions That Hold Up in 2026',
    excerpt:
      'What small businesses can deduct in 2026 and what each deduction needs on paper: the ordinary-and-necessary test, the two 2026 mileage rates, 50% meals, the home office tests, the $2,500 rule, and the receipt myth, all sourced to the IRS.',
    date: '2026-11-09',
    minutes: 10,
    cover: '/blog/small-business-tax-deductions/hero-calculator-receipts-pile.webp',
    coverAlt:
      'Hands using a pink calculator on top of a spread of paper receipts and printed invoices',
    linkedin: `Somewhere in your car there is a mileage notebook. It is very organized until March. After March, according to the notebook, the car drove itself.

That notebook is worth more than most people think.

A tax deduction works like a coat check. You hand over the coat, you get a ticket, and at the end of the night the ticket is the only thing that gets your coat back. The expense is the coat. The record is the ticket. "I definitely had a coat" has never once worked at a coat check, and it does not work with the IRS either.

What actually counts in 2026, straight from the IRS:
- Business mileage is 72.5 cents a mile for January through June and 76 cents for July through December. Yes, two rates in one year, so the dates in your log matter.
- Business meals are 50% deductible. Entertainment is generally not deductible at all.
- The home office has to be used regularly and exclusively for business. The guest room at Thanksgiving does not qualify.
- Items up to $2,500 per invoice can often be expensed right away under the de minimis safe harbor.
- There is no "$300 without receipts" rule. Under $75 you may not need a receipt for meals and travel, but you still need a record.

Full disclosure: accounting fees are also a deductible business expense. We are, technically, a write-off. We try not to let it go to our heads.

The full guide, with sources:
https://njaccountstax.com/blog/small-business-tax-deductions

May your notebook make it past March this year.

#SmallBusiness #TaxDeductions #SelfEmployed #Bookkeeping`,
  },
  {
    slug: '1099-filing-deadline',
    title: '1099 Filing Deadline: Every 2027 Date, Plainly Explained',
    excerpt:
      'The 1099-NEC is due January 31 to the contractor and the IRS, which rolls to February 1, 2027 for 2026 payments. The 1099-MISC dates, weekend and holiday shifts, the 10-return e-file rule, extensions and the 2027 late penalties, all sourced to the IRS.',
    date: '2026-11-06',
    minutes: 9,
    cover: '/blog/1099-filing-deadline/hero-red-pin-desk-calendar.webp',
    coverAlt:
      'A red push pin stuck into a spiral desk calendar on a wooden desk, beside a binder clip, a pen and a calculator',
    linkedin: `Every small-business owner has a sticky note on the fridge that says "1099s - Jan." It does not say which day in January. Past you felt that was a problem for future you. Future you is about to arrive.

Here is the day, and the catch.

Think of a 1099 as two invitations to the same party. One goes to the person you paid, one goes to the IRS. For most 1099s, the guests get different start times. For the 1099-NEC, everyone is told seven o'clock, and seven means seven.

The short version, from the IRS instructions:
- The 1099-NEC is due January 31 to both the contractor and the IRS. In 2027 the 31st is a Sunday, so it moves to Monday, February 1.
- The NEC has no automatic extension. Most other 1099s can get 30 days with Form 8809.
- The 1099-MISC copy for the IRS can wait until March 1 on paper or March 31 if you e-file, which is exactly how people end up late on the NEC.
- File 10 or more information returns in total and you must e-file. The IRS has a free portal called IRIS.
- Late penalties for returns due in 2027 run $60 to $340 per form, and the contractor copy counts separately.

We will confess to keeping a list of which tax deadlines land on a Sunday each year. Nobody asked us to. We are not stopping.

Every date, with sources:
https://njaccountstax.com/blog/1099-filing-deadline

May your sticky note finally have a number on it.

#SmallBusiness #Form1099 #TaxTips #Bookkeeping`,
  },
  {
    slug: 'what-is-form-941',
    title: 'What Is Form 941? The Quarterly Payroll Return, Explained',
    excerpt:
      'Form 941 is the quarterly IRS return where employers report wages, withheld income tax, and both halves of Social Security and Medicare. The four due dates, the deposit rules, how it differs from the 940, 944 and W-2, and what a late one costs, all sourced to the IRS.',
    date: '2026-11-05',
    minutes: 10,
    cover: '/blog/what-is-form-941/hero-taxes-envelope-rotary-phone-coins.webp',
    coverAlt:
      'A wooden desk with an envelope marked taxes, a folded banknote, stacks of coins, reading glasses and an old rotary phone',
    linkedin: `You hire your first employee. It goes well. You set up payroll software. That also goes well. Then an email arrives: "Your Q3 Form 941 has been filed." You have no idea what you just filed, and you are reading it next to the jar of quarters you keep for the parking meter.

Here is the short version nobody gives you at the hiring stage.

Think of yourself as a coat-check attendant. Every paycheck, you take part of your employee's coat, hold it, and add one of your own. Form 941 is the ticket stub you hand the IRS each quarter, listing every coat you are holding. Nobody thinks the attendant owns the coats. The IRS feels the same way, more strongly.

What actually goes on it, per the IRS instructions:
- Wages paid, federal income tax withheld, and both halves of Social Security and Medicare tax.
- For 2026, Social Security is 6.2% from the employee and 6.2% from you, up to $184,500 in wages. Medicare is 1.45% each, with no cap.
- It is due April 30, July 31, October 31 and January 31.
- The 941 is the receipt, not the payment. The tax usually moves earlier, through federal tax deposits.

And the catch: unpaid withheld tax can be charged to the people responsible, personally, at 100%. It is the one tax bill that can follow you home.

We will admit we find Schedule B relaxing. We have made peace with this.

The full guide, with sources:
https://njaccountstax.com/blog/what-is-form-941

May your quarters always go in the meter, and your 941 always go in on time.

#SmallBusiness #Payroll #Form941 #TaxTips #Bookkeeping`,
  },
  {
    slug: '1099-nec-vs-1099-misc',
    title: '1099-NEC vs 1099-MISC: Which Form, Plainly Explained',
    excerpt:
      'The 1099-NEC is for paying non-employees for services; the 1099-MISC is for rent, royalties, prizes and the rest. The 2026 thresholds, the deadlines side by side, and the payments that split, all sourced to the IRS.',
    date: '2026-11-03',
    minutes: 9,
    cover: '/blog/1099-nec-vs-1099-misc/hero-four-rusty-mailboxes-wooden-wall.webp',
    coverAlt:
      'Four old metal mailboxes, two pale green and two rusted orange, mounted in a row on a weathered wooden wall',
    linkedin: `Somewhere right now a small-business owner is paying rent for a parking spot in cash, in an envelope, over a fence. Nobody involved thinks of this as a tax event. It is a tax event.

Here is the thing nobody mentions until November: there are two kinds of 1099, and the envelope over the fence does not go on the same one as your contractors.

Picture two mail slots on one wall. One says "people who did a job." The other says "everything else that cost money," which is the junk drawer of tax forms and proud of it.

The short version, from the IRS instructions:
- 1099-NEC is for paying non-employees for services. Freelancers, contractors, the guest instructor, your lawyer's fees.
- 1099-MISC is for rent, royalties, prizes, medical payments and settlement money passed through a lawyer.
- For payments made in 2026, both generally start at $2,000. Royalties still start at $10. Ten dollars.
- The NEC is due January 31 with no automatic extension. The MISC copy for the IRS gets until February 28 on paper or March 31 electronically, which is exactly how people end up late on the NEC.

We will confess to finding box 10 of the 1099-MISC genuinely interesting. We are aware of how that sounds at parties.

The full side-by-side, with sources:
https://njaccountstax.com/blog/1099-nec-vs-1099-misc

May every envelope you hand over a fence come with a W-9.

#SmallBusiness #Form1099 #TaxTips #Bookkeeping`,
  },
  {
    slug: 'who-gets-a-1099',
    title: 'Who Gets a 1099? The 1099-NEC Rules, Plainly Explained',
    excerpt:
      'A business sends a 1099-NEC to each person it paid $2,000 or more for services. Who stays off the list, why you collect a W-9 first, the January 31 deadline and what late forms cost, all sourced to the IRS.',
    date: '2026-11-02',
    minutes: 9,
    cover: '/blog/who-gets-a-1099/hero-pink-calculator-pen-lined-notebook.webp',
    coverAlt:
      'Overhead view of a pink calculator and a pink pen on a pale pink sheet beside an open lined notebook on a yellow background',
    linkedin: `Every December a small-business owner opens a folder called "misc" and meets the contents for the first time. It is a drawer of loose keys. Nobody knows what any of them open, and every one of them feels important.

Here is the key that matters. It is called a 1099-NEC.

Think of it as a thank-you card the IRS wants a copy of. You send one to each person you paid for business services, and the IRS gets a duplicate.

The short version, straight from the IRS instructions:
- It goes to anyone you paid $2,000 or more in the year for services. The old $600 number is retired for this form.
- Corporations, card payments, personal payments and employee wages generally stay off the list.
- Ask for a W-9 before the first payment. With no taxpayer ID, backup withholding is a flat 24 percent.
- The deadline is January 31. Late forms run $60 to $340 each for returns due in 2026.

We find a tidy W-9 folder faintly thrilling. We are working on it, and the team is supportive.

The full walk-through, with sources:
https://njaccountstax.com/blog/who-gets-a-1099

May your misc folder soon be labelled with an actual noun.

#SmallBusiness #Form1099 #TaxTips #Bookkeeping`,
  },
  {
    slug: 'is-alleviate-tax-legit',
    title: 'Is Alleviate Tax Legit? The Public Record, Sourced',
    excerpt:
      'Yes, it is a real, BBB-accredited firm in Irvine, CA. Whether it fits your tax debt is a separate question. The public record, what the IRS charges for the same paperwork, and what to check in the contract.',
    date: '2026-10-31',
    minutes: 9,
    cover: '/blog/is-alleviate-tax-legit/hero-taxes-envelope-calculator-coins.webp',
    coverAlt:
      'Flat lay of a notepad, a black calculator, a pen and a pale pink envelope folder marked Taxes beside a brass dish of loose coins on a white surface',
    linkedin: `There is a particular kind of radio ad where a very calm voice explains that the IRS can be made to see reason. You nod. You are in a truck. You are holding a gas-station sandwich. By the time the ad ends you have typed the company's name into your phone, followed by the word "legit."

Good instinct. Here is the answer on Alleviate Tax.

Yes, it is a real company. Irvine, California. BBB accredited since July 2019, rated A when we checked on October 31, with 235 complaints filed over three years.

Both of those facts are true at once, and that is the point. "Legit" is the lowest bar there is. A contractor with a valid license can still be the wrong hire for a job that needed a shovel and a Saturday.

What is worth checking at any tax relief firm:

→ Ask for the name and credential of the person who will represent you. Only enrolled agents, CPAs and attorneys can speak for you to the IRS.

→ Read the complaints for the pattern, not the count.

→ Get the total fee and the refund terms in writing. The FTC says to walk away from anyone who wants the whole fee upfront.

→ Know the free price list. An online payment plan costs $29 with direct debit if you owe $50,000 or less. Paying thousands to submit a $29 form is hiring a guide to find your own kitchen.

In fairness, we are an accounting firm reviewing a company in the next aisle, and we have never worked with them. We say so in the piece, along with the fact that we do not negotiate with the IRS ourselves. A slightly odd critic, but a candid one.

Everything is sourced to the IRS, the FTC and the BBB profile:

https://njaccountstax.com/blog/is-alleviate-tax-legit

Legit gets you a seat at the table. The folder marked Taxes on your passenger seat still has to come inside and be opened.

#SmallBusiness #TaxDebt #IRS #TaxRelief #Bookkeeping`,
  },
  {
    slug: 'do-you-have-to-claim-venmo-on-taxes',
    title: 'Do You Have to Claim Venmo on Taxes? Gifts vs. Income',
    excerpt:
      'Payments for goods and services are income, with or without a 1099-K. Split dinners, rent shares and gifts are not. The $20,000 and 200-payment rule, personal sales at a loss, wrong forms, and where it all goes on your return.',
    date: '2026-10-31',
    minutes: 9,
    cover: '/blog/do-you-have-to-claim-venmo-on-taxes/hero-phone-calculator-card-reader-desk.webp',
    coverAlt:
      'Overhead view of a wooden desk with a laptop, a smartphone, a calculator, a card payment terminal and a curled roll of receipt paper on a green notebook',
    linkedin: `Somewhere in your Venmo history is a $40 payment from someone called Kevin, memo "thanks for everything," and you have no idea who Kevin is.

Tax season is when Kevin becomes a problem.

Here is the rule that settles most Venmo panic: the app is not the income. The reason for the payment is.

Think of Venmo as a garden hose. The tax code does not care about the hose. It cares what came out of it.

So, sorting a year of payments:

- Friends paying you back for dinner, a roommate's half of the rent, a birthday gift: not income.
- Customers paying for candles, dog walks or design work: income, reported on Schedule C, after fees and supplies come off.
- Selling your old couch for less than you paid: no tax. Selling something for more than you paid: the gain is taxable.
- The 1099-K threshold is back to $20,000 and more than 200 payments. That decides whether you get a form, not whether you owe. Self-employment tax still starts at $400 of net earnings.

If your side income is a few hundred dollars a year, decent tax software handles it in an evening and you do not need us. We say this a lot, for a firm whose idea of a good Friday is reconciling a Venmo export. We have made peace with it.

One habit for next year: write real memos. "Rent, October" holds up. A single pizza emoji does not.

Kevin, if you are reading this, please add a memo.

https://njaccountstax.com/blog/do-you-have-to-claim-venmo-on-taxes

#SmallBusiness #Taxes #SideHustle #SelfEmployed #Venmo`,
  },
  {
    slug: 'benefits-of-accrual-accounting',
    title: 'Benefits of Accrual Accounting: What You Actually Get',
    excerpt:
      'True monthly profit, receivables you can see, better decisions and lender-ready books. One cleaning company, one March, two very different answers, plus the tax catch and when to stay on cash.',
    date: '2026-10-30',
    minutes: 9,
    cover: '/blog/benefits-of-accrual-accounting/hero-open-weekly-planner-on-white-desk.webp',
    coverAlt:
      'Overhead view of an open weekly planner with empty day boxes beside a laptop, a cup of black coffee and white earbuds on a white desk',
    linkedin: `Tomás runs a cleaning company with six crews and a whiteboard that has been wrong since 2019.

In March his crews did $20,000 of work. He paid out $12,000. The bank said he was down $3,000. He spent the weekend writing a speech about tightening belts.

Nobody asked for the speech. His books were fine. His clients pay net-45, so the cash that arrived in March was mostly February's money.

That is accrual accounting in one sentence: it counts the month you worked, not the month someone finally pays.

Think of judging a restaurant by the tip jar at 2 p.m. Technically data. Just not the dinner rush.

What accrual buys you:

- True profit for each month. Tomás's March was an $8,000 month, not a $3,000 hole.
- A dated list of who owes you and who you owe.
- Statements a lender or a buyer will actually accept.
- Deductions that follow the work, and unpaid invoices that generally can be written off if they go bad, because you already reported the income.

The catch: you can owe tax on invoices you are still politely emailing about, and the bookkeeping never takes a month off. If your customers pay before you pack the van, cash basis is probably fine. We will tell you so, even though bookkeeping is how we pay our rent.

The full post, including when to skip accrual:
https://njaccountstax.com/blog/benefits-of-accrual-accounting

#SmallBusiness #Accounting #Bookkeeping #CashFlow #AccrualAccounting

Tomás's books are now fixed. The whiteboard is still wrong. We accept no responsibility for the whiteboard.`,
  },
  {
    slug: 'difference-between-cash-and-accrual-accounting',
    title: 'What Is the Difference Between Cash and Accrual Accounting?',
    excerpt:
      'Cash accounting counts money when it moves; accrual counts it when it is earned. One invoice worked both ways, how each method moves your tax bill, who must use accrual, and how to switch.',
    date: '2026-10-26',
    minutes: 10,
    cover: '/blog/difference-between-cash-and-accrual-accounting/hero-desk-tax-folder-and-coins.webp',
    coverAlt:
      'A wooden desk with a folder labeled Taxes, a banknote, stacks of coins, reading glasses and a cream rotary telephone',
    linkedin: `Every business owner gets the January moment eventually.

The bank app says December was your worst month of the year. The accounting software says it was your best. You look from one to the other like a parent whose two kids are each blaming the other for the broken lamp.

Here is the annoying part: they are both telling the truth.

That is the difference between cash and accrual accounting, and it usually comes down to one invoice. Say you bill $4,800 on December 18 and the client pays on January 9, after what we can only assume was a very relaxing holiday.

Cash basis is checking your bank balance. Accrual is checking your bank balance and also opening your mail.

→ Cash counts income when the money arrives, so that invoice is January.
→ Accrual counts it when you earned it, so it is December, and this year's taxes, even though the money is still sitting in someone else's account.
→ Sole proprietors, S corps and most partnerships can choose either method. C corps and partnerships with a C corp partner stay eligible for cash only while average gross receipts are $32 million or less, the 2026 figure under IRS Rev. Proc. 2025-32.
→ Switching generally needs IRS approval on Form 3115. Plan it for the top of a tax year, not halfway across an intersection.

We are accountants, so yes, our honest answer to "which one is better" is "it depends." We did at least write down exactly what it depends on.

https://njaccountstax.com/blog/difference-between-cash-and-accrual-accounting

#SmallBusiness #Bookkeeping #AccountingTips #SmallBusinessTaxes

Neither report is lying, by the way. One of them is just still on holiday with your client.`,
  },
  {
    slug: 'do-contractors-charge-sales-tax-on-labor-in-ny',
    title: 'Do Contractors Charge Sales Tax on Labor in NY? Yes, Unless',
    excerpt:
      'New York taxes contractor labor on repairs, maintenance and installs, and not on capital improvements backed by Form ST-124. The three tests, common jobs sorted, the 90-day rule, and why you pay tax on materials either way.',
    date: '2026-10-23',
    minutes: 10,
    cover: '/blog/do-contractors-charge-sales-tax-on-labor-in-ny/hero-contractor-tools-on-wooden-table.webp',
    coverAlt:
      'Hand tools laid out on a worn wooden table: a hand saw, trowel, hammer, wrenches, nails, safety glasses, a clamp and an orange hard hat',
    linkedin: `Every contractor in New York has a glovebox with the same three things in it.

A tire gauge that has never touched a tire. Two takeout menus. And a small stack of Form ST-124s that may or may not be signed.

That stack is quietly deciding how much sales tax you owe.

Here is the rule, and it is not about labor at all. New York looks at what the property looks like when you drive away.

Think haircut versus tattoo. A haircut maintains what was already there, and it gets taxed. A tattoo is a permanent change, and it does not.

In contractor terms:

→ Repairs, maintenance and installs are taxed on the whole bill. Labor, materials, markups. Writing LABOR in bigger letters on the invoice does not change it.

→ Capital improvements are not taxed when the customer signs Form ST-124. Get it within 90 days and the burden of proof shifts to the customer.

→ Same carpet, different answer. As the first floor in a new building, it is an improvement. In a house finished more than six months ago, it is taxable. The carpet has no idea what day it is.

→ You pay tax on your own materials either way. The lumberyard does not ask where the two-by-fours are going.

Honest note from an accounting firm whose idea of a capital improvement is a second monitor: if you mostly build new decks and full remodels and you collect a signed ST-124 at the start of every job, you do not need us for this. You need a folder.

The full sorting key, roofs to driveways to paint:

https://njaccountstax.com/blog/do-contractors-charge-sales-tax-on-labor-in-ny

#Contractors #SalesTax #NewYork #SmallBusiness #Bookkeeping

Move the certificates out of the glovebox. The tire gauge can stay. It has earned its retirement.`,
  },
  {
    slug: 'when-is-nys-sales-tax-due',
    title: 'When Is NYS Sales Tax Due? Quarterly, Annual and Monthly',
    excerpt:
      "Quarterly New York sales tax returns are due June 20, September 20, December 20 and March 20, because the state's quarters end in May, August, November and February. The annual and monthly schedules, the weekend rule, zero returns and what a late 20th costs.",
    date: '2026-10-22',
    minutes: 9,
    cover: '/blog/when-is-nys-sales-tax-due/hero-vintage-cash-register-on-shop-counter.webp',
    coverAlt:
      'A mint green vintage cash register on a wooden shop counter beside a white teacup and saucer',
    linkedin: `Somewhere in New York right now there is a sticky note on a cash register that says "Q1 sales tax, due April 20."

It looks responsible. It is wrong twice.

New York does not run its sales tax year on the calendar. It runs it like a school year: the year starts in March, and nobody sends a reminder home in a backpack.

The four quarters are March to May, June to August, September to November and December to February. Each return is due 20 days after its quarter ends:

→ June 20
→ September 20
→ December 20
→ March 20

When the 20th lands on a weekend or holiday, it moves to the next business day. This quarter's return is due Monday, December 21, which is the week you are least likely to want to open a spreadsheet.

Two more things that catch people:

→ A season with zero sales still needs a return. File it late and the minimum penalty is $50, which is New York charging you for silence.

→ Paying late generally costs 10% of the tax for the first month, plus 1% a month after that, up to 30%, with interest compounding daily on top.

Honest admission from an accounting firm: if you sell from one location and your register already totals taxable sales by quarter, you do not need us for this. Put four dates in your phone. We would be embarrassed to bill you for it.

The full breakdown, with the annual and monthly schedules and how to tell which one you are on:

https://njaccountstax.com/blog/when-is-nys-sales-tax-due

#SmallBusiness #SalesTax #NewYork #Bookkeeping #SmallBusinessTips

Throw out the old sticky note. Write four new dates on a fresh one. The register will not remind you, no matter how long it has been on the counter.`,
  },
  {
    slug: 'how-to-learn-bookkeeping',
    title: 'How to Learn Bookkeeping: A 6-Step Plan for Owners',
    excerpt:
      'Learn the five account types, read the free IRS guide, then record and reconcile one real month of your own books. A six-step plan for owners, the reconciliation habit most skip, and when doing it yourself stops paying.',
    date: '2026-10-20',
    minutes: 10,
    cover: '/blog/how-to-learn-bookkeeping/hero-open-notebook-pen-wooden-desk.webp',
    coverAlt:
      'An open lined notebook with a black pen resting across its blank pages on a warm wooden desk by a window',
    linkedin: `Every business owner who decides to learn bookkeeping does the same thing first.

They buy a brand new notebook. They watch four videos about debits and credits. They write "debit = left??" on page one.

Meanwhile, in the next tab, their accounting software has 61 transactions sitting in a category called Uncategorized, which is what software calls it when it has quietly given up.

Learning bookkeeping is a lot like learning to do laundry. Sort, record, check, fold, repeat. Nobody ever got good at laundry by watching a lecture about fabric.

The plan that actually works:

→ Learn the five account types and about ten words. One evening, not a semester.

→ Read IRS Publication 583. It is free, it is dry, and it is the rulebook everyone else is paraphrasing.

→ Open a separate business checking account. The IRS calls it one of the first things you should do, and it turns bookkeeping from detective work into data entry.

→ Record one real month of your own transactions, then reconcile it to the bank statement. The reconciliation is the real exam, and it is the step most self-taught owners skip.

Repeat that cycle three months running and you know the core of the job. No certificate required: the Bureau of Labor Statistics says certification is not usually required even for professional bookkeeping clerks.

Honest admission from an accounting firm: if you have one bank account, no employees and a reconciliation that takes under an hour a month, you do not need us. Below that line, we are mostly an expensive way to avoid a YouTube video.

The full six-step plan, with the IRS sources and the arithmetic on when doing it yourself stops paying:

https://njaccountstax.com/blog/how-to-learn-bookkeeping

As for the notebook: keep it. Just make the second line "reconcile first."

#Bookkeeping #SmallBusiness #SmallBusinessOwner #Accounting #Entrepreneurship`,
  },
  {
    slug: 'accounting-for-donations-to-nonprofit-organizations',
    title: 'Accounting for Donations to Nonprofit Organizations: 6 Rules',
    excerpt:
      'Pledges are revenue when promised, matching gifts wait for the match, donated goods go in at fair value and most volunteer hours never touch the books. Six rules for recording gifts, plus the IRS receipt rules, with sources.',
    date: '2026-10-19',
    minutes: 10,
    cover: '/blog/accounting-for-donations-to-nonprofit-organizations/hero-donated-canned-goods-on-table.webp',
    coverAlt:
      'Stacks of unlabeled food cans beside bags of bread on a table at a donation drive',
    linkedin: `Every food pantry treasurer eventually gets the treadmill.

Not a metaphor. An actual treadmill, donated after the gala, now living in a volunteer's garage, waiting for someone to decide what it is worth.

Donations look like the simplest money a nonprofit receives. Someone gives, you say thank you, done. Then the accounting starts, and it turns out every gift has its own rules, like a family dinner where each cousin has a different allergy.

The short version:

→ A signed pledge is revenue the day it is promised, before a cent arrives. It works like an invoice, not a wish.

→ A matching gift is not revenue until the match happens. "We'll give $10,000 if you raise $10,000" is a promise with a punch card.

→ Donated goods go on the books at fair value. That means the sofa from the curb, not the sofa from the donor's memory.

→ Most volunteer hours never touch the books. An electrician rewiring the kitchen counts. The person sorting cans every Saturday is a hero and, for accounting purposes, invisible.

→ A single gift of $250 or more needs a written acknowledgment before the donor can deduct it. A gala ticket over $75 with dinner attached needs a disclosure of how much is actually deductible. Skip it and the IRS penalty is $10 per ticket, up to $5,000 per event.

Honest admission from an accounting firm: a small congregation taking cash and checks, with no pledges and no gala, can handle all of this with decent donor software and a careful volunteer. We mostly earn our fee once matching grants and multi-year pledges show up.

All six rules, with the journal entries and the IRS sources:

https://njaccountstax.com/blog/accounting-for-donations-to-nonprofit-organizations

As for the treadmill: describe it on the receipt, put a fair value on it in your books, and do not, under any circumstances, let anyone hold the next board meeting on it.

#Nonprofit #NonprofitAccounting #Fundraising #Bookkeeping #SmallBusiness`,
  },
  {
    slug: 'what-happens-if-you-dont-file-taxes-for-3-years',
    title: "What Happens If You Don't File Taxes for 3 Years, Explained",
    excerpt:
      'Three unfiled years means three sets of penalties if you owe, up to 47.5 percent a year plus interest, or three refunds on an expiry clock if you are owed. Substitute returns, the six-year rule and how to catch up, with IRS sources.',
    date: '2026-10-14',
    minutes: 11,
    cover: '/blog/what-happens-if-you-dont-file-taxes-for-3-years/hero-hourglass-in-afternoon-light.webp',
    coverAlt:
      'A glass hourglass of pale sand on a dark wooden table, crossed by bands of low afternoon sunlight',
    linkedin: `Every house has one drawer. Takeout menus, a single AA battery of unknown charge, a key to nothing, and, in a surprising number of homes, three years of tax paperwork that nobody has opened.

The IRS envelopes are usually at the bottom. Moving them there felt like progress.

So what actually happens if you don't file taxes for three years? It splits on one question: do you owe, or are you owed?

If you owe, each year is its own bill, running on its own clock:

→ Failure to file: 5% a month, capped at 25%. Most of the damage lands in the first five months, like a gym membership with a joining fee.

→ Failure to pay: 0.5% a month, also capped at 25%. Together the ceiling is 47.5% per year, plus interest with no ceiling at all.

→ The IRS can file a substitute return for you. It counts the income and can skip the deductions you would have claimed. It is a stranger packing your suitcase.

If you are owed refunds, there is usually no penalty, but each refund expires three years after that return was due. For tax year 2022, the IRS said over 1.3 million people left about $1.2 billion unclaimed. That deadline passed in April. The 2023 one is next.

And for a year with no return, the IRS clock to assess tax never starts. Its own guidance says to keep your records indefinitely.

Awkward admission from an accounting firm: if all three years are one W-2 and probably refunds, you do not need us. You need your IRS transcripts, an afternoon and a pot of coffee.

The full breakdown, with the real arithmetic and the order to fix it in:

https://njaccountstax.com/blog/what-happens-if-you-dont-file-taxes-for-3-years

Open the drawer this week. The envelopes are rarely as bad as the drawer makes them sound. The battery, on the other hand, is definitely dead.

#Taxes #SmallBusiness #SelfEmployed #IRS #Bookkeeping`,
  },
  {
    slug: 'when-should-i-start-my-taxes',
    title: 'When Should I Start My Taxes? A Month-by-Month Answer',
    excerpt:
      'Starting your taxes and filing them are two different dates. Gather in January, file the week after your last form arrives, and start earlier still if you are self-employed. The calendar, with IRS sources.',
    date: '2026-10-13',
    minutes: 10,
    cover: '/blog/when-should-i-start-my-taxes/hero-metal-mailbox-with-red-flag.webp',
    coverAlt:
      'A weathered metal roadside mailbox with its red flag raised, standing on a wooden post in front of a dark green hedge',
    linkedin: `Every January there is one person who files their taxes on the first possible evening and then mentions it to you. Twice. With the calm of someone who has already packed for a trip that is three months away.

And every February, that same person opens an envelope from an investing app they forgot they had.

Here is the thing nobody says out loud: starting your taxes and filing your taxes are two different jobs with two different dates. Treating them as one is like saying dinner takes three minutes because that is how long the microwave ran.

What the IRS calendar actually looks like:

→ Late January: the filing season opens and W-2s arrive. Start a folder. Do not press the button.

→ Mid-February: brokerage forms are due. For the 2025 tax year, brokers had until February 17. This is the envelope.

→ File a return that is missing a form and you fix it with an amended return. The IRS says to allow 8 to 12 weeks for that, sometimes 16.

→ Wait until April and miss the deadline, and filing late costs ten times what paying late does. Owe $3,000 and that is $150 a month against $15.

So the answer is neither early nor late. It is the week after your last form arrives. For most people that is a quiet stretch between mid-February and mid-March that almost nobody uses.

Self-employed? You have four payment dates of your own, and one of the IRS quarters is two months long. We are accountants and we cannot explain that either.

Awkward admission from a firm that sells this: with one job and one W-2, you need a folder and a free evening, not us.

The full month-by-month calendar, checked against the IRS:

https://njaccountstax.com/blog/when-should-i-start-my-taxes

File in March. You are still allowed to tell two people.

#Taxes #SmallBusiness #SelfEmployed #IRS #Bookkeeping`,
  },
  {
    slug: 'do-i-charge-sales-tax-on-services-in-texas',
    title: 'Do I Charge Sales Tax on Services in Texas? The Full List',
    excerpt:
      'Texas taxes services by list: 16 categories are taxable and everything else is not. What is on the list, the homes-versus-businesses split, the 5 percent rule and filing dates, with Comptroller sources.',
    date: '2026-10-12',
    minutes: 10,
    cover: '/blog/do-i-charge-sales-tax-on-services-in-texas/hero-orange-lawn-mower-on-backyard-grass.webp',
    coverAlt:
      'An orange and white push lawn mower standing on a freshly cut backyard lawn in front of a dark line of trees',
    linkedin: `There is a moment, late on a Friday, when a Texas business owner stares at the tax field on an invoice the way you stare at a parking sign with four different sets of hours on it.

You fixed a gate. You did not sell a gate. Surely nobody taxes a person for owning a drill.

Sometimes they do. Texas has no general sales tax on services. It has a guest list. Sixteen categories of service are on it. If yours is one of them, you collect. If not, you do not. The bouncer does not care how hard you worked.

→ On the list: lawn care, janitorial work, pest control, locksmiths, appliance repair, dog grooming, web hosting. Also fortune telling, which they presumably saw coming.

→ Not on the list: accounting, legal work, most consulting, design. And repair labor on a home.

→ The strange one: rehang a gate at a house and the labor is not taxed. Rehang the identical gate behind a dentist's office and the whole bill is taxed, labor and hinges together. Same drill. Different building.

→ The expensive one: bundle a taxable and a non-taxable service into one price, and if the taxable part is more than 5 percent, Texas presumes the whole thing is taxable. A $600 design plus $400 of planting on one line is taxed on $1,000. On two lines, it is taxed on $400.

It is one red sock in a white wash. Small sock. Pink everything.

Awkward confession from an accounting firm: our own service is not on the list, and most one-trade businesses can sort this out with a single careful read. We wrote the careful read anyway.

The full list, the 5 percent rule, the rate and the filing dates, all checked against the Texas Comptroller:

https://njaccountstax.com/blog/do-i-charge-sales-tax-on-services-in-texas

Read it before Friday. The parking sign will still be confusing. The invoice will not.

#SalesTax #Texas #SmallBusiness #Bookkeeping`,
  },
  {
    slug: 'bookkeeping-terms',
    title: 'Bookkeeping Terms: 25 Plain-English Definitions for Owners',
    excerpt:
      'The 25 bookkeeping terms a small-business owner actually meets, grouped by where you meet them instead of A to Z. Plain-English definitions, worked numbers and IRS sources.',
    date: '2026-10-12',
    minutes: 11,
    cover: '/blog/bookkeeping-terms/hero-tabbed-notebook-glasses-pencil.webp',
    coverAlt:
      'An open notebook full of handwritten notes with a row of coloured sticky tabs along its edge, a pair of round glasses and a pencil resting on the page, beside a closed laptop on a wooden desk',
    linkedin: `There is a specific kind of "yes" that only happens on the phone with a bookkeeper.

She asks, "Do you want me to accrue that, or just expense it when it clears?" And you say "Yes." Firmly. Like a tourist agreeing to whatever the waiter just said, and hoping it is not the fish.

Bookkeeping is a foreign language where every word is something you already know, wearing a suit. So here is the phrasebook, minus the page about aardvarks.

→ Accounts receivable: money customers owe you. Accounts payable: money you owe. They sound like two departments in a building you would not want to visit. They are "owed to me" and "owed by me."

→ Debit and credit: left and right. That is all. Your bank taught you one is good news and one is bad. In the books they have no mood whatsoever.

→ Cash basis or accrual basis: do you count a sale when you are paid, or when you earn it? Send a $480 invoice on March 28, get paid April 19. Cash basis calls that April. Accrual calls it March. Move it to December and it is a different tax year.

→ Revenue, gross profit, net profit: three numbers that all get called "what I made." On $7,400 of sales with $2,100 of parts and $1,850 of other costs, only $3,450 is the real answer.

→ Write-off: the most optimistic word in the language. A $500 write-off does not hand you $500. It lowers the income you are taxed on by $500.

Awkward confession from an accounting firm: you need about ten of these words, not all 25, and you do not need us to learn them. We wrote the full list anyway. Our business model is apparently "explain it so well they can leave."

All 25, in the order you actually meet them, with the IRS pages linked:

https://njaccountstax.com/blog/bookkeeping-terms

Next time she asks, you will not say yes. You will say "which one saves me money?" And it will not be the fish.

#Bookkeeping #SmallBusiness #Accounting #Entrepreneurs`,
  },
  {
    slug: 'is-tax-forgiveness-real',
    title: 'Is Tax Forgiveness Real? What the IRS Actually Offers',
    excerpt:
      'The IRS has no program called tax forgiveness, but several real ones can settle, pause, or trim a debt. What each does, who qualifies, and what waiting costs, with IRS sources.',
    date: '2026-10-11',
    minutes: 10,
    cover: '/blog/is-tax-forgiveness-real/hero-metal-mailbox-against-hedge.webp',
    coverAlt:
      'A weathered metal mailbox with a raised red flag standing on a wooden post in front of a dark green hedge',
    linkedin: `There is a radio ad that plays at 7:40 every morning, and it sounds more confident about your tax bill than you have ever felt.

"The IRS is FORGIVING tax debt. You may qualify." Then a man reads the terms at the speed of an auctioneer who has left the oven on.

So is tax forgiveness real? Partly. But asking the IRS for "forgiveness" is like walking into a hardware store and asking for the fixing tool. They have several. Which one you need depends on what is broken.

→ The Offer in Compromise is the one that actually shrinks the debt. In fiscal 2025, taxpayers proposed 38,797 offers and the IRS accepted 5,464. Roughly one in seven, and mostly people with very little left to collect.

→ Penalty relief is what "one-time forgiveness" usually means. Three clean years of filing and paying on time, and certain penalties come off. The tax stays. Think of a library waiving the late fee. You still have to return the book.

→ Currently Not Collectible is a pause button, not a delete key. Penalties and interest keep growing while you are paused.

→ A payment plan forgives nothing. It costs $29 to set up online with direct debit, and it halves the failure to pay penalty for an individual who filed on time.

That last one matters more than it sounds. On $28,000 of unpaid tax, the penalty runs $140 a month. Six months of waiting for forgiveness costs $840. An approved plan drops it to $70.

Now the awkward bit for an accounting firm. If you owe under $50,000 and your returns are filed, you probably do not need us. It is a phone call and an online form. We keep writing posts that end this way. We have been told there are easier ways to run a business.

The full guide, program by program, with every IRS page linked:

https://njaccountstax.com/blog/is-tax-forgiveness-real

Open the envelope. The man on the radio will still be talking when you get back.

#TaxDebt #IRS #SmallBusiness #TaxRelief #Bookkeeping`,
  },
  {
    slug: 'do-babysitters-have-to-pay-taxes',
    title: 'Do Babysitters Have to Pay Taxes? The $400 and $3,000 Rules',
    excerpt:
      'Babysitting money is taxable, even in cash. What you owe depends on whether you are self-employed or a household employee. Both rules, with worked numbers and IRS sources.',
    date: '2026-10-09',
    minutes: 10,
    cover: '/blog/do-babysitters-have-to-pay-taxes/hero-toy-train-on-wooden-floor.webp',
    coverAlt:
      'A baby hand resting on a light wooden floor beside a curved wooden toy train track with a red and a black toy train car',
    linkedin: `There is a text message that has frightened more babysitters than any toddler ever has.

"Hi love, can you send me your Social Security number? Our accountant needs it."

You are nineteen. You have spent the year being paid in Venmo transfers with notes like "sorry about the slime." Nobody mentioned accountants.

Here is what nobody tells sitters. Yes, babysitting money is taxable, even the folded twenties at the front door. But there are two completely different sets of rules, and which one you get works a lot like the difference between a taxi and a chauffeur.

A taxi driver picks the route, owns the car and takes whoever waves. A chauffeur drives the family's car, on the family's schedule, by the family's rules. Same skill. Different job.

→ Taxi: you mind kids in your own home, set your own rates and rules. You are self-employed. Once you clear $400 in a year you file a return and pay self-employment tax, which is 15.3% on most of your net.

→ Chauffeur: you work in their living room, by the laminated schedule on their fridge. You are a household employee. Social Security and Medicare only kick in when one family pays you $3,000 or more in 2026. Your share is 7.65%, and the family matches it.

→ Chauffeur who is under 18 and still in school: those wages generally are not counted for Social Security and Medicare at all.

The difference is real money. On $4,950 from three families, a sitter who wrongly assumes she is self-employed pays about $699. As a household employee with one family over the line, her share is $260.

So that scary text is good news. It means a family is putting your work on the record and paying half the bill.

Now the part where an accounting firm tells you not to hire an accounting firm. Most babysitters do not need us. A notes app, a total per family and free filing software will do it. We have been told this is not how marketing works.

The full guide, checked line by line against IRS publications:

https://njaccountstax.com/blog/do-babysitters-have-to-pay-taxes

Send the number. Keep the slime note. It is the closest thing to a pay stub you have.

#Babysitting #Taxes #SideHustle #SelfEmployed #NannyTax`,
  },
  {
    slug: 'is-labor-taxed-in-florida',
    title: 'Is Labor Taxed in Florida? Repairs, Contractors, Services',
    excerpt:
      'Repair labor is taxed the moment any part is used, even a free one. Most contractor labor on buildings is not. The three categories Florida uses, with the state sources.',
    date: '2026-10-08',
    minutes: 9,
    cover: '/blog/is-labor-taxed-in-florida/hero-open-toolbox-wrenches-on-concrete-floor.webp',
    coverAlt:
      'An open blue toolbox on a concrete floor filled with rows of wrenches, sockets and screwdrivers, with a pair of hands reaching for a socket',
    linkedin: `Every repair tech has a part they give away for free. A hose clamp. A washer. A squirt of lubricant. It lives loose in the van, it costs nothing, and you feel quietly generous every time you say "no charge for that."

In Florida, that free hose clamp is the most expensive thing on the invoice.

Here is why. Florida does not tax labor by how hard you worked. It taxes labor by what you touched. Think of it like airline baggage. Nobody at the counter cares how carefully you packed. They only care which category the bag is in.

There are three categories.

→ Things that move. Cars, mowers, phones, a washing machine that plugs into the wall. Labor is tax free only if the job was labor and nothing else. Add one part, even a free one, and the whole bill is taxable. Not the part. The whole bill.

→ Things that are bolted to the planet. Roofs, driveways, tile, central air. The contractor pays tax on the materials at the supplier and, under most contracts, charges the customer no sales tax at all.

→ A short list of named services. Security, commercial cleaning, commercial pest control. It reads less like tax policy and more like the supporting cast of a detective novel.

The line between the first two can be thin. The state's own example is a mailbox. Bricked into a post, it is part of the property. Screwed onto a wooden post, it is a movable object. Somebody in Tallahassee wrote that down with a straight face, and we respect them for it.

The practical fix is two words. If a repair really was labor only, write "Labor Only" on the invoice and keep it. That note is your entire defense, and it is free.

Now the part where we talk ourselves out of work, which is apparently our whole marketing strategy. If you do one kind of job in one county, you do not need an accountant for this. Learn your category once, set the tax in your invoicing app, file on the state portal. Done.

It gets harder when one business straddles the categories. The handyman who fixes the dishwasher and the wall behind it. The cleaner with offices and homes.

The full guide, with every rule checked against the Florida Department of Revenue's own publications:

https://njaccountstax.com/blog/is-labor-taxed-in-florida

Be generous with your customers. Just keep the hose clamps in a labeled bin, so you know when you have been.

#FloridaBusiness #SalesTax #SmallBusiness #Contractors #Bookkeeping`,
  },
  {
    slug: 'why-is-accounting-important-in-business',
    title: 'Why Is Accounting Important in Business? 5 Honest Reasons',
    excerpt:
      'It shows whether you are making money, what you owe in tax and what you can afford next. Five reasons with worked numbers, and how little of it a very small business needs.',
    date: '2026-10-06',
    minutes: 10,
    cover: '/blog/why-is-accounting-important-in-business/hero-round-table-order-forms-boxes-laptop.webp',
    coverAlt:
      'A round wooden table seen from above with two taped cardboard parcels, handwritten order sheets, a clipboard of forms, pens, a roll of packing tape and an open laptop',
    linkedin: `Every business owner has three numbers that all answer "so, how's business?"

Revenue is the one you mention at parties.
Profit is the one you tell your spouse.
Cash is the one your landlord is interested in.

Most owners are only watching the first one. It is the biggest, and it comes with a nice chart.

Running a business on revenue alone is like driving with only the speedometer working. You know exactly how fast you are going. You have no idea how much fuel is left, and the engine light is under a sticker.

Here is one month for an online seller. The numbers are illustrative. The shape is extremely real.

→ Sales: $18,400. Best month ever.

→ Profit: $4,850, after the cost of what was sold, fees and shipping.

→ Bank balance: down $550. Because $6,300 was still sitting in a payout queue and $9,000 went on stock for next month.

A good month, and the bank account got smaller. Without the middle number you cannot tell that apart from a bad month, and the two call for opposite reactions.

That is why accounting is important in business. Not the forms. The dials.

→ The IRS lists what good records are for, and the first item is to monitor the progress of your business. Tax comes further down its own list.

→ If you expect to owe $1,000 or more, you generally have to pay estimated tax during the year. That is hard to estimate from a feeling.

→ A deduction you cannot prove is a deduction you may not get to keep.

Now the awkward bit. An accounting firm explaining why accounting matters is about as surprising as a barber recommending a haircut.

So here is what the barber leaves out. If you are a one-person business with a few dozen transactions a month, you need a separate bank account, a spreadsheet and one honest hour a month. The IRS says the law does not require any special kind of records. You do not need us yet.

The full version, with the sums worked through and every source linked:

https://njaccountstax.com/blog/why-is-accounting-important-in-business

Go and find out what your landlord's number is. They already know.

#SmallBusiness #Accounting #Bookkeeping #CashFlow #Entrepreneurship`,
  },
  {
    slug: 'how-much-does-it-cost-to-do-your-taxes',
    title: 'How Much Does It Cost to Do Your Taxes? The Real Numbers',
    excerpt:
      'From $0 with IRS Free File to $600 or more for a business return. The IRS’s own averages, what moves the price, how preparers bill, and when free is enough.',
    date: '2026-10-05',
    minutes: 10,
    cover: '/blog/how-much-does-it-cost-to-do-your-taxes/hero-wooden-desk-tax-folder-coins.webp',
    coverAlt:
      'A wooden desk with a paper folder labelled taxes, a folded banknote, scattered coins, reading glasses, stacked files and a vintage rotary telephone',
    linkedin: `You know the moment. Forty minutes into "free" tax software, you mention one small thing, and a new screen appears. The screen has a price on it.

Nobody did anything wrong. You just asked a question that sounds like it has one answer and actually has about five.

Asking what it costs to do your taxes is like asking a mechanic what it costs to fix a car. The only honest reply is: well, what is it doing?

So here are real numbers, from the one source almost nobody reads. The IRS publishes its own estimate of how painful its own form is. It sits near the back of the 1040 instructions, like a confession.

→ Average filer: about 12 hours and $290.

→ No business income: about 8 hours and $160. That is 71% of returns.

→ Business income: about 21 hours and $610.

→ Of those 21 hours, 10 are recordkeeping. Filling in the actual form is 5. Roughly half the job is looking for things.

→ If your adjusted gross income is $89,000 or less, IRS Free File costs $0 for the federal return. Start from the IRS page, not the software company's own site, or you get the paid version.

That fourth line is the whole secret of what a business return costs. Nobody's tax return is expensive. Their January is expensive. A preparer quoting $900 is usually not pricing the return. They are pricing twelve months of uncategorised bank statements, done all at once, in March, by the most expensive person in the building.

One to walk away from: the IRS says to avoid any preparer whose fee is a percentage of your refund.

In fairness, our profession did this to itself. Accountants spent decades answering "what will it cost" with "it depends," which is accurate and also the least reassuring sentence in the language. We put our prices on a page mostly out of embarrassment.

And yes, we are about to say the thing again: if you have a W-2 and the standard deduction, you do not need us. File free. Spend the money on something with a better story.

The full breakdown, with every source linked:

https://njaccountstax.com/blog/how-much-does-it-cost-to-do-your-taxes

So. What is yours doing?

#Taxes #SmallBusiness #TaxPrep #IRS #Bookkeeping`,
  },
  {
    slug: 'is-tax-relief-advocates-legit',
    title: 'Is Tax Relief Advocates Legit? An Honest, Sourced Answer',
    excerpt:
      'Yes, it is a real, BBB-accredited company. Whether it fits your tax debt is a separate question. The public record, the real costs, and five questions to ask before signing.',
    date: '2026-10-01',
    minutes: 10,
    cover: '/blog/is-tax-relief-advocates-legit/hero-magnifier-documents-phone-desk.webp',
    coverAlt:
      'Overhead view of a magnifying glass resting on printed documents beside a smartphone, a fountain pen, a cup of coffee and a laptop on a pale wooden desk',
    linkedin: `You have typed a company's name into a search bar and then added the word "legit." Do not be embarrassed. It is the adult version of sniffing the milk.

This week's most-asked version in our corner of the internet: is Tax Relief Advocates legit?

Short answer: yes. Real company, Irvine California, BBB accredited since 2018, A+ rating when we checked on October 1.

Longer answer: "legit" is the lowest bar there is.

A restaurant with a health inspection certificate on the wall will not poison you. That certificate says nothing about whether you will like dinner, or what dinner costs.

So here is what is actually worth checking, with any tax relief firm at all:

→ A star rating and a long complaints list can both be true at once. Read the complaints for the pattern, not the count.

→ Only enrolled agents, CPAs and attorneys can represent you before the IRS. Ask for the person's name. If the answer is a department, that is an answer.

→ No firm has a private door. Every one of them uses the same IRS programs you can apply for yourself.

→ The IRS charges $29 to set up a payment plan online with direct debit, if you owe $50,000 or less. Paying thousands for that is like hiring movers to carry one box across the street. Sensible if the box is a piano. Usually it is a box.

→ Once a payment plan is approved, the monthly late-payment penalty drops from 0.5% to 0.25% for individuals who filed on time. Deciding is cheaper than browsing.

In fairness, we are an accounting firm reviewing a neighbor, which is a bit like one restaurant reviewing another. Salt accordingly. We have never worked with them and we say so in the piece. We also do not negotiate with the IRS ourselves, which makes us a strange choice of critic and a fairly safe one.

Everything is sourced to the IRS, the FTC and the BBB profile:

https://njaccountstax.com/blog/is-tax-relief-advocates-legit

The certificate on the wall means you can sit down. You still have to read the menu.

#SmallBusiness #TaxDebt #IRS #TaxRelief #Bookkeeping`,
  },
  {
    slug: 'does-shopify-collect-sales-tax',
    title: "Does Shopify Collect Sales Tax? What It Does and Doesn't Do",
    excerpt:
      'Shopify charges sales tax at checkout once you switch it on, but it never files or remits it. Where the line falls, the one exception, and why Etsy is different.',
    date: '2026-09-30',
    minutes: 10,
    cover: '/blog/does-shopify-collect-sales-tax/hero-packing-desk-labels-laptop.webp',
    coverAlt:
      'An overhead view of a wooden desk with labelled shipping boxes, a tape dispenser, printed order forms on a clipboard and an open laptop',
    linkedin: `There is a column in your Shopify reports called "taxes." You have looked at it. You have never once clicked it.

Fair enough. It has a number in it, the number goes up, and nothing on the screen has ever suggested you should do something about that.

Here is the thing nobody tells new store owners: Shopify collects sales tax. Shopify does not send it anywhere.

Picture a waiter who adds the tax line to your check perfectly, hands you the cash at the end of the night, and goes home. Impeccable arithmetic. Zero follow-through.

What that means in practice:

→ Shopify charges tax only in the states you switched on. A brand new store charges nothing, anywhere, until you tell it to.

→ Registering, filing and paying are all you. No form is generated. No deadline is tracked.

→ The tax arrives in your payout mixed in with your revenue. It looks like a good month. It is a slightly less good month wearing a costume.

→ One real exception: orders through the Shop app are collected, remitted and filed by Shopify. Orders through Shop Pay on your own checkout are not. Same brand, one word apart, opposite treatment.

→ Etsy is different because state law makes it different. Etsy is a marketplace facilitator. Your own store is not a marketplace. It is your shop.

The fix costs about ten minutes a month. Book the collected tax as a liability rather than revenue, and sweep the cash into a separate account. Then the quarterly payment is a transfer instead of an event.

And the part we are apparently constitutionally unable to stop saying: if you sell in one state and ship mostly within it, you do not need us for this. Register once, file on the state portal, roughly twenty minutes a quarter. We would rather tell you that than invoice you for it.

It stops being twenty minutes when the states multiply. That is a different conversation, and a longer one.

Full breakdown, including the nexus thresholds and the bits that catch people out:

https://njaccountstax.com/blog/does-shopify-collect-sales-tax

Shopify is an excellent waiter. Just remember that nobody has walked the money to the bank yet.

#Shopify #Ecommerce #SalesTax #SmallBusiness #Bookkeeping`,
  },
  {
    slug: 'what-happens-if-i-didnt-file-last-years-taxes',
    title: "What Happens If I Didn't File Last Year's Taxes? Next Steps",
    excerpt:
      "If you're owed a refund, there's no penalty, but a three-year clock. If you owe, filing late costs ten times more than paying late. What the IRS can do, and how to catch up.",
    date: '2026-09-28',
    minutes: 10,
    cover: '/blog/what-happens-if-i-didnt-file-last-years-taxes/hero-bundle-of-unopened-letters.webp',
    coverAlt:
      'A stack of airmail envelopes and a handwritten card tied together with twine on a dark table',
    linkedin: `There is an envelope from the IRS on your kitchen counter. It has been there since June. At this point it is less a letter and more a coaster.

If you didn't file last year's return, here's the part nobody tells you: the IRS is far more upset that you didn't file than that you didn't pay.

Think of a parent who is mostly fine that you missed curfew, but genuinely hurt that you didn't text. Not filing is the not-texting.

The numbers, straight from the IRS:

→ Not filing costs 5% of the unpaid tax per month, up to 25%.

→ Not paying costs 0.5% per month. Ten times less.

→ Owe $4,000 and file five months late, and the penalties come to about $1,000. File on time and just not pay, and those same five months cost $100.

→ If the IRS owes you a refund, there is no penalty at all. But you only have three years to claim it, and then the money is gone for good.

So the move is almost always the same: file the missing return now, even if you can't pay yet.

We're accountants. Opening IRS envelopes is, sadly, one of the more exciting parts of our week. We wrote the whole thing up in plain English, including the version where you honestly don't need to hire anyone at all.

https://njaccountstax.com/blog/what-happens-if-i-didnt-file-last-years-taxes

Go ahead and lift the mug. The envelope is smaller than it looks.

#SmallBusiness #Tax #IRS #Bookkeeping #SelfEmployed`,
  },
  {
    slug: 'sales-tax-compliance-services',
    title: 'Sales Tax Compliance Services: What Small Businesses Need',
    excerpt:
      'What sales tax compliance services cover, whether labor is taxed in Texas, Florida and New York, when returns are due, and when you can honestly do it yourself.',
    date: '2026-09-26',
    minutes: 10,
    cover: '/blog/sales-tax-compliance-services/hero-vintage-cash-register-counter.webp',
    coverAlt:
      'A pale green vintage cash register with a hand crank on a shop counter beside a white teacup and saucer',
    linkedin: `It's the 19th. The sales tax return is due tomorrow. And you are staring at a $50 invoice that says "tightened loose bolts," wondering whether the drop of oil you used on the stuck one counts as a sale.

In Florida, it might. That is not a joke. It is the Department of Revenue's own example.

With sales tax, you are the middleman. You collect it from your customer, hold it for a few weeks, and hand it to the state — like being the friend stuck holding everyone's coats at a party, except the coats are money and the host can audit you.

What trips up small businesses most is labor:

→ Texas taxes a list of services. Repairing a homeowner's kitchen is not on it. Repairing a restaurant's kitchen is.

→ Florida exempts labor-only repairs, but only if your records prove no part or material went in. One part, and the whole charge is taxable.

→ New York taxes contractor repair work, labor included. Capital improvements are not taxed.

And every one of those states wants a return even when you sold nothing. The zero return feels silly. States do not find it silly.

We are accountants, so reading three states' sales tax bulletins counts as a fun evening for us. We wrote it all up in plain English, including when you honestly do not need to pay anyone to handle this.

https://njaccountstax.com/blog/sales-tax-compliance-services

A drop of oil is cheap. Knowing what it means is cheaper than finding out later.

#SmallBusiness #SalesTax #Bookkeeping #Contractors #Tax`,
  },
  {
    slug: 'why-is-tax-relief-services-calling-me',
    title: 'Why Is Tax Relief Services Calling Me? And How to Stop It',
    excerpt:
      'The calls are not the IRS. They start because your number sold to a lead list, usually after a public tax lien. How the pitch works, and how to make it stop.',
    date: '2026-08-28',
    minutes: 9,
    cover: '/blog/why-is-tax-relief-services-calling-me/hero-desk-phone-document-tray.webp',
    coverAlt:
      'A classic black push-button desk telephone beside a wire document tray holding white papers on a wood-veneer office desk',
    linkedin: `You know the call. Different number every time, always a "Senior Tax Resolution Specialist," always somehow free to talk right this second.

Here's the part nobody mentions: that is not the IRS.

A tax lien is public record. Filing one is less like sealing an envelope and more like putting your phone number on a billboard — and there is an entire industry out there that reads billboards for a living. Your number hit a lead list, the list got sold, the phone started ringing. None of it is coincidence. It's the product working exactly as designed.

Three things worth knowing:

→ The IRS opens with a letter. Not a call, not a text, and never a gift card. If someone skipped the boring envelope stage entirely, be suspicious.

→ "Pennies on the dollar" is a sales line, not a program. Offer in Compromise is real — but the IRS decides who qualifies, and a call centre gets exactly zero votes.

→ Most of what they want to charge you for is free at irs.gov. Tedious, yes. Free, also yes.

We're accountants. We are not, by trade, a thrilling people. But we wrote the whole thing up in plain English anyway — including the part about making the calls actually stop.

https://njaccountstax.com/blog/why-is-tax-relief-services-calling-me

Your Senior Tax Resolution Specialist will have to find someone else to help.

#SmallBusiness #Tax #IRS #Bookkeeping #TaxRelief`,
  },
  {
    slug: 'do-seniors-have-to-file-taxes',
    title: 'Do Seniors Have to File Taxes? A Plain-English Answer',
    excerpt:
      'There is no age when filing stops. The 2025 income thresholds for people over 65, what income the IRS counts, the Social Security rules, and the new senior deduction.',
    date: '2026-08-28',
    minutes: 10,
    cover: '/blog/do-seniors-have-to-file-taxes/hero-tax-folders-reading-glasses-desk.webp',
    coverAlt:
      'A wooden desk with two folders labeled taxes, a vintage rotary telephone, wire-rimmed reading glasses, loose coins and cash under a warm desk lamp',
  },
  {
    slug: 'is-fresh-start-tax-relief-legit',
    title: 'Is Fresh Start Tax Relief Legit? What Is Real, What Is Not',
    excerpt:
      'The IRS Fresh Start changes are real, but they are not a program you enroll in. What is genuine, what is a sales pitch, and what you can do yourself for free.',
    date: '2026-08-27',
    minutes: 9,
    cover: '/blog/is-fresh-start-tax-relief-legit/hero-calculator-magnifier-tax-form.webp',
    coverAlt:
      'Overhead view of a calculator and a magnifying glass resting on a printed 1040 tax form with W-9 and W-4 forms on a wooden desk',
  },
  {
    slug: 'when-to-hire-a-tax-attorney',
    title: 'When to Hire a Tax Attorney (and When You Don’t)',
    excerpt:
      'The specific situations that genuinely need a tax attorney, the far more common ones that don’t, and a 60-second gut-check to tell them apart.',
    date: '2026-08-27',
    minutes: 9,
    cover: '/blog/when-to-hire-a-tax-attorney/hero-stacked-case-documents.webp',
    coverAlt:
      'A close-up overhead view of a thick stack of assorted papers and documents fanned out on a desk surface',
  },
  {
    slug: 'bookkeeping-vs-accounting',
    title: 'Bookkeeping vs. Accounting: What’s the Difference?',
    excerpt:
      'A bookkeeper records the numbers; an accountant interprets them, files your taxes, and tells you what to do next. Where the line actually falls, and what each one costs.',
    date: '2026-08-25',
    minutes: 9,
    cover: '/blog/bookkeeping-vs-accounting/hero-calculator-notepad-cash.webp',
    coverAlt:
      'Overhead view of a scientific calculator and a blank spiral notepad resting on a fan of US dollar bills, with a silver pen laid beside them on a white marble surface',
  },
  {
    slug: 'tax-resolution-services',
    title: 'Tax Resolution Services: What They Actually Cover',
    excerpt:
      'Tax resolution services cover IRS payment plans, Offers in Compromise, and penalty relief. What’s real, what’s a scam, and what you can do yourself for free.',
    date: '2026-08-24',
    minutes: 9,
    cover: '/blog/tax-resolution-services/hero-desk-calculator-notices.webp',
    coverAlt:
      'A calculator, phone, pay stub and a notepad with handwritten totals spread across a desk',
  },
  {
    slug: 'accrual-basis-accounting',
    title: 'Accrual Basis Accounting: What It Is and How It Works',
    excerpt:
      'Accrual basis accounting counts income when you earn it and expenses when you incur them. Who has to use it, and why it can show a profit while your bank account disagrees.',
    date: '2026-08-17',
    minutes: 9,
    cover: '/blog/accrual-basis-accounting/hero-ledger-and-unpaid-invoices.webp',
    coverAlt:
      'An open leather-bound ledger with hand-ruled columns of numbers on a wooden desk, beside a clipped stack of invoices, a rolled landscape blueprint tied with string, stacked stone paver samples, an old adding machine with curling paper tape, and a cooling mug of coffee',
  },
  {
    slug: 'how-much-does-a-tax-attorney-cost',
    title: 'How Much Does a Tax Attorney Cost? A Straight Answer',
    excerpt:
      'Real ranges by the hour and by the case, when you actually need one, and the free tax help most people never hear about.',
    date: '2026-08-10',
    minutes: 9,
    cover: '/blog/how-much-does-a-tax-attorney-cost/hero-desk-folders-and-legal-pad.webp',
    coverAlt:
      'An overhead view of a stack of manila folders tied with string, a yellow legal pad covered in handwritten notes, an antique push-button calculator, and wire-rimmed reading glasses on a worn wooden desk',
  },
  {
    slug: 'cash-basis-accounting',
    title: 'Cash Basis Accounting: What It Is and When It Works',
    excerpt:
      'Cash basis accounting counts money when it moves, not when it’s earned. What it means, who has to switch to accrual, and when it’s smart to do it anyway.',
    date: '2026-07-29',
    minutes: 9,
    cover: '/blog/cash-basis-accounting/hero-cash-drawer-and-ledger.webp',
    coverAlt:
      'An open cash drawer with neatly stacked bills and coins beside a spiral notebook of hand-ruled daily totals and a fan of paper receipts, on a sunlit wooden counter',
  },
  {
    slug: 'fund-accounting',
    title: 'What is fund accounting? A plain-English guide for nonprofits',
    excerpt:
      'Fund accounting tracks donations and grants by purpose instead of one bank total. What it means, when a spreadsheet still works, and when a CPA has to sign off.',
    date: '2026-07-25',
    minutes: 9,
    cover: '/blog/fund-accounting/hero-ledger-and-fund-folders.webp',
    coverAlt:
      'A worn ledger book, folders labeled Donations, Expenses and Volunteers, and an old adding machine with curling paper tape on a sunlit wooden desk',
  },
  {
    slug: 'can-you-do-taxes-without-w2',
    title: 'Can you do taxes without a W-2? Yes — here’s exactly how',
    excerpt:
      'The IRS has a form for exactly this. How Form 4852 works, how to pull your wage data free, and why waiting costs ten times more than owing.',
    date: '2026-07-22',
    minutes: 9,
    cover: '/blog/can-you-do-taxes-without-w2/hero-missing-w2-paperwork.webp',
    coverAlt:
      'A torn-open IRS envelope, a fan of paper pay stubs, and a laptop showing a blank tax form on a kitchen table',
  },
  {
    slug: 'do-i-need-an-accountant-for-your-small-business',
    title: 'Do you actually need an accountant for your small business?',
    excerpt:
      'Six honest signs it’s time, three signs it isn’t, the real cost math, and the questions to ask before you hire.',
    date: '2026-07-15',
    minutes: 8,
    cover: '/blog/do-i-need-an-accountant-for-your-small-business/hero-kitchen-table-shoebox.webp',
    coverAlt:
      'A small-business owner at her kitchen table with a laptop and a shoebox of paper receipts, morning window light',
  },
];

/** Newest `n` posts, for the feed and for "keep reading" rails. */
export function latestPosts(n: number): Post[] {
  return POSTS.slice(0, n);
}

/** Look up a single post by slug. Returns undefined if it is not registered. */
export function postBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/**
 * Every post except the one given — the candidate pool for internal links.
 * Internal linking was a 🔴 audit finding: blog posts are the only pages that
 * rank, and they were passing no authority to the commercial pages.
 */
export function otherPosts(slug: string): Post[] {
  return POSTS.filter((p) => p.slug !== slug);
}
