# CostumesPlanet.com — project brief

Costume/cosplay guide site with Amazon affiliate links (tag `cplanet0c-20`). Vite + React SPA, prerendered to static HTML, deployed on Vercel from `main`. Owner: Shokat. Goal: rank in Google and AI answers. Push finished work live without waiting for approval.

## Content model
- `src/app/data/costumes.ts` — all 241 costume slugs/categories (template data).
- Hand-written guides live in `src/app/data/guides-batch-*.ts` (`GuideContent`), merged in `guides.ts` (`const base = {...guidesBatch1..N}`). Newest: `guides-batch-2026-12e.ts` = `guidesBatch10`.
- Deep rewrites: `guides-deep*.ts` (`deepSources`). SERP title/meta overrides: `serp.ts`. Hubs, `isIndexable`, `relatedGuides`: `site.ts`.
- Only hand-written guides are indexable; template pages are `noindex,follow` and stay out of the sitemap.
- Guide shape: `characterName, updated, seoTitle, metaDescription, h1Title, excerpt, intro[], quickFacts[4], items[], dressingGuide[], about[], faqs[], sections[]` (`placement: "top" | "middle" | "end"`, `paragraphs | bullets | table`).

## Exact Amazon links (important)
- Each page's original exact products live in Supabase `item-map` (cached in the live site's localStorage `cp_item_map_v2`). URLs are `https://www.amazon.com/dp/<ASIN>?tag=cplanet0c-20`.
- `mergeExactLinks` (`itemUtils.ts`) swaps a curated item's search URL for the exact one when the nouns match (character-name words, colours and modifiers are ignored; colour/type conflicts reject). Unmatched originals are appended.
- So: name curated items to mirror the original product names (e.g. original "Grillmaster Socks" → "White crew socks"; "Wild Wildcard Mask" → "White card mask").
- The container can't reach Supabase. Read originals from the built-in browser on costumesplanet.com (`localStorage.cp_item_map_v2`), save as `.tmp/itemmap.json` (`{slug:{items:[{name,url}]}}`), then run
  `node --experimental-strip-types --no-warnings scripts/check-exact-links.mjs guides-batch-XXXX.ts` — ✓ = exact link attached, `+` = appended original.

## Workflow for a new batch
1. `npm install` (fresh container), then `node scripts/guide-stats.mjs` to list remaining template slugs (`TPL`).
2. Fetch original products for the chosen slugs (see above). Verify any current/game facts with web search.
3. Write `src/app/data/guides-batch-<date><letter>.ts` exporting `guidesBatchN`; register it in `guides.ts`.
4. Run the exact-link check, fix item names until every original attaches.
5. `node scripts/generate-hero-images.mjs <slugs…>` (writes `public/images/costumes/<slug>.jpg` + `heroImages.ts`).
6. `npm run build` (vite build + `scripts/prerender.mjs`; "item-map unavailable" locally is expected).
7. Commit as `Claude <noreply@anthropic.com>`, `git -c push.negotiate=true push origin main`, then wait for Vercel:
   `until [ "$(gh api repos/shokatalam/costumesplanet/commits/$(git rev-parse HEAD)/status --jq '.state')" != "pending" ]; do sleep 10; done`
8. Search Console (built-in browser, property `sc-domain:costumesplanet.com`): resubmit `https://costumesplanet.com/sitemap.xml`; request indexing via the URL inspection bar (~10/day quota).

## Writing standard
- Lead with what people recognise first; quick facts (difficulty, budget, time, recognition cue); comparison table of versions; practical how-tos (wig, makeup, props, convention rules); FAQ answering real searches; group ideas linking sibling guides ("guide on the site").
- Facts only when sure; check release dates/skins online. No filler.
- `.tmp/` and `package-lock.json` are gitignored.
