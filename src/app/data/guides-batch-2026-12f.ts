// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 11 (Dec 2026)
// Steven Universe: all ten characters. Item names mirror each page's original
// products so mergeExactLinks can attach the exact Amazon links.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-16";

const SU_GROUP = {
  heading: "Steven Universe group ideas",
  placement: "end" as const,
  bullets: [
    "The Crystal Gems: Garnet, Amethyst and Pearl with Steven in his pink star shirt.",
    "Fusions with their components: Opal next to Amethyst and Pearl, Sardonyx next to Garnet and Pearl, Stevonnie next to Steven and Connie.",
    "The Diamonds: Blue Diamond, Yellow Diamond and Pink Diamond, with Yellow Pearl in attendance.",
    "Beach City: Buck Dewey with Sour Cream and Jenny as the Cool Kids.",
    "Guides for Rose Quartz, Pink Diamond, Amethyst, Opal, Sardonyx, Stevonnie, Lapis Lazuli, Blue Diamond, Yellow Pearl and Buck Dewey are all on the site.",
  ],
};

const GEM_TIPS = {
  heading: "Making gems that stay on",
  bullets: [
    "Use a flat-backed cabochon or resin gem; it sits flush against skin or fabric.",
    "On skin, use spirit gum or eyelash glue and remove with the matching remover.",
    "On fabric, a dab of E6000 or a hot-glue pad holds all day.",
    "Put the gem where the character's gem is. Fans notice when it's in the wrong place.",
  ],
};

