// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 12 (Dec 2026)
// Marvel & DC (8) and Game of Thrones (Sansa, Cersei). Item names mirror each
// page's original products so mergeExactLinks can attach exact Amazon links.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-16";

export const guidesBatch12: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "ratcatcher-2-costume": {
    characterName: "Ratcatcher 2",
    updated: U,
    seoTitle: "Ratcatcher 2 Costume (The Suicide Squad): Trench Coat, Goggles & Rat",
    metaDescription: "Ratcatcher 2 costume from James Gunn's The Suicide Squad: the hooded leather trench coat, steampunk gas-mask goggles, belts and pouches, fingerless gloves, black jeans and a pet rat. Full parts list.",
    h1Title: "Ratcatcher 2 Costume Guide (The Suicide Squad)",
    excerpt: "Ratcatcher 2 is a hooded leather trench coat, steampunk gas-mask goggles, layered belts and pouches, fingerless gloves, black jeans, boots and a pet rat.",
    intro: [
      "Ratcatcher 2 (Cleo Cazo) is the heart of James Gunn's The Suicide Squad (2021): a hooded leather trench coat, steampunk gas-mask goggles, layered belts with pouches, fingerless gloves, black jeans, boots, and a rat (Sebastian) somewhere on her. Her rat-control device is a cane with a light in the handle.",
      "It's a practical, cool costume that photographs beautifully with a plush rat on the shoulder. This guide lists every piece and the props that sell it.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$90–$200" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Gas-mask goggles and a rat" },
    ],
    items: [
      { name: "Ratcatcher leather trench coat", url: search("black hooded leather trench coat women"), note: "Hooded and long." },
      { name: "Steampunk gas mask", url: search("steampunk gas mask goggles"), note: "Wear it pushed up or around the neck." },
      { name: "Hip belt pouch", url: search("leather hip belt pouch"), note: "Layer two or three." },
      { name: "Black leather jeans", url: search("black faux leather jeans women"), note: "Fitted." },
      { name: "Fingerless leather driving gloves", url: search("fingerless leather gloves"), note: "Worn and dark." },
      { name: "Gardening belt holster", url: search("tool belt holster"), note: "For extra straps and kit." },
      { name: "Ratcatcher 2 shoes", url: search("black combat boots women"), note: "Practical boots." },
      { name: "Rat plush (Sebastian)", url: search("realistic rat plush"), note: "Sebastian rides on her shoulder." },
      { name: "Light-up cane", url: search("walking cane light up"), note: "Stand-in for her rat-control device." },
    ],
    dressingGuide: [
      { itemName: "Base", steps: ["Jeans, top, boots.", "Belts and pouches layered at the hips."] },
      { itemName: "Coat", steps: ["Trench coat on, hood down for photos."] },
      { itemName: "Finish", steps: ["Goggles on the head or around the neck, gloves.", "Rat on the shoulder, cane in hand."] },
    ],
    about: [
      "Ratcatcher 2 is Cleo Cazo, daughter of the original Ratcatcher, played by Daniela Melchior in The Suicide Squad (2021). She inherited her father's device for controlling rats, and her rat Sebastian became an instant fan favourite.",
    ],
    faqs: [
      { question: "Who plays Ratcatcher 2?", answer: "Daniela Melchior, in The Suicide Squad (2021)." },
      { question: "What's her rat called?", answer: "Sebastian." },
      { question: "Where's the best place for the rat?", answer: "Pin or clip a plush rat on the shoulder so it shows in every photo." },
    ],
    sections: [
      {
        heading: "Suicide Squad group",
        placement: "end",
        bullets: [
          "Harley Quinn, Bloodsport, Peacemaker, Polka-Dot Man and King Shark for the 2021 film.",
          "Captain Boomerang appears in both films (guide on the site).",
          "Killer Croc and Deadshot for the 2016 squad (guides on the site).",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "captain-boomerangs-cosplay": {
    characterName: "Captain Boomerang",
    updated: U,
    seoTitle: "Captain Boomerang Cosplay: Blue Coat, Beanie, Scarf & Boomerangs",
    metaDescription: "Captain Boomerang cosplay from Suicide Squad: the blue coat over a hoodie, beanie, grey scarf, belts, gloves, combat boots and boomerangs (plus the pink unicorn). Parts list and props.",
    h1Title: "Captain Boomerang Cosplay Guide (Suicide Squad)",
    excerpt: "Captain Boomerang is a long blue coat over layers, a beanie, a grey scarf, a utility belt, black gloves, combat boots and boomerangs.",
    intro: [
      "Captain Boomerang (Digger Harkness) is the Squad's Aussie thief: a long blue coat over layers, a beanie, a grey scarf, a utility belt, black gloves, combat boots and boomerangs tucked into his belt. In the 2016 film he also carries a pink unicorn plush, a fan-favourite detail.",
      "It's comfortable, warm and very easy to assemble. This guide lists the pieces and the props.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$80–$170" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Long blue coat with boomerangs" },
    ],
    items: [
      { name: "Blue bomber jacket", url: search("blue long coat men"), note: "The blue coat is the signature." },
      { name: "Captain beanie", url: search("dark beanie men"), note: "Worn low." },
      { name: "Black sweatpants", url: search("black sweatpants men"), note: "Or dark cargo trousers." },
      { name: "Grey cashmere scarf", url: search("grey scarf men"), note: "Wrapped loosely." },
      { name: "Black trench coat", url: search("black trench coat men"), note: "Alternative coat." },
      { name: "Captain belt", url: search("tactical belt men"), note: "For the boomerangs." },
      { name: "Black leather gloves", url: search("black leather gloves men"), note: "Fitted." },
      { name: "Boomerang", url: search("boomerang"), note: "Two or three in the belt." },
      { name: "Black combat boots", url: search("black combat boots men"), note: "Worn." },
      { name: "Pink unicorn plush", url: search("pink unicorn plush"), note: "The 2016 film's best joke." },
    ],
    dressingGuide: [
      { itemName: "Layers", steps: ["Trousers, top, coat.", "Scarf and beanie."] },
      { itemName: "Finish", steps: ["Belt with boomerangs, gloves, boots."] },
    ],
    about: [
      "Captain Boomerang is a Flash villain and Suicide Squad member, played by Jai Courtney in Suicide Squad (2016) and The Suicide Squad (2021).",
    ],
    faqs: [
      { question: "Who plays Captain Boomerang?", answer: "Jai Courtney, in both Suicide Squad films." },
      { question: "Why does he carry a unicorn?", answer: "It's his good-luck plush in the 2016 film." },
    ],
    sections: [
      {
        heading: "Suicide Squad group",
        placement: "end",
        bullets: ["Ratcatcher 2, Killer Croc, Deadshot and Harley Quinn (guides on the site)."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "killer-croc-costume": {
    characterName: "Killer Croc",
    updated: U,
    seoTitle: "Killer Croc Costume: Croc Mask, Hoodie & Scaled Look (Suicide Squad)",
    metaDescription: "Killer Croc costume from Batman and Suicide Squad: a full crocodile mask, a hoodie, a jacket, cargo trousers, wrapped hands and boots. Scale makeup tips and a Suicide Squad group.",
    h1Title: "Killer Croc Costume Guide (Batman / Suicide Squad)",
    excerpt: "Killer Croc is a full crocodile mask or scale makeup, a hoodie under a jacket, cargo trousers, wrapped hands and heavy boots.",
    intro: [
      "Killer Croc (Waylon Jones) is the scaled Gotham brute: a reptile head (mask or makeup), a hoodie under a jacket, cargo trousers, wrapped hands and heavy boots. The 2016 Suicide Squad gave him the hoodie-and-jacket street look most cosplayers copy.",
      "A full latex mask makes this one of the easiest monster costumes. This guide covers each piece and makeup alternatives.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy with a mask, hard with makeup" },
      { label: "Rough budget", value: "$70–$180" },
      { label: "Time to put on", value: "15 minutes (with a mask)" },
      { label: "What people recognise first", value: "Croc head with a hoodie" },
    ],
    items: [
      { name: "Killer Croc mask", url: search("killer croc mask"), note: "Full head." },
      { name: "Killer Croc hoodie", url: search("dark hoodie men"), note: "Hood up over the mask." },
      { name: "Harley Davidson jacket", url: search("leather jacket men"), note: "Over the hoodie." },
      { name: "Killer pants", url: search("cargo pants men dark"), note: "Loose." },
      { name: "Bandage wrap", url: search("bandage wrap"), note: "For the hands." },
      { name: "Killer Croc shoes", url: search("black boots men"), note: "Heavy." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Trousers, hoodie, jacket, boots."] },
      { itemName: "Finish", steps: ["Wrap the hands, then the mask with the hood up."] },
    ],
    about: [
      "Killer Croc is a Batman villain with a rare condition that gave him reptilian skin. Adewale Akinnuoye-Agbaje played him in Suicide Squad (2016).",
    ],
    faqs: [
      { question: "Who played Killer Croc in Suicide Squad?", answer: "Adewale Akinnuoye-Agbaje." },
      { question: "Is a full mask hot?", answer: "Yes. Choose one with mouth vents and take breaks." },
    ],
    sections: [
      {
        heading: "Scale makeup without a mask",
        bullets: [
          "Press a fishnet stocking against the skin and sponge green-grey paint over it for scales.",
          "Shade with darker green along the jaw and brow.",
          "Seal with setting spray.",
        ],
      },
      {
        heading: "Suicide Squad group",
        placement: "end",
        bullets: ["Deadshot, Harley Quinn, Captain Boomerang and Ratcatcher 2 (guides on the site)."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "a-train-costume": {
    characterName: "A-Train",
    updated: U,
    seoTitle: "A-Train Costume (The Boys): Blue Speed Suit, Goggles & Shoulder Pads",
    metaDescription: "A-Train costume from The Boys: the blue compression speed suit, arm sleeves, wind goggles, white belt, shoulder pads and tall blue boots. Parts list and a Seven group.",
    h1Title: "A-Train Costume Guide (The Boys)",
    excerpt: "A-Train is a blue compression speed suit, dark arm sleeves, wind goggles, a white belt, shoulder pads and tall blue boots.",
    intro: [
      "A-Train is The Seven's speedster: a blue compression speed suit, dark arm sleeves, wind goggles, a white belt, black shoulder pads and tall blue boots. Fans add a splash of fake blood as a nod to the show's first episode.",
      "Compression sportswear does most of the work, so it's comfortable and easy. This guide covers each piece.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$150" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Blue speed suit with goggles" },
    ],
    items: [
      { name: "Blue short sleeved compression top", url: search("blue compression shirt men"), note: "Fitted." },
      { name: "Blue compression tight pants", url: search("blue compression tights men"), note: "Match the top." },
      { name: "Dark blue arm sleeves", url: search("dark blue arm sleeves"), note: "Over the arms." },
      { name: "Blue wind-proof goggles", url: search("wind goggles"), note: "On the forehead." },
      { name: "White silicon belt", url: search("white belt"), note: "At the waist." },
      { name: "Long blue boots", url: search("blue boots"), note: "Tall." },
      { name: "Black shoulder pads", url: search("shoulder pads"), note: "Armour detail." },
      { name: "Red shoulder bag", url: search("red shoulder bag"), note: "Optional." },
      { name: "Fake blood", url: search("fake blood"), note: "A nod to the first episode." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Top, tights, sleeves, belt, pads, boots, goggles."] }],
    about: ["A-Train is a member of The Seven in Amazon's The Boys (2019–), played by Jessie T. Usher."],
    faqs: [{ question: "Who plays A-Train?", answer: "Jessie T. Usher." },
      { question: "What are A-Train's powers?", answer: "Super speed; he's billed as the fastest man alive in The Seven." },
    ],
    sections: [
      {
        heading: "Making sportswear look like a super suit",
        placement: "top",
        bullets: [
          "Match the blue tones of top, tights and boots as closely as you can.",
          "Add shoulder pads and arm sleeves so it reads as armour, not gym kit.",
          "Wear the goggles on the forehead.",
          "A little fake blood on one hand references the series' first episode.",
        ],
      },
      {
        heading: "The Seven group",
        placement: "end",
        bullets: ["Homelander, Starlight and The Deep (guides on the site).", "Queen Maeve and Black Noir."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "emma-frost-costume": {
    characterName: "Emma Frost",
    updated: U,
    seoTitle: "Emma Frost Costume: White Queen Corset, Cape & Boots (X-Men)",
    metaDescription: "Emma Frost costume, the White Queen from X-Men: a white corset bodysuit, a white cape, long white gloves, white shorts, socks and heels, and platinum blonde hair. Parts list and styling.",
    h1Title: "Emma Frost Costume Guide (X-Men)",
    excerpt: "Emma Frost is head-to-toe white: a corset bodysuit, a flowing cape, long gloves, shorts or trousers, heels and platinum blonde hair.",
    intro: [
      "Emma Frost, the White Queen, dresses entirely in white: a corset bodysuit, a flowing cape, long gloves, white shorts or trousers, and heels, with glamorous platinum blonde hair.",
      "It's a bold, polished costume. This guide covers each piece and how to keep white clean at a convention.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$80–$170" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "All white with a cape" },
    ],
    items: [
      { name: "Emma Frost cape", url: search("white cape women"), note: "Flowing." },
      { name: "White corset body suit", url: search("white corset bodysuit"), note: "The centre piece." },
      { name: "White knit shorts", url: search("white shorts women"), note: "Or white trousers." },
      { name: "Long white gloves women", url: search("long white gloves women"), note: "Opera length." },
      { name: "White high socks", url: search("white thigh high socks"), note: "Optional." },
      { name: "White high heel shoes", url: search("white heels women"), note: "Or boots." },
      { name: "Platinum blonde wig", url: search("platinum blonde wig"), note: "Big and glossy." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Bodysuit, shorts, socks, heels, gloves, cape, wig."] }],
    about: [
      "Emma Frost is a telepath who can turn her body to diamond. She started as the Hellfire Club's White Queen and later joined the X-Men. January Jones played her in X-Men: First Class (2011).",
    ],
    faqs: [{ question: "Who played Emma Frost?", answer: "January Jones, in X-Men: First Class (2011)." },
      { question: "What are Emma Frost's powers?", answer: "Telepathy, and the ability to turn her body into organic diamond." },
      { question: "Was she always an X-Man?", answer: "No. She began with the Hellfire Club as the White Queen and later joined the X-Men." },
    ],
    sections: [
      {
        heading: "The diamond form",
        bullets: [
          "Emma can turn her skin to diamond. Shimmering silver highlighter on the face, neck and shoulders hints at it.",
          "Add a few clear flat-back crystals at the cheekbones for photos.",
        ],
      },
      {
        heading: "Keeping white clean",
        placement: "top",
        bullets: ["Carry stain-remover wipes.", "Apply makeup before dressing.", "Avoid red drinks!"],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "iron-spider-costume": {
    characterName: "Iron Spider",
    updated: U,
    seoTitle: "Iron Spider Costume: Red & Gold Suit, Mask, Gloves & Spider Legs",
    metaDescription: "Iron Spider costume from Avengers: Infinity War: the red-and-gold Spider-Man suit, mask, gloves, boots, web shooters and optional mechanical spider legs. Parts list and build tips.",
    h1Title: "Iron Spider Costume Guide (Marvel)",
    excerpt: "Iron Spider is a red-and-gold Spider-Man suit with a mask, gloves, boots, web shooters and, optionally, mechanical spider legs.",
    intro: [
      "Iron Spider is the red-and-gold armoured Spider-Man suit Tony Stark built for Peter Parker, seen in Avengers: Infinity War (2018) and Endgame: a fitted red suit with gold accents, a mask with angular lenses, and four mechanical spider legs that unfold from the back.",
      "A Spider-Man jumpsuit plus gold paint or an Iron Spider-specific suit gets you most of the way. This guide covers the pieces and the spider legs.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy (suit) to hard (spider legs)" },
      { label: "Rough budget", value: "$60–$200" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Red and gold suit" },
    ],
    items: [
      { name: "Spiderman jumpsuit", url: search("iron spider suit costume"), note: "Red-and-gold." },
      { name: "Spiderman face mask", url: search("iron spider mask"), note: "Angular lenses." },
      { name: "Spiderman gloves", url: search("spiderman gloves"), note: "Red." },
      { name: "Spiderman boots", url: search("spiderman boot covers"), note: "Or boot covers." },
      { name: "Spider web shooters", url: search("spider web shooter toy"), note: "On the wrists." },
      { name: "Spider legs backpack", url: search("spider legs backpack costume"), note: "Optional mechanical legs." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Suit, boots, gloves, web shooters, mask, legs."] }],
    about: ["The Iron Spider suit debuted in the comics during Civil War (2006) and in film in Avengers: Infinity War (2018)."],
    faqs: [{ question: "Which film has the Iron Spider suit?", answer: "Avengers: Infinity War (2018) and Avengers: Endgame (2019)." },
      { question: "Who made the Iron Spider suit?", answer: "Tony Stark, for Peter Parker." },
    ],
    sections: [
      {
        heading: "Making the spider legs",
        placement: "top",
        bullets: [
          "Ready-made spider-leg backpacks are the easiest option.",
          "For a DIY set, use foam tubes or light PVC painted gold, mounted on a backpack frame.",
          "Keep them light and check the convention's prop-size rules.",
        ],
      },
      {
        heading: "Spider-Man group",
        placement: "end",
        bullets: ["Zombie Spider-Man and Spider-Woman (guides on the site).", "Iron Man and Captain America for Avengers."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "zombie-spiderman-costume": {
    characterName: "Zombie Spider-Man",
    updated: U,
    seoTitle: "Zombie Spider-Man Costume: Rotting Suit, Zombie Mask & Wounds",
    metaDescription: "Zombie Spider-Man costume from Marvel Zombies: a Spider-Man suit distressed and torn, a realistic zombie mask, zombie sleeves and fake wounds. Distressing tips.",
    h1Title: "Zombie Spider-Man Costume Guide (Marvel Zombies)",
    excerpt: "Zombie Spider-Man is a torn, stained Spider-Man suit, a realistic zombie mask, zombie arm sleeves and fake wounds.",
    intro: [
      "Zombie Spider-Man comes from Marvel Zombies and Marvel's What If...? series: a torn, stained Spider-Man suit, a rotting face, zombie arms and wounds.",
      "It's a great Halloween twist on a classic. This guide covers distressing and makeup.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$120" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Torn Spider-Man suit with a zombie face" },
    ],
    items: [
      { name: "Realistic zombie mask", url: search("realistic zombie mask"), note: "Or makeup." },
      { name: "Spiderman morph suit", url: search("spiderman morph suit"), note: "Distress it." },
      { name: "Stab wound tattoo", url: search("fake wound tattoo"), note: "Temporary." },
      { name: "Zombie sleeves", url: search("zombie arm sleeves"), note: "Rotting arms." },
      { name: "Fake blood", url: search("fake blood"), note: "Final touch." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Distress the suit, add wounds, sleeves, mask, blood."] }],
    about: ["Zombie Spider-Man appears in the Marvel Zombies comics and in What If...? (2021)."],
    faqs: [{ question: "Where is Zombie Spider-Man from?", answer: "Marvel Zombies comics and What If...? (2021)." },
      { question: "Can kids wear this?", answer: "Yes; skip realistic wounds and choose a lighter mask for younger children." },
    ],
    sections: [
      {
        heading: "Zombie makeup instead of a mask",
        bullets: [
          "Use a grey-green base with dark shadow under the eyes and cheekbones.",
          "Add scar-wax wounds and fake blood.",
          "Pull a Spider-Man mask half off for a classic Marvel Zombies look.",
        ],
      },
      {
        heading: "Distressing the suit",
        placement: "top",
        bullets: ["Cut small tears and fray the edges.", "Dab brown and grey acrylic for grime.", "Splatter fake blood last."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "spider-web-woman-costume": {
    characterName: "Spider-Woman",
    updated: U,
    seoTitle: "Spider-Woman Costume: Red & Yellow Web Suit, Mask & Long Dark Hair",
    metaDescription: "Spider-Woman costume (Jessica Drew): the red bodysuit with yellow accents and a big spider emblem, a red mask, long dark hair and boots. Plus Spider-Gwen as an alternative.",
    h1Title: "Spider-Woman Costume Guide (Marvel)",
    excerpt: "Spider-Woman is a red bodysuit with yellow accents and a big black spider emblem, a red mask, long dark hair, gloves and boots.",
    intro: [
      "Spider-Woman (Jessica Drew) is Marvel's classic heroine: a red bodysuit with yellow accents and a big black spider emblem, a red mask, long dark hair, gloves and boots.",
      "If you prefer, Spider-Gwen (Ghost-Spider) with her white hooded suit is a popular alternative. This guide covers both.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$130" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Red suit with a spider emblem" },
    ],
    items: [
      { name: "Spider-Woman bodysuit", url: search("spider-woman costume women"), note: "Red with yellow." },
      { name: "Red mask", url: search("spider woman mask"), note: "Or skip for hair visible." },
      { name: "Long dark wig", url: search("long black wig straight"), note: "Jessica Drew's hair." },
      { name: "Red gloves", url: search("red gloves women"), note: "Fitted." },
      { name: "Red boots", url: search("red boots women"), note: "Knee-high." },
      { name: "Spider-Gwen costume", url: search("spider gwen costume women"), note: "Alternative." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Bodysuit, boots, gloves, wig, mask."] }],
    about: ["Spider-Woman (Jessica Drew) debuted in Marvel Spotlight #32 (1977)."],
    faqs: [{ question: "Who is Spider-Woman?", answer: "Jessica Drew, a Marvel hero who first appeared in 1977." },
      { question: "Is Spider-Woman related to Spider-Man?", answer: "No: Jessica Drew has her own origin, though she often teams up with Spider-Man." },
    ],
    sections: [
      {
        heading: "Spider-Woman vs Spider-Gwen",
        placement: "top",
        table: {
          head: ["Detail", "Spider-Woman (Jessica Drew)", "Spider-Gwen (Ghost-Spider)"],
          rows: [
            ["Colours", "Red with yellow accents", "White, black and pink"],
            ["Head", "Red mask, long dark hair", "White hood and mask"],
            ["Emblem", "Big black spider", "Web pattern on the hood"],
          ],
        },
      },
      {
        heading: "Spider-Man group",
        placement: "end",
        bullets: ["Iron Spider and Zombie Spider-Man (guides on the site)."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "sansa-stark-halloween-costume": {
    characterName: "Sansa Stark",
    updated: U,
    seoTitle: "Sansa Stark Costume: Lady of Winterfell Gown, Cloak, Belt & Red Hair",
    metaDescription: "Sansa Stark costume from Game of Thrones: a dark Northern gown with a feather or fur cloak, a wide belt, a Stark direwolf necklace, leather gauntlets, boots and long red hair. Parts list by season.",
    h1Title: "Sansa Stark Halloween Costume Guide (Game of Thrones)",
    excerpt: "Sansa Stark as Lady of Winterfell is a dark gown, a feather or fur cloak, a wide belt, a Stark necklace, leather gauntlets, boots and long red hair.",
    intro: [
      "Sansa Stark's later-season look is the Lady (and later Queen) in the North: a dark, high-necked gown, a heavy cloak trimmed with feathers or fur, a wide belt, a direwolf necklace, leather gauntlets, boots and long auburn-red hair.",
      "It's regal, warm and recognisable. This guide covers each piece and how to style the hair.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$100–$220" },
      { label: "Time to put on", value: "40 minutes" },
      { label: "What people recognise first", value: "Red hair with a dark gown and cloak" },
    ],
    items: [
      { name: "Sansa wig", url: search("long auburn red wig"), note: "Long auburn red." },
      { name: "Handkerchief hem tunic", url: search("medieval tunic women"), note: "Layering piece." },
      { name: "Velvet cloak", url: search("black velvet cloak"), note: "Heavy." },
      { name: "Maxi cocktail dress", url: search("black long sleeve maxi dress"), note: "The gown." },
      { name: "Black gauntlet", url: search("leather gauntlet bracers"), note: "Leather." },
      { name: "Game of Thrones Stark necklace", url: search("stark direwolf necklace"), note: "Direwolf." },
      { name: "Rooster coque feather cape", url: search("black feather cape"), note: "Feather collar." },
      { name: "Medieval belt black", url: search("medieval wide belt black"), note: "Wide." },
      { name: "Suede calf boots", url: search("black suede boots women"), note: "Practical." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Gown, belt, gauntlets, necklace, cloak, wig, boots."] }],
    about: [
      "Sansa Stark, played by Sophie Turner, is the elder daughter of Ned and Catelyn Stark who becomes Queen in the North in the final season of Game of Thrones.",
    ],
    faqs: [{ question: "Who plays Sansa Stark?", answer: "Sophie Turner." },
      { question: "What's Sansa's most iconic costume?", answer: "The Lady of Winterfell look: a dark gown with a heavy cloak, wide belt and direwolf necklace." },
    ],
    sections: [
      {
        heading: "Sansa's looks by season",
        placement: "top",
        table: {
          head: ["Era", "Look", "Key pieces"],
          rows: [
            ["Seasons 1–2", "King's Landing lady", "Pastel gown, braided updo"],
            ["Season 4", "Dark Sansa", "Black feathered gown, darker hair"],
            ["Seasons 6–8", "Lady/Queen in the North", "Dark gown, fur or feather cloak, wide belt, gauntlets"],
          ],
        },
      },
      {
        heading: "Northern braids",
        bullets: [
          "Pull the front sections back into two thin braids and join them at the back.",
          "Leave the rest loose and wavy.",
          "Choose auburn red, not bright orange.",
        ],
      },
      {
        heading: "Stark family group",
        placement: "end",
        bullets: ["Arya Stark, Jon Snow and Ned Stark (guides on the site).", "A direwolf for fun."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "cersei-lannister-costume": {
    characterName: "Cersei Lannister",
    updated: U,
    seoTitle: "Cersei Lannister Costume: Lannister Gown, Gold Belt, Wig & Wine",
    metaDescription: "Cersei Lannister costume from Game of Thrones: a red or black Lannister gown, a gold waist belt, a lion necklace, a blonde wig (long or short), and a glass of wine. Looks by season.",
    h1Title: "Cersei Lannister Costume Guide (Game of Thrones)",
    excerpt: "Cersei Lannister is a red or black gown with a gold belt, a lion necklace, blonde hair (long early, short later) and a glass of wine.",
    intro: [
      "Cersei Lannister dresses in Lannister crimson and gold, later in severe black with a short blonde crop: a fitted gown, a gold waist belt, a lion necklace and, always, a glass of wine.",
      "Pick an era: long-haired queen regent or short-haired Queen of the Seven Kingdoms. This guide covers both.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$90–$200" },
      { label: "Time to put on", value: "35 minutes" },
      { label: "What people recognise first", value: "Blonde hair, gold belt and a wine glass" },
    ],
    items: [
      { name: "Cersei necklace", url: search("lion pendant necklace gold"), note: "Lion." },
      { name: "Cersei Lannister wig", url: search("cersei lannister wig"), note: "Long or short blonde." },
      { name: "Waterford glasses", url: search("crystal wine glass"), note: "Her wine." },
      { name: "Renaissance maiden dress", url: search("renaissance gown red"), note: "Crimson or black." },
      { name: "Gold waistband", url: search("gold waist belt"), note: "Wide." },
      { name: "Elastic belt clasp", url: search("gold belt clasp"), note: "Detail." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Gown, belt, necklace, wig, wine."] }],
    about: [
      "Cersei Lannister, played by Lena Headey, is queen regent and later Queen of the Seven Kingdoms in Game of Thrones.",
    ],
    faqs: [{ question: "Who plays Cersei?", answer: "Lena Headey." },
      { question: "What does Cersei always carry?", answer: "A glass of wine: the funniest and most recognisable prop." },
    ],
    sections: [
      {
        heading: "Pick your Cersei",
        placement: "top",
        table: {
          head: ["Era", "Hair", "Dress"],
          rows: [
            ["Seasons 1–5", "Long blonde, partly braided", "Crimson and gold Lannister gowns"],
            ["Seasons 6–8", "Short blonde crop", "Severe black gowns with high collars"],
          ],
        },
      },
      {
        heading: "Lannister group",
        placement: "end",
        bullets: ["Jaime Lannister and Joffrey Baratheon (guides on the site).", "Tyrion Lannister."],
      },
    ],
  },
};
