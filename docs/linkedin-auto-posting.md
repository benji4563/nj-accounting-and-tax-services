# LinkedIn auto-posting — setup and how it works

Every blog post published by the `nj-seo-blog-post` routine is also posted to
the NJ's Accounting LinkedIn company page.

- **Company page:** https://www.linkedin.com/company/njaccountstax
- **API company_id:** `145227827` — the numeric identifier Zapier and the
  LinkedIn API use. **This is NOT the vanity slug and must not be changed to
  it.** The page got the vanity URL `njaccountstax` on 2026-09-26; the numeric
  id is unaffected by that and remains what every API call needs. Public links
  use the slug, API calls use the number.
- **Mechanism:** Zapier MCP → LinkedIn `create_company_update`, called
  directly by the routine
- **Trigger:** step 12 of the daily `nj-seo-blog-post` routine, after the post
  is confirmed live in production (step 11 writes and validates the copy)
- **Set up:** 2026-09-25; switched to direct posting 2026-10-09

---

## INCIDENT 2026-12-01 — the same post published 4 days running

**Cause: the `Schedule Daily LinkedIn Company Update` Zap was still switched on.**
It fired at ~01:01am every day and re-published the September tax-relief test
copy. Zap history showed five identical successful runs — 27, 28, 29, 30 Nov
and 1 Dec — and they accounted for the whole 5/100 monthly task usage.

A **Schedule trigger fires on a timer regardless of whether anything was
published**, so it was always going to repeat whatever body it holds. Ben was
told to turn it off on 2026-09-26; it was never turned off.

**Fixed:** turned off 2026-12-01, verified off after a full page reload.

What it was NOT — ruled out before touching Zapier:

- **Not the website.** `lib/posts.ts` ordering is correct (`POSTS[0]` was the
  23 Nov post), and the live feed had 47 items in the right order. The
  repeated article sat at position ~35.
- **Not the routine.** It had published nothing since 23 Nov — the keyword
  pool hit the stop rule — so it made no LinkedIn call in that window at all.

**Still open:** `RSS to LinkedIn Company Update` (Zap id `381460863`) is
**on** but has **zero runs in 30 days**, despite ~10 new feed items in that
period. It is enabled yet not firing, so its trigger or action is incomplete.
It is also redundant now that the routine posts directly, and if it ever does
start working it will double-post. Recommend turning it off.

**Zap ids:** Schedule `381408589` (off), RSS `381460863` (on, dormant).

**If duplicates appear again, check Zap history FIRST**
(`zapier.com/app/history`) — it names the culprit in one screen and is far
faster than reasoning about the feed.

---

## Current status: direct posting via the Zapier MCP (since 2026-10-09)

The routine posts each article itself, once, with `execute_zapier_write_action`:

```
selected_api: LinkedInCLIAPI
action:       create_company_update
tool_name:    linkedin_create_company_update
params:
  company_id:    "145227827"
  comment:       the post's `linkedin` field from lib/posts.ts
  submitted_url: https://njaccountstax.com/blog/<slug>
  title:         the post title
```

Success is `"lifecycleState": "PUBLISHED"` with a `url` for the post in the
result, so a run can report the post link itself. Confirmed working on
2026-10-09 and 2026-10-12. The 2026-10-12 call passed no `connection_id` and
used the default connection.

Rules the routine follows:

- **One call per run.** If it errors or times out, do not retry: a timed-out
  call may still have published. Report the error and the copy instead.
- **Only after the article URL returns 200 in production.**
- **Never `linkedin_create_share_update`** — that posts to a personal profile.

Before posting, the copy is checked with
`python .claude/skills/nj-seo/scripts/post_to_linkedin.py --comment-file <file> --url <url> --dry-run`
(3,000-character limit, no unescaped parentheses). That script's webhook mode
is a fallback only.

**The RSS Zap described further down is retired.** On 2026-10-01 it published
placeholder text because its fields were never mapped. Everything below from
"Status: LIVE" to the end of "How it posts" is kept as history and as the
recipe if the RSS route is ever wanted again. The `linkedin` field is still
published in the feed as `<content:encoded>`.

---

## History — the RSS Zap (retired 2026-10-09)

### Status: LIVE and confirmed posting (2026-09-25)

The Zap is on and a test post published successfully to the company page.
End-to-end path proven:

    lib/posts.ts `linkedin`  ->  <content:encoded> in rss.xml
        ->  RSS by Zapier  ->  LinkedIn Create Company Update  ->  published

