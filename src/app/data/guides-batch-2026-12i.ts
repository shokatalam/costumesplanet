// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 14 (Dec 2026)
// Cartoon characters (7). Item names mirror each page's original products so
// mergeExactLinks attaches the exact Amazon link to the right item.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-16";

const KIDS_TIPS = {
  heading: "Tips for kids' costumes",
  bullets: [
    "Choose soft, stretchy pieces they can run and sit in.",
    "Test face paint on a small patch of skin first.",
    "Wigs itch: try a wig cap, or use hair clips and colour spray instead.",
    "Comfortable shoes beat accurate ones on a long trick-or-treat route.",
  ],
};

export const guidesBatch14: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "diy-blossom-costume": {
    characterName: "Blossom",
    updated: U,
    seoTitle: "DIY Blossom Costume (Powerpuff Girls): Pink Dress, Red Bow & Long Orange Hair",
    metaDescription: "DIY Blossom costume from The Powerpuff Girls: a pink dress with a black belt, a big red bow, long orange hair, white socks and black shoes. Kids, adults and trio ideas with Bubbles and Buttercup.",
    h1Title: "DIY Blossom Costume Guide (The Powerpuff Girls)",
    excerpt: "Blossom is a pink dress with a black belt, a big red bow, long orange hair, white socks and black Mary Janes.",
    intro: [
      "Blossom, the Powerpuff Girls' leader, is easy to recognise: a pink dress with a black stripe belt, a big red bow on top of very long orange hair, white socks and black Mary Janes.",
      "It's simple to DIY for any age and perfect for a trio. This guide covers each piece and the bow.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$100" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Big red bow with long orange hair" },
    ],
    items: [
      { name: "Blossom pink dress", url: search("pink dress women"), note: "Simple pink." },
      { name: "Red bow headband", url: search("big red bow headband"), note: "The bigger the better." },
      { name: "Long orange wig", url: search("long orange wig"), note: "Long and straight." },
      { name: "Blossom high socks", url: search("white knee high socks"), note: "White." },
      { name: "Black waist belt", url: search("black waist belt"), note: "Across the middle." },
      { name: "Blossom shoes", url: search("black mary jane shoes"), note: "Black." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Dress, belt, socks, shoes, wig, bow on top."] }],
    about: ["Blossom is the self-appointed leader of The Powerpuff Girls (1998), created by Craig McCracken. Professor Utonium made the three from sugar, spice, everything nice and Chemical X."],
    faqs: [{ question: "Who are Blossom's sisters?", answer: "Bubbles (blue) and Buttercup (green)." }],
    sections: [KIDS_TIPS, { heading: "Powerpuff group", placement: "end", bullets: ["Bubbles and Buttercup.", "Professor Utonium, Mojo Jojo and Ms. Bellum (guides on the site)."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "dora-the-explorer-costume": {
    characterName: "Dora the Explorer",
    updated: U,
    seoTitle: "Dora the Explorer Costume: Pink Shirt, Orange Shorts, Backpack & Boots",
    metaDescription: "Dora the Explorer costume: a pink T-shirt, orange shorts, yellow socks, white sneakers, a short brown bob, her purple Backpack and Boots the monkey. Kids and adult versions.",
    h1Title: "Dora the Explorer Costume Guide",
    excerpt: "Dora is a pink T-shirt, orange shorts, yellow socks, white sneakers, a short brown bob, her purple Backpack and Boots the monkey.",
    intro: [
      "Dora the Explorer is instantly recognisable: a pink T-shirt, orange shorts, yellow socks, white sneakers, a short brown bob, her purple Backpack and, of course, Boots the monkey.",
      "It's one of the easiest kids' costumes, and adults love it too. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Very easy" },
      { label: "Rough budget", value: "$40–$90" },
      { label: "Time to put on", value: "10 minutes" },
      { label: "What people recognise first", value: "Purple backpack and Boots" },
    ],
    items: [
      { name: "Neon pink shirt", url: search("pink t shirt kids"), note: "Pink." },
      { name: "Dora official wig", url: search("dora wig"), note: "Short brown bob." },
      { name: "Orange shorts", url: search("orange shorts kids"), note: "Orange." },
      { name: "Backpack", url: search("dora backpack"), note: "Purple Backpack." },
      { name: "Dora sidekick monkey", url: search("boots monkey plush"), note: "Boots." },
      { name: "Yellow socks", url: search("yellow socks"), note: "Yellow." },
      { name: "Dora sneaker", url: search("white sneakers kids"), note: "White." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Shirt, shorts, socks, sneakers, wig, backpack, Boots."] }],
    about: ["Dora the Explorer aired on Nickelodeon from 2000 and helped kids learn Spanish words on adventures with Boots, Map and Backpack while dodging Swiper the fox."],
    faqs: [{ question: "What's Dora's monkey called?", answer: "Boots, named for his red boots." }],
    sections: [KIDS_TIPS, { heading: "Dora group", placement: "end", bullets: ["Boots the monkey, Swiper the fox, and Map."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "ferb-costume-for-cosplay": {
    characterName: "Ferb",
    updated: U,
    seoTitle: "Ferb Costume (Phineas and Ferb): Green Hair, Collared Shirt & Purple Trousers",
    metaDescription: "Ferb Fletcher costume from Phineas and Ferb: tall green hair, a yellow shirt with a white collar, purple trousers, a belt and sneakers. Group ideas with Phineas and Perry.",
    h1Title: "Ferb Costume Guide (Phineas and Ferb)",
    excerpt: "Ferb is tall green hair, a yellow shirt with a white collar, purple trousers, a belt and sneakers.",
    intro: [
      "Ferb Fletcher, Phineas's quiet half-brother, is all about the tall green hair, a yellow shirt with a white collar, purple trousers and sneakers. He says very little, so a raised eyebrow does the acting.",
      "It's an easy costume and great with a Phineas and Perry. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$100" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Tall green hair" },
    ],
    items: [
      { name: "Yellow polo T-shirt", url: search("yellow polo shirt"), note: "Yellow." },
      { name: "Green wig", url: search("green wig tall"), note: "Tall green hair." },
      { name: "Purple cargo pants", url: search("purple pants"), note: "Purple." },
      { name: "Detachable collar", url: search("white detachable collar"), note: "White collar." },
      { name: "Purple belt", url: search("purple belt"), note: "At the waist." },
      { name: "Sneakers", url: search("sneakers"), note: "Casual." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Shirt, collar, trousers, belt, sneakers, wig."] }],
    about: ["Ferb Fletcher is Phineas's British stepbrother in Disney's Phineas and Ferb (2007), voiced by Thomas Brodie-Sangster."],
    faqs: [{ question: "Who voices Ferb?", answer: "Thomas Brodie-Sangster." }],
    sections: [KIDS_TIPS, { heading: "Phineas and Ferb group", placement: "end", bullets: ["Phineas, Candace, and Perry the Platypus (guide on the site).", "Dr. Doofenshmirtz."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "jorgen-von-strangle-costume": {
    characterName: "Jorgen Von Strangle",
    updated: U,
    seoTitle: "Jorgen Von Strangle Costume: Green Tank, Camo Pants & Tiny Crown",
    metaDescription: "Jorgen Von Strangle costume from The Fairly OddParents: a green tank top, camo cargo pants, cross suspenders, a tiny gold crown, white flat-top hair, wristbands and combat boots.",
    h1Title: "Jorgen Von Strangle Costume Guide (The Fairly OddParents)",
    excerpt: "Jorgen is a green tank top, camo cargo pants, cross suspenders, a tiny gold crown, white flat-top hair, a black belt, wristbands and combat boots.",
    intro: [
      "Jorgen Von Strangle is the toughest fairy in the universe: a green tank top, camo cargo pants, cross suspenders, a tiny gold crown, a white flat-top, a black belt, spiked wristbands and combat boots. His oversized wand completes the joke.",
      "It's a funny costume for anyone who can flex. This guide lists every piece.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$60–$120" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Tiny crown on a muscle man" },
    ],
    items: [
      { name: "Jorgen green tank", url: search("green tank top men"), note: "Green." },
      { name: "Jorgen mini gold crown", url: search("mini gold crown"), note: "Tiny." },
      { name: "Jorgen cargo pants", url: search("camo cargo pants men"), note: "Camo." },
      { name: "Jorgen black bracelet", url: search("black spike bracelet"), note: "Wristbands." },
      { name: "Jorgen white hair dye", url: search("white hair spray temporary"), note: "Flat-top." },
      { name: "Jorgen black belt", url: search("black belt men"), note: "Black." },
      { name: "Jorgen combat boots", url: search("combat boots men"), note: "Black." },
      { name: "Jorgen cross suspenders", url: search("x back suspenders"), note: "Crossed." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Tank, pants, suspenders, belt, bracelets, boots, hair, crown."] }],
    about: ["Jorgen Von Strangle is the fairy enforcer of The Fairly OddParents (2001), voiced by Daran Norris."],
    faqs: [{ question: "Who voices Jorgen?", answer: "Daran Norris." }],
    sections: [{ heading: "Fairly OddParents group", placement: "end", bullets: ["Timmy Turner (guide on the site), Cosmo and Wanda.", "Trixie Tang."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "ember-mclain-cosplay": {
    characterName: "Ember McLain",
    updated: U,
    seoTitle: "Ember McLain Cosplay (Danny Phantom): Teal Flame Hair, Crop Top & Guitar",
    metaDescription: "Ember McLain cosplay from Danny Phantom: a teal-green flaming ponytail, black crop top, leather leggings, elbow gloves, boots, purple lipstick, eyeliner and her guitar.",
    h1Title: "Ember McLain Cosplay Guide (Danny Phantom)",
    excerpt: "Ember is a teal flaming ponytail, a black crop top, leather leggings, elbow gloves, ankle boots, purple lipstick, dark eyeliner and a guitar.",
    intro: [
      "Ember McLain is Danny Phantom's rock-star ghost: a teal-green flaming ponytail, a black crop top, faux leather leggings, elbow gloves, ankle boots, purple lipstick, heavy eyeliner, gothic chokers and her guitar.",
      "It's an edgy, fun cosplay. This guide covers every piece and the hair.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$70–$150" },
      { label: "Time to put on", value: "40 minutes" },
      { label: "What people recognise first", value: "Teal flaming ponytail with a guitar" },
    ],
    items: [
      { name: "Cropped black tank top", url: search("black crop tank top"), note: "Black." },
      { name: "Teal green wig", url: search("teal green ponytail wig"), note: "High ponytail." },
      { name: "Elbow leather gloves", url: search("black elbow gloves"), note: "Black." },
      { name: "Faux leather leggings", url: search("faux leather leggings"), note: "Black." },
      { name: "Black bow hair tie", url: search("black bow hair tie"), note: "Ponytail." },
      { name: "Purple matte lipstick", url: search("purple matte lipstick"), note: "Purple." },
      { name: "Purple inflatable guitar", url: search("inflatable guitar"), note: "Her guitar." },
      { name: "Burgundy eyeliner", url: search("liquid eyeliner"), note: "Dramatic." },
      { name: "Ankle boots", url: search("black ankle boots women"), note: "Black." },
      { name: "Gothic necklaces", url: search("gothic choker necklace"), note: "Chokers." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Makeup first, then top, leggings, gloves, boots, chokers, wig, guitar."] }],
    about: ["Ember McLain is a pop-rock ghost villain in Nickelodeon's Danny Phantom (2004)."],
    faqs: [{ question: "What show is Ember from?", answer: "Danny Phantom." }],
    sections: [{ heading: "Making the flame ponytail", placement: "top", bullets: ["Pull the wig into a high ponytail.", "Tease and spray it upward.", "Add teal colour spray at the tips."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "trolls-dj-suki-costume-for-toddlers": {
    characterName: "DJ Suki",
    updated: U,
    seoTitle: "DJ Suki Costume for Toddlers (Trolls): Headphones, Troll Hair & Sparkle",
    metaDescription: "DJ Suki costume for toddlers from DreamWorks' Trolls: big headphones, a bright troll wig, shorts, bangles, face paint and crystal sparkles. Easy, comfy kids' costume plus a Trolls family group.",
    h1Title: "DJ Suki Costume Guide for Toddlers (Trolls)",
    excerpt: "DJ Suki is big headphones, bright troll hair, shorts, bangles, face paint and a sprinkle of sparkle.",
    intro: [
      "DJ Suki is the Trolls' party DJ, and her headphones are her signature. For toddlers: big headphones, a bright troll wig, comfy shorts, bangles, a little face paint and some sparkle.",
      "It's colourful, comfortable and pairs perfectly with Poppy and Branch. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$90" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Headphones and bright troll hair" },
    ],
    items: [
      { name: "Pink body paint", url: search("pink face paint kids"), note: "Small touches." },
      { name: "DJ shorts", url: search("toddler shorts"), note: "Comfy." },
      { name: "Blue makeup", url: search("blue face paint kids"), note: "Accents." },
      { name: "Headphones", url: search("kids headphones"), note: "The signature." },
      { name: "Orange wig", url: search("troll wig kids"), note: "Bright troll hair." },
      { name: "Bangles", url: search("kids bangles"), note: "Colourful." },
      { name: "Purple crystals", url: search("face gems kids"), note: "Sparkle." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Shorts and top, bangles, wig, headphones, a little paint."] }],
    about: ["DJ Suki is one of Poppy's friends in DreamWorks' Trolls (2016), who keeps the party going with her beats."],
    faqs: [{ question: "Which movie is DJ Suki from?", answer: "DreamWorks' Trolls (2016) and its sequels." }],
    sections: [KIDS_TIPS, { heading: "Trolls group", placement: "end", bullets: ["Poppy, Branch, Biggie and Guy Diamond."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "blippi-mascot-costume": {
    characterName: "Blippi",
    updated: U,
    seoTitle: "Blippi Costume: Blue & Orange Hat, Suspenders, Bow Tie & Glasses",
    metaDescription: "Blippi costume for kids and adults: the blue-and-orange hat, a light blue shirt, orange suspenders and bow tie, blue trousers, round glasses and sneakers. Easy parts list.",
    h1Title: "Blippi Costume Guide",
    excerpt: "Blippi is a blue-and-orange hat, a light blue shirt, orange suspenders and bow tie, blue trousers, round glasses and sneakers.",
    intro: [
      "Blippi is every toddler's favourite explorer: a blue-and-orange hat, a light blue shirt, orange suspenders and bow tie, blue trousers, round glasses and sneakers.",
      "It's an easy, cheerful costume for kids and parents. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Very easy" },
      { label: "Rough budget", value: "$40–$90" },
      { label: "Time to put on", value: "10 minutes" },
      { label: "What people recognise first", value: "Blue and orange hat with suspenders" },
    ],
    items: [
      { name: "Light blue shirt", url: search("light blue shirt kids"), note: "Light blue." },
      { name: "Blippi pants", url: search("blue pants kids"), note: "Blue." },
      { name: "Blippi sneaker", url: search("orange sneakers kids"), note: "Casual." },
      { name: "Blue and orange beret", url: search("blippi hat"), note: "His hat." },
      { name: "Burnt orange suspenders", url: search("orange suspenders"), note: "Orange." },
      { name: "Burnt orange bow tie", url: search("orange bow tie"), note: "Orange." },
      { name: "Blippi glasses", url: search("round glasses kids"), note: "Round." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Shirt, trousers, suspenders, bow tie, sneakers, hat, glasses."] }],
    about: ["Blippi is the children's educational YouTube character created by Stevin John in 2014."],
    faqs: [{ question: "Who created Blippi?", answer: "Stevin John, in 2014." }],
    sections: [KIDS_TIPS],
  },
};
