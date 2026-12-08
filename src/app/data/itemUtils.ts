// Pure helpers for product lists scraped from the original WordPress posts.
// Shared by the app (BlogPost) and the build-time prerender script.

export interface ProductLink {
  name: string;
  url: string;
  note?: string;
  /** true when the link goes to a specific Amazon product (/dp/ASIN), not a search */
  exact?: boolean;
}

export function cleanItemName(name: string): string {
  return name
    .replace(/\s*(See|Buy|View|Check|Shop|Get) on\s*(Amazon)?\.?\s*$/i, "")
    .replace(/\s*on Amazon\s*$/i, "")
    .replace(/\s*- Amazon\.com.*$/i, "")
    .replace(/\s*\| Amazon\.com.*$/i, "")
    .replace(/\s*:.*Amazon.*$/i, "")
    .replace(/\s*:\s*$/, "")
    .trim();
}

// Scraped lists repeat products (a summary list and a detailed list in the
// same post) and include post headings captured as "items". Clean both.
// Section headings that the scraper captured as items. They usually share a
// link with the first real product, so they must not win the de-duplication.
const HEADING =
  /^(how to|the .* costume idea)|\b(dressing|guide|ideas?|essentials?|anatomy|assembling|crafting|comprehensive|step-by-step|ultimate|recreate|transform\w*|tips|components|elements)\b|\b(must-have|key|main) (items?|pieces)\b|\bitems? (for|you need|you needed|of)\b|\bwith (these|this|the) (steps|items|essentials?)\b|^(create|complete|build|make) (an?|your|the|own)\b|\bhalloween costume$|\?$/i;

export function tidyProductList(items: { name: string; url: string }[]): ProductLink[] {
  const byUrl = new Map<string, ProductLink>();
  const headingOnly = new Map<string, ProductLink>();
  for (const raw of items) {
    if (!raw?.url?.startsWith("http") || !raw.name) continue;
    const name = cleanItemName(raw.name);
    if (!name) continue;
    const key = raw.url.split("?")[0];
    if (HEADING.test(name)) {
      // Keep it aside: a real product can have a heading-like name
      // ("Christine White Dressing"); it only goes if another entry covers the link.
      const h = headingOnly.get(key);
      if (!h || name.length < h.name.length) headingOnly.set(key, { name, url: raw.url });
      continue;
    }
    const prev = byUrl.get(key);
    // Same product listed twice (summary list + detailed list): keep the
    // shorter, more product-like name.
    if (!prev || name.length < prev.name.length) byUrl.set(key, { name, url: raw.url });
  }
  for (const [key, h] of headingOnly) if (!byUrl.has(key)) byUrl.set(key, h);
  return [...byUrl.values()];
}

// ── Restoring exact product links on hand-written guides ──
// Hand-written guides list pieces with notes but link to Amazon searches. The
// original posts linked each piece to a specific product. Match the two by
// name so each curated piece points at the exact product again, then append
// any original products that didn't match so none are lost.

const COLORS = new Set("black white red blue green yellow orange pink purple grey gray brown tan beige gold golden silver navy teal cream ivory maroon burgundy crimson scarlet dark light pale bright platinum blonde blond auburn copper".split(" "));
// Words that describe an item but don't say what it is: never enough for a match.
const MODIFIERS = new Set("leather faux fur wool cotton satin velvet plastic latex foam knit knitted rubber metal metallic sequin sequinned long short straight curly wavy slim tight loose oversized baggy round plain large small big tall high low mini thin thick toy fake real heavy lightweight soft classic vintage retro medieval pirate men women womens mens kid child unisex".split(" "));
const STOP = new Set("a an the or and with for of to in on at by set costume cosplay adult adults kids prop props optional if needed diy upgrade alternative style look piece pieces your you fastest complete option full ready made pack".split(" "));

// Item types: if both names say what kind of thing they are, the kinds must agree.
const TYPES = new Set("wig mask plush necklace earring ring bracelet shirt hoodie sweater jacket coat dress skirt trouser pant jean legging tight sock boot shoe sneaker sandal slipper hat cap beanie beret glove belt glasse sunglasse sword dagger cape cloak robe vest tie wand bat prop gun pistol shield bag".split(" "));

function words(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .split(/[^a-z]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

function tokens(name: string, ignore: Set<string>): { nouns: Set<string>; colors: Set<string>; types: Set<string> } {
  const nouns = new Set<string>();
  const colors = new Set<string>();
  const types = new Set<string>();
  const raw = name.toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^a-z]+/).map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
  for (const w of raw) if (TYPES.has(w)) types.add(w);
  for (const w of words(name)) {
    if (ignore.has(w) || MODIFIERS.has(w)) continue;
    (COLORS.has(w) ? colors : nouns).add(w);
  }
  return { nouns, colors, types };
}

const isExact = (url: string) => /amazon\.[a-z.]+\/(?:[^/]+\/)?(?:dp|gp\/product)\//i.test(url);

/**
 * @param character words naming the character (from the slug or title). They're
 *   ignored when matching, so "Thanos costume set" can't grab "Thanos Mask".
 */
export function mergeExactLinks(curated: ProductLink[], scraped: ProductLink[], character = ""): ProductLink[] {
  const ignore = new Set(words(character.replace(/-/g, " ")));
  const pool = scraped.filter((s) => isExact(s.url)).map((s) => ({ ...s, t: tokens(s.name, ignore), used: false }));
  if (!pool.length) return curated;

  const out: ProductLink[] = curated.map((c) => ({ ...c }));
  const ct = curated.map((c) => tokens(c.name, ignore));

  // Score every pair, then assign greedily from the best match down.
  const pairs: { i: number; j: number; score: number }[] = [];
  ct.forEach((a, i) =>
    pool.forEach((b, j) => {
      let shared = 0;
      a.nouns.forEach((w) => b.t.nouns.has(w) && shared++);
      // "Starlight costume" vs "Starlight Costume": both are just the character's
      // complete outfit once the character name is set aside.
      if (!a.nouns.size && !b.t.nouns.size) {
        pairs.push({ i, j, score: 0.6 });
        return;
      }
      if (!shared) return;
      let colors = 0;
      a.colors.forEach((w) => b.t.colors.has(w) && colors++);
      // A red wig is not a brown wig: both name a colour and none agree.
      if (a.colors.size && b.t.colors.size && !colors) return;
      const ta = [...a.types], tb = [...b.t.types];
      if (ta.length && tb.length && !ta.some((x) => tb.includes(x))) return;
      const score = shared / Math.min(a.nouns.size || 1, b.t.nouns.size || 1) + colors * 0.1;
      if (score >= 0.5) pairs.push({ i, j, score });
    })
  );
  pairs.sort((x, y) => y.score - x.score);
  const done = new Set<number>();
  for (const { i, j } of pairs) {
    if (done.has(i) || pool[j].used) continue;
    out[i].url = pool[j].url;
    out[i].exact = true;
    pool[j].used = true;
    done.add(i);
  }

  for (const p of pool) if (!p.used) out.push({ name: p.name, url: p.url, exact: true });
  // Exact products always lead the list (and the "Shop the look" picks);
  // items that only have a search link follow as extras.
  return [...out.filter((o) => o.exact), ...out.filter((o) => !o.exact)];
}