export const guidesBatch11: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "rose-quartz-cosplay": {
    characterName: "Rose Quartz",
    updated: U,
    seoTitle: "Rose Quartz Cosplay: Pink Curls, White Gown, Star Cut-Out & Shield",
    metaDescription: "Rose Quartz cosplay from Steven Universe: huge pink curls, the flowing white dress with the star-shaped cut-out over her navel gem, and her sword and shield. Parts list, wig tips and group ideas.",
    h1Title: "Rose Quartz Cosplay Guide (Steven Universe)",
    excerpt: "Rose Quartz is a floor-length white gown with a star-shaped cut-out over the pink gem at her navel, enormous pink curls, and her rose-patterned shield and sword.",
    intro: [
      "Rose Quartz, Steven's mother and the founder of the Crystal Gems, is one of the most graceful cosplays in animation: an enormous cloud of curly pink hair, a floor-length white gown with a five-pointed star cut out over her navel, and the pink gem that sits right in the centre of that star. Her shield, with a rose on the front, and her sword complete the battle version.",
      "The look is simple in pieces and big in silhouette. Volume is everything: the hair and the skirt both need to be larger than feels reasonable. This guide lists every piece, shows how to get the curls and the star right, and builds a Crystal Gems group around you.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$80–$170" },
      { label: "Time to put on", value: "40 minutes" },
      { label: "What people recognise first", value: "Huge pink curls with the star on the dress" },
    ],
    items: [
      { name: "Pink star Rose Quartz gem", url: search("rose quartz gem cosplay pink star"), note: "The pink gem and star detail that sits at her navel." },
      { name: "Rose white skirts", url: search("white maxi tiered skirt"), note: "Long, layered and floaty: the more volume, the better." },
      { name: "Rhinestones", url: search("pink flatback rhinestones"), note: "For outlining the star or adding sparkle to the gem." },
      { name: "Rose Quartz wig", url: search("rose quartz wig pink curly long"), note: "Big pink curls past the waist. Buy the biggest you can." },
      { name: "Rose corset", url: search("white corset top"), note: "Gives the gown a defined waist; cut or mark the star on the front." },
      { name: "Quartz sword and shield", url: search("rose quartz sword shield prop"), note: "The battle version. Foam is light and convention-safe." },
      { name: "White ballet flats", url: search("white ballet flats women"), note: "Hidden under the skirt; comfort wins." },
    ],
    dressingGuide: [
      { itemName: "Gown", steps: ["Corset on, skirt layered underneath.", "Mark the star over the navel: a cut-out, or a pink star shape if you'd rather stay covered."] },
      { itemName: "Gem", steps: ["Fix the pink gem at the centre of the star."] },
      { itemName: "Hair", steps: ["Wig on and fluffed out with fingers, never a brush.", "Let it fall over the shoulders and back."] },
      { itemName: "Finish", steps: ["Shield on one arm, sword in the other hand."] },
    ],
    about: [
      "Rose Quartz is the leader of the Crystal Gems who rebelled against Homeworld to protect Earth, and the mother of Steven, who inherited her gem. She's remembered through flashbacks and is voiced by Susan Egan.",
      "Season 5's \"A Single Pale Rose\" (2018) revealed that Rose Quartz was the persona of Pink Diamond. Many cosplayers now pair the two looks.",
    ],
    faqs: [
      { question: "Where is Rose Quartz's gem?", answer: "At her navel, which is why her dress has a star-shaped cut-out there." },
      { question: "Is Rose Quartz Pink Diamond?", answer: "Yes. The show revealed in 2018 that Rose Quartz was the identity Pink Diamond took on Earth." },
      { question: "Who voices Rose Quartz?", answer: "Susan Egan." },
      { question: "How do I make the hair big enough?", answer: "Start with a long curly wig, then pin in a second curly ponytail or clip-ins underneath for volume." },
    ],
    sections: [
      {
        heading: "Rose Quartz vs Pink Diamond",
        placement: "top",
        table: {
          head: ["Detail", "Rose Quartz", "Pink Diamond"],
          rows: [
            ["Hair", "Huge, long pink curls", "Short pink curls"],
            ["Outfit", "White floor-length gown", "Pink puff-sleeve top, ballet skirt and pantaloons"],
            ["Gem", "Navel, inside a star cut-out", "Navel"],
            ["Props", "Rose shield and sword", "None"],
          ],
        },
      },
      GEM_TIPS,
      SU_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "pink-diamond-dress": {
    characterName: "Pink Diamond",
    updated: U,
    seoTitle: "Pink Diamond Dress Cosplay: Puff Sleeves, Ballet Skirt & Pom-Pom Shoes",
    metaDescription: "Pink Diamond cosplay from Steven Universe: the pink puff-sleeve top, wrap skirt over pantaloons, white tights, pom-pom ballet shoes, short pink curls and opera gloves. Full parts list and styling tips.",
    h1Title: "Pink Diamond Dress Cosplay Guide (Steven Universe)",
    excerpt: "Pink Diamond is a pink puff-sleeved top, a pink ballet wrap skirt over pantaloons, white tights, pink ballet shoes with pom-poms, short pink curls and long pink gloves.",
    intro: [
      "Pink Diamond is the youngest of the Diamonds and dresses like a ballerina-princess: a pink top with big puffed sleeves, a short pink wrap skirt over loose pantaloons, white tights, pink ballet shoes topped with pom-poms, and short, springy pink curls. Her gem sits at her navel.",
      "It's light, comfortable and very photogenic, and it pairs perfectly with a Rose Quartz. This guide covers each piece, the pink makeup and how to make the pom-pom shoes.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$70–$150" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Puff sleeves with pom-pom ballet shoes" },
    ],
    items: [
      { name: "Hot pink sleeve shirt", url: search("pink puff sleeve top"), note: "The puffed sleeves are the signature." },
      { name: "Pink ballet wrap skirt", url: search("pink ballet wrap skirt"), note: "Short and wrapped." },
      { name: "Pink harem pants", url: search("pink harem pants"), note: "Loose pantaloons under the skirt." },
      { name: "Shoe pom poms", url: search("shoe pom poms pink"), note: "Clip onto the ballet shoes." },
      { name: "White opaque tights", url: search("white opaque tights"), note: "Under the pantaloons." },
      { name: "Pink ballet shoe", url: search("pink ballet shoes adult"), note: "Soft and flat." },
      { name: "Light pink wig", url: search("light pink short curly wig"), note: "Short, springy curls." },
      { name: "Pink stage makeup", url: search("pink face paint stage makeup"), note: "Pink Diamond's skin is pink; full or partial coverage." },
      { name: "Pink opera gloves", url: search("pink opera gloves"), note: "Long and smooth." },
    ],
    dressingGuide: [
      { itemName: "Makeup", steps: ["Apply the pink makeup before dressing; set with powder."] },
      { itemName: "Outfit", steps: ["Tights, pantaloons, then the wrap skirt.", "Puff-sleeve top, sleeves fluffed up."] },
      { itemName: "Finish", steps: ["Ballet shoes with pom-poms, gloves, then the wig.", "Gem at the navel."] },
    ],
    about: [
      "Pink Diamond is one of the four Diamonds who rule Homeworld. Season 5 revealed that she became Rose Quartz on Earth, which makes her Steven's mother. She's voiced by Susan Egan.",
    ],
    faqs: [
      { question: "Is Pink Diamond the same person as Rose Quartz?", answer: "Yes, Rose Quartz was the identity Pink Diamond took on Earth." },
      { question: "Where is Pink Diamond's gem?", answer: "At her navel." },
      { question: "Do I need full pink body paint?", answer: "No. Pink makeup on the face and neck plus gloves and tights reads clearly." },
    ],
    sections: [
      {
        heading: "Pink makeup without the mess",
        placement: "top",
        bullets: [
          "Water-activated paint is easier to remove than cream.",
          "Apply in thin layers with a damp sponge, then set with translucent powder.",
          "The opera gloves and tights cover arms and legs, so you only paint what shows.",
        ],
      },
      GEM_TIPS,
      SU_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "amethyst-costume": {
    characterName: "Amethyst",
    updated: U,
    seoTitle: "Amethyst Costume (Steven Universe): Long Lilac Hair, Star Top & White Boots",
    metaDescription: "Amethyst costume from Steven Universe: very long lilac-white hair over one eye, a black top with a star, black leggings, white boots and her chest gem. Purple makeup tips and Crystal Gems group ideas.",
    h1Title: "Amethyst Costume Guide (Steven Universe)",
    excerpt: "Amethyst is very long, pale lilac hair falling over one eye, a black tank top with a star, black leggings, white boots, purple skin and the gem on her chest.",
    intro: [
      "Amethyst is the Crystal Gems' wild child: very long, pale lilac hair that covers one eye, a black tank top with a star on it, black leggings, white boots, purple skin and her gem on her chest. Her whip is the battle prop.",
      "She's short in the show, but the costume works for anyone. This guide covers each piece, how to style that hair and how to do purple skin without ruining your clothes.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$60–$130" },
      { label: "Time to put on", value: "30 minutes (more with face paint)" },
      { label: "What people recognise first", value: "Long lilac hair over one eye" },
    ],
    items: [
      { name: "Diamond jewel", url: search("purple gem cosplay cabochon"), note: "Her gem; Amethyst wears it on her chest." },
      { name: "Amethyst star patch", url: search("star patch iron on"), note: "For the star on her top." },
      { name: "Amethyst long wig", url: search("amethyst cosplay wig lilac long"), note: "Very long, pale lilac, with a heavy side fringe." },
      { name: "Crop top black", url: search("black crop top women"), note: "Her newer look." },
      { name: "Long tank tops", url: search("black long tank top women"), note: "Her classic look: a long black top." },
      { name: "Wearing black leggings", url: search("black leggings women"), note: "Opaque." },
      { name: "White knee boots", url: search("white knee high boots women"), note: "Flat or low heel." },
      { name: "Purple face paint", url: search("purple face paint water activated"), note: "Optional: Amethyst's skin is purple." },
    ],
    dressingGuide: [
      { itemName: "Top", steps: ["Iron the star patch onto the black top before the event.", "Gem on the chest."] },
      { itemName: "Bottom", steps: ["Leggings and white boots."] },
      { itemName: "Hair", steps: ["Wig on, fringe swept across one eye."] },
    ],
    about: [
      "Amethyst is a Quartz soldier and one of the main Crystal Gems, playful, rough and fiercely loyal to Steven. She's voiced by Michaela Dietz and fights with a whip. She fuses with Pearl to form Opal and with Garnet to form Sugilite.",
    ],
    faqs: [
      { question: "Where is Amethyst's gem?", answer: "On her chest." },
      { question: "Who voices Amethyst?", answer: "Michaela Dietz." },
      { question: "What is Amethyst's weapon?", answer: "A whip." },
    ],
    sections: [
      {
        heading: "Amethyst's two looks",
        placement: "top",
        table: {
          head: ["Look", "Top", "Best for"],
          rows: [
            ["Classic", "Long black tank top with a star", "Recognisability"],
            ["Later seasons", "Black crop top with a star", "Warm weather"],
          ],
        },
      },
      GEM_TIPS,
      SU_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "opal-costume": {
    characterName: "Opal",
    updated: U,
    seoTitle: "Opal Costume (Steven Universe): Four Arms, White Hair, Yellow Sash & Bow",
    metaDescription: "Opal costume from Steven Universe, the fusion of Amethyst and Pearl: long white hair, lavender skin, a yellow sash, a slit dress over capris, yellow boots, two gems and her bow. Includes how to fake four arms.",
    h1Title: "Opal Costume Guide (Steven Universe)",
    excerpt: "Opal is long white hair, lavender skin, a dress with a double slit over purple capris, a long yellow sash, yellow boots, two gems (forehead and chest) and a bow.",
    intro: [
      "Opal is the graceful fusion of Amethyst and Pearl: very long white hair, lavender skin, a flowing dress slit at the sides over purple capris, a long yellow sash, yellow boots, and both of her component gems: Pearl's on the forehead and Amethyst's on the chest. She has four arms and fights with a giant bow.",
      "Most cosplayers skip the extra arms or use a simple pair of stuffed sleeves; both work. This guide covers the pieces, the two gems and the arms.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate (hard with four arms)" },
      { label: "Rough budget", value: "$90–$200" },
      { label: "Time to put on", value: "45 minutes" },
      { label: "What people recognise first", value: "Long white hair with a yellow sash and bow" },
    ],
    items: [
      { name: "Long white wig", url: search("long white wig straight"), note: "Waist-length or longer." },
      { name: "Long yellow scarf", url: search("long yellow scarf chiffon"), note: "Her sash." },
      { name: "Double slit dress", url: search("double slit maxi dress"), note: "Slits at both sides over the capris." },
      { name: "Purple yoga capris", url: search("purple yoga capris"), note: "Under the dress." },
      { name: "Purple body paint", url: search("purple body paint"), note: "Use a light coat for her lavender skin." },
      { name: "Secret agent bow", url: search("toy bow and arrow set"), note: "Her weapon is a huge bow." },
      { name: "Funtasma yellow boot", url: search("yellow boots women costume"), note: "Bright yellow." },
      { name: "Opal gem stone", url: search("cosplay gem stones flatback"), note: "You need two: forehead and chest." },
    ],
    dressingGuide: [
      { itemName: "Body", steps: ["Paint face, neck and arms lavender; set with powder."] },
      { itemName: "Outfit", steps: ["Capris, dress, sash tied at the waist with long tails.", "Boots."] },
      { itemName: "Finish", steps: ["Wig, then a gem on the forehead and one on the chest.", "Bow in hand."] },
    ],
    about: [
      "Opal is the fusion of Amethyst and Pearl, first seen in \"Giant Woman\" (2014). She's calm and focused, voiced by Aimee Mann, and fires arrows from a huge bow.",
    ],
    faqs: [
      { question: "Who fuses to make Opal?", answer: "Amethyst and Pearl." },
      { question: "Who voices Opal?", answer: "Aimee Mann." },
      { question: "How do I do four arms?", answer: "Stuff a second pair of sleeves or gloves and attach them under your real arms, or just carry the bow; most fans skip the extra arms." },
    ],
    sections: [GEM_TIPS, SU_GROUP],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "sardonyx-costume": {
    characterName: "Sardonyx",
    updated: U,
    seoTitle: "Sardonyx Costume (Steven Universe): Tuxedo, Bob, Round Glasses & Hammer",
    metaDescription: "Sardonyx costume from Steven Universe, the Garnet and Pearl fusion: a showgirl tuxedo with a bow tie, a sharp bob, round glasses, stirrup tights, gems on the palms and forehead, and her war hammer.",
    h1Title: "Sardonyx Costume Guide (Steven Universe)",
    excerpt: "Sardonyx is a sleeveless tuxedo bodysuit with a bow tie, black stirrup tights, a sharp curly bob, round glasses, gems on her forehead and palms, and a big hammer.",
    intro: [
      "Sardonyx is the show-stopping fusion of Garnet and Pearl: a sleeveless tuxedo-style bodysuit with a bow tie, black stirrup tights, a sharp bob, round glasses, Pearl's gem on her forehead and Garnet's gems on her palms. She's a talk-show host with four arms and a giant war hammer.",
      "It's a glamorous, theatrical costume that suits big personalities. This guide covers each piece and how to place the three gems.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$90–$190" },
      { label: "Time to put on", value: "40 minutes" },
      { label: "What people recognise first", value: "Tuxedo with round glasses" },
    ],
    items: [
      { name: "Gothic tuxedo", url: search("tuxedo tailcoat women"), note: "The tailcoat silhouette." },
      { name: "Alien eye sunglasses", url: search("round sunglasses cosplay"), note: "Round glasses." },
      { name: "Brazilian bob hair", url: search("short bob wig"), note: "Sharp and short." },
      { name: "Sleeveless tuxedo shirt", url: search("sleeveless tuxedo shirt"), note: "Under the coat." },
      { name: "Velvet bow tie", url: search("velvet bow tie"), note: "Black." },
      { name: "Black stirrup tights", url: search("black stirrup tights"), note: "Classic showgirl." },
      { name: "Molded cup bodysuit", url: search("black bodysuit women"), note: "The base layer." },
      { name: "Round cabochon", url: search("round cabochon gems"), note: "Three gems: forehead and both palms." },
      { name: "Toy war hammer", url: search("foam war hammer prop"), note: "Her weapon." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Bodysuit, tights, shirt, tuxedo.", "Bow tie."] },
      { itemName: "Finish", steps: ["Wig, glasses.", "Gems on forehead and palms. Hammer in hand."] },
    ],
    about: [
      "Sardonyx is the fusion of Garnet and Pearl, first seen in \"Cry for Help\" (2015). She hosts her own talk show in the Gems' world and is voiced by Patti LuPone.",
    ],
    faqs: [
      { question: "Who fuses to make Sardonyx?", answer: "Garnet and Pearl." },
      { question: "Who voices Sardonyx?", answer: "Patti LuPone." },
      { question: "Where are Sardonyx's gems?", answer: "Pearl's on the forehead and Garnet's two on the palms." },
    ],
    sections: [GEM_TIPS, SU_GROUP],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "stevonnie-costume": {
    characterName: "Stevonnie",
    updated: U,
    seoTitle: "Stevonnie Costume (Steven Universe): Long Curls, Tank Top, Shorts & Gem",
    metaDescription: "Stevonnie costume from Steven Universe, the fusion of Steven and Connie: long, thick dark curls, a fitted top, shorts, sandals and Steven's pink gem at the navel. Parts list and duo ideas.",
    h1Title: "Stevonnie Costume Guide (Steven Universe)",
    excerpt: "Stevonnie is long, thick dark curls, a fitted top, shorts, sandals and Steven's pink gem at the navel.",
    intro: [
      "Stevonnie is the fusion of Steven and Connie: tall, confident, with long, thick dark curls, a fitted top, shorts, and Steven's pink gem at the navel. Simple pieces, big hair.",
      "It's one of the easiest Steven Universe costumes and a lovely choice for any body or gender. This guide lists the pieces and suggests a Steven-and-Connie trio.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$110" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Long dark curls with the navel gem" },
    ],
    items: [
      { name: "Stevonnie wig", url: search("long dark curly wig"), note: "Long, thick, dark curls." },
      { name: "Stevonnie cosplay shirt", url: search("stevonnie cosplay shirt"), note: "Fitted top." },
      { name: "Woven tank top", url: search("fitted tank top"), note: "Alternative top." },
      { name: "Stevonnie short", url: search("bermuda shorts"), note: "Shorts." },
      { name: "Large jewels", url: search("pink gem cosplay large"), note: "Steven's pink gem at the navel." },
      { name: "Sandals", url: search("flat sandals"), note: "Simple." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Top and shorts.", "Gem at the navel."] },
      { itemName: "Finish", steps: ["Wig, sandals."] },
    ],
    about: [
      "Stevonnie first appeared in \"Alone Together\" (2015) when Steven and Connie fused at a dance. They're voiced by AJ Michalka and later became a fan favourite for their confidence and identity.",
    ],
    faqs: [
      { question: "Who fuses to make Stevonnie?", answer: "Steven and Connie." },
      { question: "Who voices Stevonnie?", answer: "AJ Michalka." },
    
      { question: "Where is Stevonnie's gem?", answer: "At the navel, like Steven's." },
    ],
    sections: [
      {
        heading: "Styling the hair",
        placement: "top",
        bullets: [
          "Pick a long, thick, dark curly wig; volume matters more than length.",
          "Scrunch with a little water and leave-in conditioner instead of brushing.",
          "Leave it loose and full, as in \"Alone Together\".",
        ],
      },GEM_TIPS, SU_GROUP],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "lapis-lazuli-dress": {
    characterName: "Lapis Lazuli",
    updated: U,
    seoTitle: "Lapis Lazuli Dress Cosplay: Blue Skin, Short Hair & Water Wings",
    metaDescription: "Lapis Lazuli cosplay from Steven Universe: a flowing blue dress, short dark-blue hair, blue skin, the teardrop gem on her back and water wings. Parts list, face paint and wing tips.",
    h1Title: "Lapis Lazuli Dress Cosplay Guide (Steven Universe)",
    excerpt: "Lapis Lazuli is a flowing blue dress, short dark-blue hair, blue skin, a teardrop gem on her back and wings made of water.",
    intro: [
      "Lapis Lazuli is the water-controlling Gem: short, dark-blue hair, blue skin, a flowing blue dress and a teardrop-shaped gem on her back. Her wings, made of water, are the showpiece.",
      "Translucent fairy wings tinted blue make a beautiful stand-in for the water wings. This guide covers the dress, the blue skin and the wings.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$70–$150" },
      { label: "Time to put on", value: "40 minutes" },
      { label: "What people recognise first", value: "Blue skin with water wings" },
    ],
    items: [
      { name: "Lazuli sleeveless dress", url: search("blue sleeveless flowy dress"), note: "Flowing blue." },
      { name: "Blue bob wig", url: search("dark blue short bob wig"), note: "Short, dark blue." },
      { name: "Classic face paint", url: search("blue face paint water activated"), note: "For blue skin." },
      { name: "Fairy wings", url: search("translucent blue fairy wings"), note: "Stand-in for her water wings." },
      { name: "Blue satin ribbon", url: search("blue satin ribbon"), note: "For trims." },
      { name: "Teardrop gem", url: search("teardrop gem flatback blue"), note: "On her upper back." },
    ],
    dressingGuide: [
      { itemName: "Skin", steps: ["Blue paint on face, neck and arms; set."] },
      { itemName: "Outfit", steps: ["Dress, gem on the back, wings."] },
      { itemName: "Finish", steps: ["Wig."] },
    ],
    about: [
      "Lapis Lazuli first appeared in \"Mirror Gem\" (2014), trapped in a mirror. She controls water, later lives with Peridot in the barn, and is voiced by Jennifer Paz.",
    ],
    faqs: [
      { question: "Where is Lapis's gem?", answer: "On her back, teardrop-shaped." },
      { question: "Who voices Lapis Lazuli?", answer: "Jennifer Paz." },
    
      { question: "How do I make Lapis Lazuli's wings?", answer: "Tinted translucent fairy wings are the easiest stand-in for her water wings." },
      { question: "What colour is Lapis's hair?", answer: "Dark blue, cut in a short choppy bob." },
    ],
    sections: [
      {
        heading: "Making the water wings",
        placement: "top",
        bullets: [
          "Start with large translucent fairy wings and tint them with diluted blue acrylic or alcohol ink.",
          "Add a few streaks of iridescent glitter glue for a watery shine.",
          "Wear them on a clear elastic harness so they float behind you.",
          "Check door widths: big wings catch on everything at conventions.",
        ],
      },
      {
        heading: "Choosing the right wig",
        bullets: [
          "Lapis's hair is short and dark blue, cut in a choppy bob.",
          "A blonde or white wig can be coloured with blue wig spray or fabric dye if that's what you have.",
          "Keep the fringe slightly uneven; it suits her look.",
        ],
      },GEM_TIPS, SU_GROUP],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "yellow-pearl-cosplay": {
    characterName: "Yellow Pearl",
    updated: U,
    seoTitle: "Yellow Pearl Cosplay: Yellow Bodysuit, Chiffon Skirt & Chest Pearl",
    metaDescription: "Yellow Pearl cosplay from Steven Universe: a yellow bodysuit with a sheer chiffon skirt, pale yellow skin, the pointed hairstyle, a pearl on the chest, yellow socks and ballet flats.",
    h1Title: "Yellow Pearl Cosplay Guide (Steven Universe)",
    excerpt: "Yellow Pearl is a yellow bodysuit with a sheer chiffon skirt, pale-yellow skin, a pointed hairstyle, a pearl gem on her chest and yellow flats.",
    intro: [
      "Yellow Pearl is Yellow Diamond's haughty attendant: a yellow bodysuit, a sheer chiffon skirt, a sharply pointed hairstyle, pale-yellow skin and a round pearl on her chest.",
      "It's an elegant costume and the perfect companion to a Yellow Diamond. This guide covers the pieces and the hair.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$60–$130" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Yellow bodysuit with pointed hair" },
    ],
    items: [
      { name: "Pearl wig", url: search("yellow pearl cosplay wig"), note: "Short, pointed styling." },
      { name: "Yellow full body suit", url: search("yellow full body suit"), note: "The base." },
      { name: "Round pearl pieces", url: search("large round pearl flatback"), note: "Her gem, on the chest." },
      { name: "Yellow chiffon fabric", url: search("yellow chiffon fabric"), note: "For the sheer skirt." },
      { name: "Yellow soccer socks", url: search("yellow knee socks"), note: "Over the bodysuit." },
      { name: "Yellow ballet flats", url: search("yellow ballet flats"), note: "Soft." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Bodysuit, chiffon skirt pinned at the waist.", "Socks and flats."] },
      { itemName: "Finish", steps: ["Wig, then the pearl on the chest."] },
    ],
    about: [
      "Yellow Pearl serves Yellow Diamond on Homeworld. She appears from season 3, often alongside Blue Pearl.",
    ],
    faqs: [
      { question: "Whose Pearl is Yellow Pearl?", answer: "Yellow Diamond's." },
      { question: "Where is Yellow Pearl's gem?", answer: "On her chest." },
    
      { question: "Who is Yellow Pearl's counterpart?", answer: "Blue Pearl, who serves Blue Diamond; the two make a great duo costume." },
    ],
    sections: [
      {
        heading: "Making the sheer skirt",
        placement: "top",
        bullets: [
          "Cut a long rectangle of yellow chiffon and gather it onto an elastic waistband.",
          "Open it at the front so the bodysuit shows, like a train.",
          "Seal the edges with fray check to stop chiffon fraying.",
          "Pale-yellow face makeup and a raised, haughty chin finish the character.",
        ],
      },GEM_TIPS, SU_GROUP],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "blue-diamond-cosplay": {
    characterName: "Blue Diamond",
    updated: U,
    seoTitle: "Blue Diamond Cosplay: Hooded Blue Cloak, Royal Gown & Chest Gem",
    metaDescription: "Blue Diamond cosplay from Steven Universe: a deep hooded blue cloak, a long royal-blue gown, long straight hair, blue skin, satin gloves and the diamond gem on her chest.",
    h1Title: "Blue Diamond Cosplay Guide (Steven Universe)",
    excerpt: "Blue Diamond is a deep hooded blue cloak over a long royal-blue gown, long straight hair, blue skin, satin gloves and a diamond gem on her chest.",
    intro: [
      "Blue Diamond is the grieving matriarch of Homeworld: a deep hooded cloak over a long royal-blue gown, long straight hair, blue skin, satin gloves and a blue diamond gem on her chest.",
      "It's an elegant, dramatic costume. This guide covers each piece and the blue skin.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$90–$200" },
      { label: "Time to put on", value: "45 minutes" },
      { label: "What people recognise first", value: "Hooded blue cloak" },
    ],
    items: [
      { name: "Long straight wig", url: search("long straight blue wig"), note: "Long and straight." },
      { name: "Adhesive diamonds", url: search("adhesive diamonds blue"), note: "Her gem on the chest." },
      { name: "Tube acrylic paint", url: search("acrylic paint tube blue"), note: "For details on props." },
      { name: "Blue face paint", url: search("blue face paint"), note: "Her skin." },
      { name: "Bridal satin gloves", url: search("blue satin gloves"), note: "Long." },
      { name: "Royal blue dress", url: search("royal blue long gown"), note: "Floor-length." },
      { name: "Blue cloak", url: search("blue hooded cloak"), note: "The defining piece." },
    ],
    dressingGuide: [
      { itemName: "Skin", steps: ["Blue paint on face and neck; set."] },
      { itemName: "Outfit", steps: ["Gown, gloves, cloak with hood up."] },
      { itemName: "Finish", steps: ["Wig, gem on the chest."] },
    ],
    about: [
      "Blue Diamond is one of the four Diamonds who rule Homeworld, defined by her grief for Pink Diamond. She's voiced by Lisa Hannigan.",
    ],
    faqs: [
      { question: "Who voices Blue Diamond?", answer: "Lisa Hannigan." },
      { question: "Where is Blue Diamond's gem?", answer: "On her chest." },
    
      { question: "Can I add Blue Pearl?", answer: "Yes: Blue Pearl with her hair over her eyes is a lovely companion costume." },
    ],
    sections: [
      {
        heading: "Make the cloak look regal",
        placement: "top",
        bullets: [
          "Choose a cloak with a deep hood that frames the face.",
          "A heavier fabric hangs better than thin satin.",
          "Pin the front open so the gown and gem show.",
          "Soft, sorrowful posing sells Blue Diamond more than any prop.",
        ],
      },GEM_TIPS, SU_GROUP],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "buck-dewey-cosplay": {
    characterName: "Buck Dewey",
    updated: U,
    seoTitle: "Buck Dewey Cosplay (Steven Universe): Sunglasses, Open Shirt & Jeans",
    metaDescription: "Buck Dewey cosplay from Steven Universe: dark sunglasses, an open button-up shirt over a T-shirt, jeans and sneakers. The easiest Steven Universe costume, plus Cool Kids group ideas.",
    h1Title: "Buck Dewey Cosplay Guide (Steven Universe)",
    excerpt: "Buck Dewey is dark sunglasses, an open button-up shirt over a T-shirt, jeans and sneakers.",
    intro: [
      "Buck Dewey is the mayor's laid-back son and one of Beach City's Cool Kids: dark sunglasses that never come off, an open button-up shirt over a T-shirt, jeans and sneakers.",
      "It's the easiest Steven Universe costume and perfect for a group with Sour Cream and Jenny. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Very easy" },
      { label: "Rough budget", value: "$40–$90" },
      { label: "Time to put on", value: "10 minutes" },
      { label: "What people recognise first", value: "Sunglasses with an open shirt" },
    ],
    items: [
      { name: "Buck T-shirt", url: search("graphic t-shirt men"), note: "Under the open shirt." },
      { name: "Buck sunglasses", url: search("dark sunglasses men"), note: "Never take them off." },
      { name: "Buck dress shirt", url: search("button up shirt men"), note: "Worn open." },
      { name: "Buck jeans", url: search("jeans men"), note: "Classic." },
      { name: "Buck shoes", url: search("sneakers men"), note: "Casual." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["T-shirt, open shirt, jeans, sneakers, sunglasses."] }],
    about: ["Buck Dewey is the son of Mayor Dewey and one of the Cool Kids with Sour Cream and Jenny Pizza."],
    faqs: [{ question: "Who are the Cool Kids?", answer: "Buck Dewey, Sour Cream and Jenny Pizza." },
      { question: "Is Buck Dewey a good last-minute costume?", answer: "Yes: sunglasses, an open shirt over a T-shirt and jeans are probably already in your wardrobe." },
      { question: "Who is Buck's dad?", answer: "Mayor Bill Dewey of Beach City." },
    ],
    sections: [
      {
        heading: "Getting Buck right",
        placement: "top",
        bullets: [
          "Leave the button-up fully open so the T-shirt shows.",
          "Pick dark, flat-lens sunglasses: Buck never takes them off, even indoors.",
          "Keep everything relaxed and a little loose; Buck is all low-effort cool.",
          "A curly dark wig or your own hair works; the glasses do the recognising.",
        ],
      },SU_GROUP],
  },
};