The first fully unattended run is the 9:17am routine publishing a new article,
which enters the feed as a genuinely new item and triggers the Zap on its own.

**Note on the RSS trigger:** it only fires for items that appear *after* the
Zap is enabled. Articles already in the feed at setup time are treated as seen
and will not be replayed — which is correct, it stops 12 old posts flooding the
page. To publish an existing article, use the Zap's own Test action.

**Checking whether something posted:** ask Ben. LinkedIn redirects every
logged-out request to a sign-in page, so it cannot be verified from here. What
*can* be checked from here is the feed — run `verify_feeds.py`, that is the
input side and it is fully inspectable.

---

## Connection details (verified 2026-09-25)

The Zapier LinkedIn connection was reconnected on 2026-09-25 and the company
page now resolves:

```
company_id: "145227827"  ->  "Njaccountstax"
```

### connection_id (was required in September; not needed on 2026-10-12)

The note below was true when written. The 2026-10-12 direct call succeeded
without any `connection_id`. Try without it first, and come back here only if
the authorization error reappears.

`connection_id: 66209388` is **required on every call**. Without it the action
fails with:

> Authorization error: Authorization access_token missing for LinkedIn.

...even though `list_zapier_connections` reports the connection as healthy and
freshly refreshed. The default-connection path does not pick up the token; only
an explicit `connection_id` does.

It is a **number** (`66209388`, from the `connectionId` query param on the
reconnect URL) — *not* the connection UUID that `list_zapier_connections`
returns as `connection_id`. Passing the UUID errors with
`expected number, received NaN`.

If the token expires again, reconnect at:

**https://mcp.zapier.com/api/v1/connect-auth/LinkedInCLIAPI?accountId=28664510&connectionId=66209388**

and re-verify with:

> Resolve the `company_id` enum for `linkedin_create_company_update`, connection_id 66209388

Two things must stay true or posting breaks:

1. **You must remain an admin of the company page.** Zapier: *"You must be an
   administrator of a Company Page for it to show up here."*
2. **Organization/page scopes must be granted**, not just personal-profile
   scopes.

---

## What gets posted — voice is not optional

Not an RSS dump, and not a straight-faced summary either.

**Every LinkedIn post must be written through the
`anthropic-skills:seo-blog-humor-style` skill.** Invoke it before writing the
copy — the same skill the blog posts themselves go through. This is a standing
rule set by Ben on 2026-09-25, and the reasoning is the whole strategy:

> Accounting is a boring niche. Funny and interesting is the differentiator.
> A correct, dull post about tax liens is indistinguishable from every other
> firm's correct, dull post about tax liens, and it will be scrolled past.

Calibration for this audience: NJ's talks to small-business owners, and the
brand guidelines say *plain-spoken, calm, jargon-free — never a stuffy
accounting firm.* That earns more comedic latitude than a government or
enterprise buyer would, so run warm and personality-forward, not cautious.

### The shape

- **A hook that breaks the ice** — recognition humor works best here. Name the
  thing the reader has actually experienced so precisely that they think
  "that is exactly it." Never the headline restated.
- **An everyday analogy** doing the teaching, so the mechanism lands without
  jargon.
- **2–4 short lines of real substance**, so the post stands alone for someone
  who never clicks. The jokes sit *around* the facts, never inside them — a
  wrong-but-funny post costs more than a dull one.
- **One beat of light self-deprecation**, aimed at the firm. Never at the
  reader, never at a competitor.
- **A running callback** — plant something small in the hook, bring it back in
  the sign-off, so the post reads authored rather than assembled.
- **The full URL** on its own line.
- **3–5 relevant hashtags.** No hashtag soup.
- **A wry sign-off**, not "read more."

### Non-negotiables from the skill

- PG-13 ceiling. Nothing political, controversial, or divisive — ever.
- Universal references only. If a joke needs a cultural or generational
  footnote, cut it.
- Sprinkle, don't slather. A LinkedIn post is short, so beats land closer
  together than in a blog post, but humor is still seasoning.
- At least one moment must feel specific and authored, not generic filler.

## How it posts: RSS feed -> Zapier -> LinkedIn

Zapier polls `https://njaccountstax.com/rss.xml` from its own cloud and posts
new articles to the company page. **Nothing local has to be running** — the
desktop app can be closed and posting still happens.

### The trick that keeps the copy good

