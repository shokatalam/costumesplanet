// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 13 (Dec 2026)
// Game of Thrones (5) and Disney (8). Item names mirror each page's original
// products so mergeExactLinks attaches the exact Amazon link to the right item.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-16";

const GOT_GROUP = {
  heading: "Game of Thrones group ideas",
  placement: "end" as const,
  bullets: [
    "Targaryen court: Daenerys, Grey Worm, Missandei, Tyrion and Khal Drogo (guides on the site).",
    "Starks: Jon Snow, Arya, Sansa and Ned, with a direwolf (guides on the site).",
    "Lannisters: Cersei, Jaime, Joffrey and Tyrion (guides on the site).",
    "Stannis's camp: Melisandre with a Stannis or Davos.",
  ],
};

const DISNEY_TIPS = {
  heading: "Tips for princess and dance costumes",
  bullets: [
    "For kids, pick dresses with Velcro or zip backs; buttons are slow when they need the bathroom.",
    "Wear leggings or tights underneath for cold evenings and dance recitals.",
    "Break in new shoes before the day, and pack plasters.",
    "A little shimmer on the cheeks reads beautifully in photos.",
  ],
};

export const guidesBatch13: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "melisandre-costume": {
    characterName: "Melisandre",
    updated: U,
    seoTitle: "Melisandre Costume: Red Priestess Gown, Ruby Choker & Long Red Hair",
    metaDescription: "Melisandre costume from Game of Thrones: the flowing red gown and cloak of the Red Priestess, long red hair, the ruby choker necklace and red boots. Parts list, styling and group ideas.",
    h1Title: "Melisandre Costume Guide (Game of Thrones)",
    excerpt: "Melisandre is a flowing red gown and cloak, very long red hair, a ruby choker at the throat and red boots.",
    intro: [
      "Melisandre, the Red Woman, is all crimson: a flowing red gown under a red cloak, very long red hair worn loose, and the ruby choker at her throat, the most important detail. In the show, taking it off reveals her true age.",
      "It's one of the simplest Game of Thrones costumes to get right, because the colour does the work. This guide covers each piece, how to make the choker read, and who to pair her with.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$160" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "All red with a ruby choker" },
    ],
    items: [
      { name: "Melisandre cloak", url: search("red hooded cloak women"), note: "Long and flowing. Deep red rather than bright." },
      { name: "Red maxi gown", url: search("red long sleeve maxi gown"), note: "Under the cloak. Plunging necklines are true to the show." },
      { name: "Melisandre wig", url: search("long red wig straight"), note: "Long, straight, deep red." },
      { name: "Melisandre necklace", url: search("red ruby choker necklace"), note: "The ruby choker: her most important accessory." },
      { name: "Melisandre red boots", url: search("red boots women"), note: "Hidden by the gown, but they keep the colour head to toe." },
    ],
    dressingGuide: [
      { itemName: "Gown", steps: ["Gown on, cloak fastened at the shoulders."] },
      { itemName: "Finish", steps: ["Wig loose over the shoulders.", "Choker high on the throat, ruby centred.", "Boots."] },
    ],
    about: [
      "Melisandre is a Red Priestess of R'hllor, the Lord of Light, played by Carice van Houten. She serves Stannis Baratheon, later brings Jon Snow back to life, and her ruby choker hides her true, ancient age.",
    ],
    faqs: [
      { question: "Who plays Melisandre?", answer: "Carice van Houten." },
      { question: "What does Melisandre's necklace do?", answer: "Her ruby choker maintains her youthful glamour; without it she appears very old." },
      { question: "What's her famous line?", answer: "\"The night is dark and full of terrors.\"" },
    ],
    sections: [
      {
        heading: "Making the choker read in photos",
        placement: "top",
        bullets: [
          "Choose one large red stone rather than several small ones.",
          "Wear it high and tight, centred at the hollow of the throat.",
          "Keep other jewellery minimal so the ruby stands out.",
        ],
      },
      GOT_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "khal-drogo-costume": {
    characterName: "Khal Drogo",
    updated: U,
    seoTitle: "Khal Drogo Costume: Long Braid, Beard, Leather Armour & Arakh",
    metaDescription: "Khal Drogo costume from Game of Thrones: a long black braided wig, beard, leather armour and arm guards, wrap trousers, boots and his curved arakh. Braid and body-paint tips plus a Daenerys duo.",
    h1Title: "Khal Drogo Costume Guide (Game of Thrones)",
    excerpt: "Khal Drogo is a very long black braid, a full beard, leather chest armour, arm guards, wrap trousers, boots and a curved arakh.",
    intro: [
      "Khal Drogo, Daenerys's Dothraki husband, is a warrior king: a very long black braid (Dothraki cut their hair when they lose, and Drogo never has), a full beard, bare arms with leather guards, leather chest armour or a bare painted chest, loose wrap trousers, boots and a curved arakh.",
      "It's a confident, simple costume that's especially popular as a duo with Daenerys. This guide covers each piece, the braid and the body makeup.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$80–$170" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "The long braid and beard" },
    ],
    items: [
      { name: "Drogo long black wig", url: search("long black braid wig men"), note: "Long enough for a braid down the back." },
      { name: "Drogo long black beard", url: search("long black beard costume"), note: "Full and dark." },
      { name: "Armband and wrist guard", url: search("leather arm guard bracers"), note: "On both forearms." },
      { name: "Faux leather armor", url: search("faux leather chest armor"), note: "Or go bare-chested with body paint." },
      { name: "Fisherman wrap pants", url: search("fisherman wrap pants"), note: "Loose and dark." },
      { name: "Bloody weapons sickle", url: search("arakh curved sword prop"), note: "A curved blade stands in for his arakh." },
      { name: "Captain boots", url: search("brown leather boots men"), note: "Worn and practical." },
    ],
    dressingGuide: [
      { itemName: "Hair", steps: ["Braid the wig into one long plait before the event.", "Add small bells or rings along it."] },
      { itemName: "Outfit", steps: ["Trousers, boots, armour, arm guards."] },
      { itemName: "Finish", steps: ["Beard, dark kohl around the eyes, arakh in hand."] },
    ],
    about: [
      "Khal Drogo is the Dothraki warlord played by Jason Momoa in season 1 of Game of Thrones. He marries Daenerys Targaryen, who calls him \"my sun and stars\".",
    ],
    faqs: [
      { question: "Who plays Khal Drogo?", answer: "Jason Momoa." },
      { question: "Why is Drogo's braid so long?", answer: "Dothraki cut their braids when defeated. Drogo's has never been cut." },
      { question: "What sword does he use?", answer: "An arakh, a curved Dothraki blade." },
    ],
    sections: [
      {
        heading: "Body makeup",
        placement: "top",
        bullets: [
          "Smudge dark kohl around the eyes for the Dothraki look.",
          "A light bronzer on chest and arms helps if you go bare-chested.",
          "Pair with a Daenerys in her season 1 blue Dothraki dress.",
        ],
      },
      GOT_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "gray-worm-costume": {
    characterName: "Grey Worm",
    updated: U,
    seoTitle: "Grey Worm Costume: Unsullied Helmet, Leather Armour, Spear & Shield",
    metaDescription: "Grey Worm costume from Game of Thrones: the Unsullied spiked helmet, leather vest armour, black trousers, gloves, boots, spear and round shield. Parts list and a Daenerys group.",
    h1Title: "Grey Worm Costume Guide (Game of Thrones)",
    excerpt: "Grey Worm is a spiked Unsullied helmet, dark leather vest armour, black trousers, gloves, boots, a spear and a round bronze shield.",
    intro: [
      "Grey Worm commands the Unsullied: a spiked bronze-style helmet, dark leather vest armour, black trousers, gloves and boots, with a long spear and a round shield. Later seasons show him bare-headed in dark leather.",
      "The spear and shield make him instantly recognisable. This guide covers each piece and convention-safe props.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$90–$190" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Spiked helmet with spear and shield" },
    ],
    items: [
      { name: "Leather vest", url: search("leather armor vest men"), note: "Dark and fitted." },
      { name: "Warrior helmet", url: search("spartan warrior helmet"), note: "Spiked, Unsullied-style." },
      { name: "Black pants", url: search("black tactical pants men"), note: "Plain." },
      { name: "Leather gloves", url: search("black leather gloves men"), note: "Fitted." },
      { name: "Spear", url: search("foam spear prop"), note: "Long; foam is convention-safe." },
      { name: "Armor shield", url: search("round shield prop"), note: "Round." },
      { name: "Black boots", url: search("black boots men"), note: "Practical." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Trousers, boots, vest armour, gloves."] },
      { itemName: "Finish", steps: ["Helmet, spear in one hand, shield on the other arm."] },
    ],
    about: [
      "Grey Worm is the commander of the Unsullied, played by Jacob Anderson. He follows Daenerys after she frees the Unsullied and falls in love with Missandei.",
    ],
    faqs: [
      { question: "Who plays Grey Worm?", answer: "Jacob Anderson." },
      { question: "Who is Grey Worm's partner?", answer: "Missandei (guide on the site); they make a lovely couples costume." },
    ],
    sections: [
      {
        heading: "Props at conventions",
        placement: "top",
        bullets: ["Choose a foam or collapsible spear.", "Check prop-length limits before you travel.", "Keep the shield light so you can carry it all day."],
      },
      GOT_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "direwolf-costume": {
    characterName: "Direwolf",
    updated: U,
    seoTitle: "Direwolf Costume (Game of Thrones): Wolf Head, Bodysuit & Tail",
    metaDescription: "Direwolf costume from Game of Thrones: a wolf head, a furry bodysuit and tail. Choose Ghost (white), Nymeria, Summer or Grey Wind, and pair with your Stark. Kids and adult options.",
    h1Title: "Direwolf Costume Guide (Game of Thrones)",
    excerpt: "A direwolf is a wolf head, a furry bodysuit and a tail; white for Jon Snow's Ghost, grey for the other Stark wolves.",
    intro: [
      "Each Stark child has a direwolf, which makes this the perfect costume for a sibling, a child or a dog-loving friend joining a Stark group: a wolf head, a furry bodysuit and a tail. Go white for Ghost (Jon Snow), or grey for Nymeria, Summer or Grey Wind.",
      "It's warm, simple and great for families. This guide covers each piece and which wolf belongs to whom.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$130" },
      { label: "Time to put on", value: "10 minutes" },
      { label: "What people recognise first", value: "A wolf beside a Stark" },
    ],
    items: [
      { name: "Wolf bodysuit", url: search("wolf costume bodysuit"), note: "Grey or white." },
      { name: "Wolf head", url: search("wolf head mask"), note: "Full head mask." },
      { name: "Wolf tail", url: search("wolf tail costume"), note: "Clip on." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Bodysuit, tail, then the head last."] }],
    about: ["The Stark children found six direwolf pups in season 1: Ghost (Jon), Grey Wind (Robb), Lady (Sansa), Nymeria (Arya), Summer (Bran) and Shaggydog (Rickon)."],
    faqs: [
      { question: "What is Jon Snow's direwolf called?", answer: "Ghost, a white direwolf with red eyes." },
      { question: "Which direwolf is Arya's?", answer: "Nymeria." },
    ],
    sections: [
      {
        heading: "Which direwolf?",
        placement: "top",
        table: {
          head: ["Direwolf", "Stark", "Colour"],
          rows: [
            ["Ghost", "Jon Snow", "White"],
            ["Grey Wind", "Robb", "Grey"],
            ["Lady", "Sansa", "Grey, lighter"],
            ["Nymeria", "Arya", "Grey-brown"],
            ["Summer", "Bran", "Grey"],
            ["Shaggydog", "Rickon", "Black"],
          ],
        },
      },
      GOT_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "tyrion-lannister-costume": {
    characterName: "Tyrion Lannister",
    updated: U,
    seoTitle: "Tyrion Lannister Costume: Hand of the Queen Pin, Cloak, Vest & Wine",
    metaDescription: "Tyrion Lannister costume from Game of Thrones: a dark vest over a shirt, black trousers, a cloak, leather belts, boots, the Hand of the Queen pin and a goblet of wine. Parts list by season.",
    h1Title: "Tyrion Lannister Costume Guide (Game of Thrones)",
    excerpt: "Tyrion is a dark vest over a shirt, black trousers, layered leather belts, a cloak, boots, the Hand pin on his chest and a goblet of wine.",
    intro: [
      "Tyrion Lannister drinks and knows things: a dark vest over a shirt, black trousers, layered leather belts, a cloak for the North, knee-high boots, and from season 6 the Hand of the Queen pin on his chest. A goblet of wine finishes it.",
      "The pin and the wine are what make it Tyrion. This guide covers each piece and his looks by season.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$80–$170" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Hand pin and a wine goblet" },
    ],
    items: [
      { name: "Tyrion wig", url: search("tyrion lannister wig"), note: "Shaggy, sandy blond." },
      { name: "Game of Thrones vest", url: search("medieval vest men"), note: "Dark." },
      { name: "Tyrion black pants", url: search("black pants men"), note: "Plain." },
      { name: "Tyrion Lannister shirt", url: search("medieval shirt men"), note: "Under the vest." },
      { name: "Medieval leather belts", url: search("medieval leather belt"), note: "Layered." },
      { name: "Tyrion Lannister cloak", url: search("black cloak men"), note: "For the North." },
      { name: "Hand of the Queen pin", url: search("hand of the queen pin"), note: "On the chest." },
      { name: "Flat knee-high boots", url: search("knee high boots men"), note: "Flat." },
      { name: "Goblet", url: search("medieval goblet"), note: "Wine, always." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Shirt, vest, trousers, belts, boots, cloak, pin, wig, goblet."] }],
    about: ["Tyrion Lannister, played by Peter Dinklage, is Cersei and Jaime's younger brother and later Hand of the Queen to Daenerys. Dinklage won four Emmy Awards for the role."],
    faqs: [
      { question: "Who plays Tyrion?", answer: "Peter Dinklage." },
      { question: "What's Tyrion's famous line?", answer: "\"That's what I do: I drink and I know things.\"" },
    ],
    sections: [
      {
        heading: "Hand of the King or Queen?",
        placement: "top",
        table: {
          head: ["Era", "Pin", "Look"],
          rows: [
            ["Season 2", "Hand of the King", "Lannister red and gold"],
            ["Seasons 6–8", "Hand of the Queen", "Darker leathers, travel cloak"],
          ],
        },
      },
      GOT_GROUP,
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "elena-avalor-cosplay": {
    characterName: "Elena of Avalor",
    updated: U,
    seoTitle: "Elena of Avalor Costume: Red Princess Dress, Wavy Hair & Scepter",
    metaDescription: "Elena of Avalor cosplay: the red princess gown with gold details, long wavy brown hair, her accessory set, scepter and brown heels. Parts list for kids and adults plus group ideas.",
    h1Title: "Elena of Avalor Costume Guide",
    excerpt: "Elena is a red princess dress with gold details, long wavy brown hair with a flower, jewellery, her scepter and brown heels.",
    intro: [
      "Elena of Avalor is Disney's first Latina princess: a red gown with gold details, long wavy brown hair often with a flower, simple gold jewellery and her magical Scepter of Light.",
      "It's bright, joyful and easy to assemble for kids or adults. This guide covers each piece and a royal family group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$130" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Red gown with wavy brown hair" },
    ],
    items: [
      { name: "Red princess dress", url: search("elena of avalor dress"), note: "Red with gold." },
      { name: "Brown wavy hair", url: search("long brown wavy wig"), note: "Long and wavy." },
      { name: "Elena accessory set", url: search("elena of avalor accessory set"), note: "Tiara and jewellery." },
      { name: "Scepter wand", url: search("elena scepter toy"), note: "Her Scepter of Light." },
      { name: "Elena brown heels", url: search("brown heels women"), note: "Or flats for kids." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Dress, accessories, wig with a flower, scepter, shoes."] }],
    about: ["Elena of Avalor aired on Disney Junior from 2016 to 2020, with Aimee Carrero voicing Elena, a young crown princess ruling the Latin-inspired kingdom of Avalor."],
    faqs: [
      { question: "Who voices Elena?", answer: "Aimee Carrero." },
      { question: "Who is Elena's sister?", answer: "Princess Isabel (guide on the site)." },
    ],
    sections: [
      DISNEY_TIPS,
      { heading: "Avalor family group", placement: "end", bullets: ["Princess Isabel, Elena's younger sister (guide on the site).", "Sofia the First and Queen Miranda (guide on the site) for a crossover."] },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "princess-isabel-costume": {
    characterName: "Princess Isabel",
    updated: U,
    seoTitle: "Princess Isabel Costume (Elena of Avalor): Dress, Wavy Hair & Bow",
    metaDescription: "Princess Isabel costume from Elena of Avalor: her princess dress, long wavy hair with a bow, tights, little heels and an inventor's notebook. Kid-friendly parts list and a sisters duo with Elena.",
    h1Title: "Princess Isabel Costume Guide (Elena of Avalor)",
    excerpt: "Princess Isabel is her princess dress, long wavy hair with a bow, tights, little heels and a notebook for her inventions.",
    intro: [
      "Princess Isabel is Elena's clever younger sister and Avalor's young inventor: a princess dress, long wavy dark hair with a bow, tights, little heels and a notebook full of inventions.",
      "It's the perfect companion costume for a sister or friend dressed as Elena. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$100" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Paired with an Elena" },
    ],
    items: [
      { name: "Princess Isabel dress", url: search("princess isabel costume"), note: "The dress." },
      { name: "Long wavy wig", url: search("long wavy brown wig kids"), note: "Dark and wavy." },
      { name: "White opaque tights", url: search("white opaque tights kids"), note: "Under the dress." },
      { name: "Poetry book cover", url: search("notebook journal kids"), note: "Her inventor's notebook." },
      { name: "Hair bow", url: search("hair bow clip"), note: "For the hair." },
      { name: "Isabel heel shoe", url: search("girls dress shoes"), note: "Little heels or flats." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Tights, dress, shoes, wig with bow, notebook."] }],
    about: ["Princess Isabel is Elena's younger sister in Elena of Avalor (2016–2020), voiced by Jenna Ortega."],
    faqs: [{ question: "Who voices Princess Isabel?", answer: "Jenna Ortega." }],
    sections: [DISNEY_TIPS, { heading: "Sisters duo", placement: "end", bullets: ["Pair with Elena of Avalor (guide on the site)."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "briar-rose-cosplay-dress": {
    characterName: "Briar Rose",
    updated: U,
    seoTitle: "Briar Rose Cosplay Dress: Aurora's Peasant Look from Sleeping Beauty",
    metaDescription: "Briar Rose cosplay, Aurora's forest look from Sleeping Beauty (1959): a cream long-sleeve blouse, a laced dark bodice, a long brown skirt, a black headband, golden hair and a flower basket.",
    h1Title: "Briar Rose Cosplay Guide (Sleeping Beauty)",
    excerpt: "Briar Rose is a cream long-sleeve blouse, a dark laced bodice, a long brown skirt, a black headband in long golden hair and a basket for gathering berries.",
    intro: [
      "Briar Rose is Aurora in hiding, raised in the forest cottage by the three good fairies: a cream long-sleeve blouse, a dark laced bodice, a long brown skirt, a black headband in long golden hair, and a basket for gathering berries.",
      "It's a softer, more practical alternative to the ball gown, and it's lovely for photos outdoors. This guide covers each piece.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$150" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Black headband with golden hair and bodice" },
    ],
    items: [
      { name: "Tan long-sleeve shirt", url: search("cream peasant blouse long sleeve"), note: "Cream blouse." },
      { name: "Brown cargo skirt", url: search("long brown skirt"), note: "Long, full skirt." },
      { name: "Underbust corset belt", url: search("black underbust corset belt lace up"), note: "The laced bodice." },
      { name: "Purple snood", url: search("hair snood"), note: "Optional." },
      { name: "Briar Rose wig", url: search("briar rose wig golden long"), note: "Long golden waves." },
      { name: "Black headband", url: search("black headband"), note: "Her signature." },
      { name: "Slippers", url: search("ballet flats brown"), note: "Flat." },
      { name: "Flower basket", url: search("wicker flower basket"), note: "For the berries." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Blouse, skirt, laced bodice, shoes, wig with headband, basket."] }],
    about: ["Briar Rose is the name Princess Aurora grows up with in Disney's Sleeping Beauty (1959), voiced by Mary Costa. She meets Prince Phillip in the forest singing \"Once Upon a Dream\"."],
    faqs: [
      { question: "Is Briar Rose the same as Aurora?", answer: "Yes, it's the name Aurora uses while hidden in the forest." },
      { question: "Who is her prince?", answer: "Prince Phillip (guide on the site)." },
    ],
    sections: [DISNEY_TIPS, { heading: "Sleeping Beauty group", placement: "end", bullets: ["Prince Phillip and Princess Aurora (guides on the site).", "Flora, Fauna and Merryweather."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "prince-phillip-cosplay": {
    characterName: "Prince Phillip",
    updated: U,
    seoTitle: "Prince Phillip Costume: Red Cape, Feathered Hat, Tunic & Boots",
    metaDescription: "Prince Phillip cosplay from Sleeping Beauty: a red cape, a feathered cap, a grey tunic over a dark shirt, a belt, trousers and tall boots. Pair with Briar Rose or Aurora.",
    h1Title: "Prince Phillip Costume Guide (Sleeping Beauty)",
    excerpt: "Prince Phillip is a short red cape, a feathered cap, a grey tunic over a dark shirt, a belt, dark trousers and tall boots.",
    intro: [
      "Prince Phillip is the classic Disney hero: a short red cape, a feathered cap, a grey tunic over a dark shirt, a belt, dark trousers and tall boots, with a sword and shield for the dragon fight.",
      "It's the ideal partner costume for Briar Rose or Aurora. This guide covers each piece.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$160" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Red cape with a feathered hat" },
    ],
    items: [
      { name: "Hat with feather", url: search("medieval hat with feather"), note: "Feathered cap." },
      { name: "Black shirt", url: search("black long sleeve shirt men"), note: "Under the tunic." },
      { name: "Gray top", url: search("grey tunic men"), note: "The tunic." },
      { name: "Red capelet", url: search("red capelet short cape"), note: "Short red cape." },
      { name: "Phillip pants", url: search("dark pants men"), note: "Fitted." },
      { name: "Phillip belt", url: search("brown leather belt men"), note: "Over the tunic." },
      { name: "Phillip boots", url: search("tall boots men"), note: "Tall." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Shirt, tunic, trousers, belt, boots, cape, hat."] }],
    about: ["Prince Phillip is the hero of Disney's Sleeping Beauty (1959), voiced by Bill Shirley. He fights Maleficent with the Sword of Truth and the Shield of Virtue, riding his horse Samson."],
    faqs: [{ question: "What's Prince Phillip's horse called?", answer: "Samson." }],
    sections: [DISNEY_TIPS, { heading: "Sleeping Beauty group", placement: "end", bullets: ["Briar Rose and Princess Aurora (guides on the site).", "Maleficent."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "queen-miranda-costume": {
    characterName: "Queen Miranda",
    updated: U,
    seoTitle: "Queen Miranda Costume (Sofia the First): Pink Gown, Crown & Red Bow",
    metaDescription: "Queen Miranda costume from Sofia the First: a pink royal gown over a hoop petticoat, a gold crown, a red velvet bow, a necklace and pink flats. Mother-daughter costume ideas.",
    h1Title: "Queen Miranda Costume Guide (Sofia the First)",
    excerpt: "Queen Miranda is a pink royal gown over a hoop petticoat, a gold crown, a red velvet bow, a necklace and pink flats.",
    intro: [
      "Queen Miranda is Sofia's warm, down-to-earth mother: a pink royal gown over a hoop petticoat, a gold crown, a red velvet bow, a necklace and pink flats.",
      "It's the perfect mother-daughter costume with a little Sofia. This guide lists the pieces.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$160" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Pink gown with a gold crown" },
    ],
    items: [
      { name: "Pink renaissance gown", url: search("pink renaissance gown"), note: "Full and royal." },
      { name: "Hoop skirt petticoat", url: search("hoop skirt petticoat"), note: "For volume." },
      { name: "Giant red velvet bow", url: search("red velvet bow"), note: "Detail." },
      { name: "Necklace", url: search("gold necklace women"), note: "Simple." },
      { name: "Gold renaissance crown", url: search("gold crown women"), note: "Gold." },
      { name: "Pink flats", url: search("pink flats women"), note: "Comfortable." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Petticoat, gown, bow, necklace, crown, flats."] }],
    about: ["Queen Miranda is Sofia's mother in Disney Junior's Sofia the First (2012–2018), voiced by Sara Ramirez. A village shoemaker, she married King Roland II."],
    faqs: [{ question: "Who voices Queen Miranda?", answer: "Sara Ramirez." }],
    sections: [DISNEY_TIPS, { heading: "Royal family group", placement: "end", bullets: ["Sofia, King Roland, Amber and James.", "Elena of Avalor for a crossover (guide on the site)."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "gretchen-grundler-cosplay": {
    characterName: "Gretchen Grundler",
    updated: U,
    seoTitle: "Gretchen Grundler Costume (Recess): Glasses, Blue Dress & Pom Hair Ties",
    metaDescription: "Gretchen Grundler cosplay from Disney's Recess: a blue sleeveless dress over a white blouse, a pink bow belt, round glasses, pink socks, brown oxfords, pom hair ties and buck teeth.",
    h1Title: "Gretchen Grundler Costume Guide (Recess)",
    excerpt: "Gretchen is a blue sleeveless dress over a white blouse, a pink bow belt, round glasses, pink socks, brown oxfords, pom hair ties and buck teeth.",
    intro: [
      "Gretchen Grundler is the genius of the Recess gang: a blue sleeveless dress over a white blouse, a pink bow at the waist, big round glasses, pink socks, brown oxfords, red hair with pom ties, and buck teeth.",
      "It's a fun throwback costume that's great in a Recess group. This guide lists every piece.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$110" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Round glasses and pom hair ties" },
    ],
    items: [
      { name: "Blue sleeveless dress", url: search("blue sleeveless dress"), note: "Over the blouse." },
      { name: "White blouse", url: search("white blouse"), note: "Under the dress." },
      { name: "Pink bow belt", url: search("pink bow belt"), note: "At the waist." },
      { name: "Round face glasses", url: search("round glasses"), note: "Big frames." },
      { name: "Pink socks", url: search("pink socks"), note: "Pulled up." },
      { name: "Brown oxford", url: search("brown oxford shoes"), note: "School shoes." },
      { name: "Fake buck teeth", url: search("fake buck teeth"), note: "Optional." },
      { name: "Pom hair ties", url: search("pom pom hair ties"), note: "For bunches." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Blouse, dress, belt, socks, oxfords, glasses, hair ties."] }],
    about: ["Gretchen Grundler is the science genius of Disney's Recess (1997–2001), voiced by Ashley Johnson."],
    faqs: [{ question: "Who voiced Gretchen?", answer: "Ashley Johnson." }],
    sections: [{ heading: "Recess group", placement: "end", bullets: ["T.J. Detweiler and Spinelli (guides on the site).", "Vince, Mikey and Gus."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "be-our-guest-costumes": {
    characterName: "Be Our Guest",
    updated: U,
    seoTitle: "Be Our Guest Costume: Yellow Tutu Dress, Tiara & Gloves (Dance & Kids)",
    metaDescription: "A Be Our Guest costume inspired by Beauty and the Beast: a yellow tutu dress, a rhinestone tiara, white leggings, yellow satin gloves and ankle-strap flats. Perfect for dance recitals and kids.",
    h1Title: "Be Our Guest Costume Guide (Beauty and the Beast)",
    excerpt: "A Be Our Guest costume is a yellow tutu dress with a rhinestone tiara, white leggings, yellow satin gloves and ankle-strap flats: Belle-gold and made for dancing.",
    intro: [
      "\"Be Our Guest\" is Beauty and the Beast's showstopper, and this Belle-inspired look is built for recitals and parties: a yellow tutu dress, a rhinestone tiara, white leggings, yellow satin gloves and ankle-strap flats.",
      "It moves well, looks golden under stage lights and is easy for kids. This guide lists the pieces and dance tips.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$100" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Golden yellow tutu and tiara" },
    ],
    items: [
      { name: "Yellow tutu dress", url: search("yellow tutu dress girls"), note: "Belle gold." },
      { name: "Rhinestone mini tiara", url: search("rhinestone mini tiara"), note: "Sparkle." },
      { name: "White leggings", url: search("white leggings girls"), note: "Under the tutu." },
      { name: "Yellow satin gloves", url: search("yellow satin gloves"), note: "Elegant." },
      { name: "Ankle strap flats shoes", url: search("ankle strap flats"), note: "Secure for dancing." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Leggings, tutu dress, gloves, flats, tiara."] }],
    about: ["\"Be Our Guest\" is the dinner song from Disney's Beauty and the Beast (1991), led by Lumière for Belle."],
    faqs: [{ question: "Who sings Be Our Guest?", answer: "Lumière, with the castle's enchanted objects, for Belle." }],
    sections: [DISNEY_TIPS, { heading: "Beauty and the Beast group", placement: "end", bullets: ["Lumière, Cogsworth, Mrs Potts and Chip.", "The Beast."] }],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "alice-in-wonderland-dance-costume": {
    characterName: "Alice",
    updated: U,
    seoTitle: "Alice in Wonderland Dance Costume: Blue Puff-Sleeve Dress, Apron & Bow",
    metaDescription: "Alice in Wonderland dance costume: a blue puff-sleeve dress, a white apron, a black bow headband, white socks and black shoes. Recital-ready tips and Wonderland group ideas.",
    h1Title: "Alice in Wonderland Dance Costume Guide",
    excerpt: "Alice is a blue puff-sleeve dress, a white apron, a black bow headband, white socks and black Mary Jane shoes.",
    intro: [
      "Alice's look from Disney's 1951 film is one of the most recognisable costumes ever: a blue puff-sleeve dress, a white apron, a black bow headband in blonde hair, white socks and black Mary Janes.",
      "It's simple, light and perfect for dance recitals. This guide covers the pieces and staying secure on stage.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$100" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Blue dress, white apron and black bow" },
    ],
    items: [
      { name: "Puff sleeve dress", url: search("blue puff sleeve dress"), note: "Light blue." },
      { name: "Black bow headband", url: search("black bow headband"), note: "Signature." },
      { name: "White waist apron", url: search("white waist apron"), note: "Over the dress." },
      { name: "White long socks", url: search("white knee socks"), note: "Pulled up." },
      { name: "Alice black shoes", url: search("black mary jane shoes"), note: "Mary Janes." },
    ],
    dressingGuide: [{ itemName: "Outfit", steps: ["Dress, apron, socks, shoes, headband."] }],
    about: ["Alice is the curious heroine of Disney's Alice in Wonderland (1951), based on Lewis Carroll's 1865 book."],
    faqs: [{ question: "What colour is Alice's dress?", answer: "Light blue, with a white apron." }],
    sections: [DISNEY_TIPS, { heading: "Wonderland group", placement: "end", bullets: ["The Mad Hatter, White Rabbit, Cheshire Cat and Queen of Hearts."] }],
  },
};
