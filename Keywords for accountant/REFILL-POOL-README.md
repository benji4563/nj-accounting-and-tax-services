# Refilling the keyword pool

## RESOLVED 2026-12-02 — pool is back to 31, via Serpstat

Apify was still out of credit and Autocomplete still rate-limited, so the pool
was refilled from **Serpstat `keywords/related`** through the Firecrawl
Alexandria connector. It returns volume, CPC and difficulty, which is what
`pick_keyword.py` sorts on.

- Spend: **59 Firecrawl credits** of 109 (33 + 26). 50 left; resets 11 Dec.
- Two of the first three calls hit Serpstat's rate limit — **run them one at a
  time, not batched in parallel.**
- Output: `keyword-clusters-v4.csv`, 28 curated rows, picked up automatically
  by the `keyword-clusters*.csv` glob.
- Pool: **9 -> 31 unused.** Stop rule was NOT lowered; it never needed to be.

New top of pool, against an old pool that peaked at 170 volume:

| Keyword | Vol | KD |
|---|---|---|
| how to file past years taxes | 6,600 | 29 |
| why do i owe taxes | 2,900 | 36 |
| what can i write off on my taxes | 2,900 | 35 |
| what are back taxes | 1,600 | 8 |
| how do i find out if i owe back taxes | 1,300 | 4 |

**Provenance:** figures sit in `volume`/`kd`/`cpc_usd` plus `serpstat_*`.
The `dfs_*` and `kp_*` columns are deliberately empty — those providers did not
supply this batch. Nothing was estimated.

**What was dropped and why:** ~60 of the 90 returned rows. Fresh-start variants
(already published), tax-relief-company and tax-resolution-firm terms
(competitor intent, already covered), *irs lawyers* (tax-attorney posts exist),
misspellings (*tax right offs*), *car write off business* (published 21 Nov),
and near-duplicates kept to one per concept so the posts do not cannibalise
each other.

**To repeat this:** use Serpstat, not Apify, while Apify is dry.

```
provider: serpstat   capability: keywords/related
options: {keyword, se: "g_us", size: 40-50, withIntents: true,
          filters: {region_queries_count_from: 100, difficulty_to: 40},
          sort: {"region_queries_count": "desc"}}
```

~0.65 Firecrawl credits per row, 10-credit minimum. Clusters still unmined:
payroll (S), 1099s (U), sales tax (H/C), bookkeeping (B).

---

## Original blocker report — 2026-12-01

The blog stopped publishing after **23 Nov 2026**. Nothing is broken in the
routine: the pool fell to **9 unused keywords** and the stop rule halts
publishing below 10, exactly as designed.

## What is blocking it

Both providers in `keyword_orchestrator.py` failed on 2026-12-01:

1. **Apify (Google Keyword Planner) — out of credit.** The actor returned:

   > Your remaining usage of **$0.002951** this billing cycle isn't enough for
   > this run. Increase your limit by upgrading to a paid plan at
   > https://console.apify.com/billing/subscription

   This is the provider that gives exact monthly volume, CPC and competition
   index — the fields `pick_keyword.py` sorts on.

2. **Google Autocomplete + Trends fallback — rate limited.** Repeated
   `403 Forbidden` from `suggestqueries.google.com`, then
   `5 consecutive Autocomplete requests failed`. Retried later with
   `--delay 2.5 --trends-delay 4` and fewer seeds; still no output.

## Why we did not just use the existing research file

`Service and Phrase Keywords.csv` (241 rows) was mined as a no-cost
alternative. After dropping the 20 already used and 94 off-target, 127 rows
remain — but they are the wrong audience. The highest-volume survivors are
*layered process audit* (manufacturing QA), *do checking accounts earn
interest* (retail banking), *how to sign up for trump account*, *accounting
employment agency* and *director of accounting* (recruiting).

Publishing those would be precisely the barrel-scraping the stop rule exists
to prevent, so the file stays `--include-raw`, human-review-only.

**No keywords were invented to work around this.**

## The fix, then one command

1. Top up Apify: https://console.apify.com/billing/subscription
2. Run (from `00 Knowledge/Keyword Finder/`):

```bash
python keyword_orchestrator.py \
  --seeds-file "../../03 Clients nj accounting tax/Keywords for accountant/seeds-v4.txt" \
  --provider auto --lang en --country us \
  --min-volume 50 \
  --apify-max-ideas 300 --apify-max-cost 1.50 \
  --out-dir "../../03 Clients nj accounting tax/Keywords for accountant" \
  --prefix nj-kw-v4
```

`--apify-max-cost 1.50` is the default hard spend cap per run. The actor bills
per row, so `--apify-max-ideas` is the real cost lever.

3. Convert the output into `keyword-clusters-v4.csv`, matching the v3 schema:

```
cluster,keyword,intent,volume,kd,cpc_usd,recommended_action,page_target,
serp_features,updated,dfs_volume,dfs_kd,dfs_cpc,dfs_updated,
kp_volume,kp_competition,kp_cpc,kp_updated
```

`pick_keyword.py` globs `keyword-clusters*.csv` (excluding
`keyword-clusters-full.csv`), so a correctly-named v4 is picked up with no code
change. Verify with:

```bash
python .claude/skills/nj-seo/scripts/pick_keyword.py --top 10 --prefer-published
```

It should report well above 10 unused keywords, and the next 9:17am run will
publish on its own.

## The seeds

`seeds-v4.txt` in this folder — 22 seeds chosen to extend the clusters that
already have traction, since `--prefer-published` biases toward those:

| Cluster | Published | Seeds aimed at it |
|---|---|---|
| E. Behind on taxes | 9 | back taxes, unfiled tax returns, irs payment plan |
| H/C. Sales tax | 7 | sales tax small business, sales tax nexus |
| F. Solopreneur / 1099 | 5 | self employed taxes, independent contractor taxes |
| S. Payroll | 4 | small business payroll, payroll taxes |
| R. Deductions | 4 | small business tax deductions, business expenses write off, business mileage deduction, home office deduction |
| B. Bookkeeper vs Accountant | 4 | bookkeeping services small business, small business accountant, quickbooks bookkeeping |
| U. 1099s & year-end | 3 | 1099 contractor, year end tax checklist |
| D. Entity / pricing | 3 | llc taxes, s corp taxes |
| Y. Restaurants | 1 | restaurant bookkeeping |

## Do not "fix" this by lowering the stop rule

The threshold of 10 in the routine is the guard that kept 9 weak keywords from
becoming 9 weak posts. Lower it and the site publishes thin content on a domain
whose main problem is already authority, not volume.