A plain RSS-to-LinkedIn Zap can only template the feed's own fields, so posts
come out as a title and a link, which is exactly the dull output the humor rule
exists to prevent.

So the good copy travels *inside the feed*. Each post in `lib/posts.ts` carries
a `linkedin` field holding its finished, humor-skill-written LinkedIn copy, and
`app/rss.xml/route.ts` publishes it as `<content:encoded>`. The Zap maps that
field onto LinkedIn's Update Content.

```
lib/posts.ts  ->  linkedin: "..."
                     |
app/rss.xml/route.ts  ->  <content:encoded><![CDATA[ ...copy... ]]></content:encoded>
                     |
RSS by Zapier  ->  Create Company Update  ->  Update Content
```

Posts without a `linkedin` field fall back to the excerpt, so nothing ever
publishes empty.

Verified 2026-09-25 end to end: the feed parses as valid XML and the copy
round-trips with newlines, arrows, em dashes, curly apostrophes and double
quotes all intact.

### Zap setup — one time

1. **Trigger:** *RSS by Zapier -> New Item in Feed*
   - Feed URL: `https://njaccountstax.com/rss.xml`
   - RSS by Zapier is available on the free plan. Webhooks by Zapier is not,
     which is why this is the route.
2. **Action:** *LinkedIn -> Create Company Update*
3. **Map the fields:**

   | LinkedIn field | RSS field |
   |---|---|
   | Update Content | **Content Encoded** — not Description, not Title |
   | LinkedIn Company Page | Njaccountstax, id 145227827 |
   | Media URL | Link |
   | Preview - Title | Title |
   | Preview - Description | Description |

   The only mapping that really matters is **Update Content -> Content
   Encoded**. Map it to Description and you get the dull version.
4. Test the Zap, check the post looks right, then turn it on.

### Cadence note

The blog routine publishes daily, so the feed gains one item a day and the Zap
posts one update a day. Zapier's RSS trigger polls on its own interval — a new
post typically appears within about 15 minutes on paid plans and up to an hour
on free. That lag is fine and needs no handling.

### Do not leave a Schedule-triggered Zap enabled

A `Schedule by Zapier` trigger fires on a timer regardless of whether anything
was published, which posts duplicates or blanks. The trigger must be RSS.

## Failure policy

LinkedIn posting is **step 12, after** the blog post is confirmed live. It is
deliberately last and deliberately non-fatal: if LinkedIn fails, the blog post
has already shipped and that is the thing that matters. The routine reports the
failure plainly rather than retrying in a loop or marking the run as failed.

## If you would rather not depend on the desktop app

The routine only runs while the Claude desktop app is open. If you want posting
to happen regardless, the alternative is a native Zapier Zap:

- **Trigger:** RSS by Zapier → New Item in Feed → `https://njaccountstax.com/rss.xml`
- **Action:** LinkedIn → Create Company Update

That runs in Zapier's cloud on its own schedule and needs no local process.
The trade-off is post quality: a Zap can only template the feed fields
(title, excerpt, link), so you lose the written hook. Reasonable fallback,
weaker posts. You can also run both if you are careful not to double-post —
they would need different triggers.


---

## Post-deploy check — do not skip this

A malformed feed **silently kills LinkedIn posting**: Zapier cannot parse it,
so it just stops, with no error anywhere you would look. HTTP 200 proves
nothing. Always parse it.

```bash
python .claude/skills/nj-seo/scripts/verify_feeds.py --expect-linkedin 1
```

It parses both `rss.xml` and `sitemap.xml`, checks every `<item>` has the tags
it should, verifies `<content:encoded>` is present and under 3,000 characters,
and counts how many posts carry bespoke LinkedIn copy rather than falling back
to the excerpt. Exit 0 = healthy.

### The bug this exists to catch

On 2026-09-25 the live feed was malformed and had been since it shipped. Every
closing tag inside `<item>` was missing. Cause: building the XML as

```js
`    <item>\n` +
`      <title>${escapeXml(post.title)}</title>\n` +   // <- ...</title>\n dropped
```

miscompiles in the production build. SWC merges the adjacent template literals
and drops the literal segment following each `${}` interpolation. **The dev
server does not do this**, so it was correct on localhost and broken in
production.

Both routes now build their XML as single multi-line template literals.
**Do not "tidy" them back into concatenated chunks.**

The wider lesson: for anything prerendered, verifying against `next dev` is not
verification. Check `.next/server/app/<route>.body`, or run `next start`.
