// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 7 (Dec 2026): Gaming
// Item names line up with the original exact products on each page.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-02";

export const guidesBatch7: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "princess-zelda-dress": {
    characterName: "Princess Zelda",
    updated: U,
    seoTitle: "Princess Zelda Dress: Twilight Princess Gown, Wig, Ears & Sandals",
    metaDescription: "Princess Zelda's royal look: the Twilight Princess gown with the Triforce, long wig, elf ears and lace-up sandals, plus the Breath of the Wild alternative.",
    h1Title: "Princess Zelda Dress & Costume Guide",
    excerpt: "Zelda's royal look is a white and purple gown with the Triforce, a gold tiara, long hair framed by side braids, pointed elf ears and sandals.",
    intro: [
      "Princess Zelda's most recognised costume is the royal gown from Twilight Princess: a long white dress with purple and gold panels, the Triforce emblem, gold shoulder and hip details, a tiara, long brown hair with braided side sections and pointed elf ears. Get the Triforce and the ears right and everyone knows who you are.",
      "If you'd rather be comfortable, Breath of the Wild Zelda in her blue Hylian tunic is a great alternative. This guide compares her looks, covers wig and ears, and suggests a Hyrule group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$80–$200" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Royal gown with the Triforce and elf ears" },
    ],
    items: [
      { name: "Princess Zelda cosplay dress", url: search("princess zelda cosplay dress twilight princess"), note: "Fastest complete option: gown, panels and the Triforce." },
      { name: "Princess Zelda wig", url: search("princess zelda wig"), note: "Long brown for Twilight Princess, blonde for other games." },
      { name: "Elf ears", url: search("elf ears prosthetic"), note: "Match your skin tone; blend the edge with foundation." },
      { name: "Gladiator lace-up sandals", url: search("gladiator lace up sandals women"), note: "Mostly hidden by the gown." },
      { name: "Zelda master Twilight Princess accessories", url: search("zelda twilight princess tiara"), note: "A gold tiara with a red jewel." },
    ],
    dressingGuide: [
      { itemName: "Gown", steps: ["Dress on, panels straightened so the Triforce sits centred."] },
      { itemName: "Hair and ears", steps: ["Wig, with the side sections braided or wrapped.", "Ears on, then the tiara."] },
    ],
    about: [
      "Princess Zelda is the princess of Hyrule in Nintendo's The Legend of Zelda series. She carries the Triforce of Wisdom and appears in a new form in almost every game, often in disguise: as Sheik in Ocarina of Time and as Tetra in The Wind Waker.",
      "Zelda is the princess; Link is the hero.",
    ],
    faqs: [
      { question: "Which Triforce does Zelda have?", answer: "The Triforce of Wisdom." },
      { question: "What is Zelda's easiest costume?", answer: "Breath of the Wild Zelda: a blue tunic, brown trousers, boots, a belt, blonde hair and elf ears." },
    ],
    sections: [
      {
        heading: "Which Zelda?",
        placement: "top",
        table: {
          head: ["Game", "Look", "Difficulty"],
          rows: [
            ["Twilight Princess", "White and purple royal gown, Triforce, tiara, brown hair", "Moderate"],
            ["Breath of the Wild", "Blue Hylian tunic, brown trousers, boots, blonde hair", "Easy"],
            ["Tears of the Kingdom", "Royal or explorer outfits, short blonde hair", "Easy to moderate"],
            ["Ocarina of Time", "Pink and white gown with a tiara, or Sheik's blue bodysuit", "Moderate"],
          ],
        },
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Link, matched to the same game.", "Ganondorf, for the villain.", "Midna, for Twilight Princess fans.", "Impa or a Korok for a bigger group."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "ahri-costume": {
    characterName: "Ahri",
    updated: U,
    seoTitle: "Ahri Costume: K/DA Popstar, Classic Fox & Nine Tails Explained",
    metaDescription: "League of Legends' Ahri: the K/DA popstar outfit or classic look, her wig, fox ears, nine tails and heels, with tips for making the tails stand up.",
    h1Title: "Ahri Costume Guide (League of Legends)",
    excerpt: "Ahri is fox ears, a long wig and nine fluffy tails, worn with either her K/DA popstar outfit or her classic look, plus heeled shoes.",
    intro: [
      "Ahri is a nine-tailed fox: fox ears, a long wig and, above all, nine fluffy tails. Those tails are what people recognise, whichever outfit you choose. The most popular version is K/DA Ahri, the popstar from League of Legends' virtual girl group, followed by her classic red-and-white look.",
      "This guide compares her skins, shows how to make the tails stand up without wire digging in, covers the wig, and suggests the K/DA group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate (the tails)" },
      { label: "Rough budget", value: "$80–$200" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Fox ears and nine tails" },
    ],
    items: [
      { name: "KDA Ahri outfit", url: search("kda ahri cosplay costume"), note: "The popstar look: fitted top, jacket and skirt." },
      { name: "Popstar Ahri costume", url: search("popstar ahri costume"), note: "An alternative K/DA set." },
      { name: "Ahri wig", url: search("ahri wig"), note: "Long, with fox ears attached or separate." },
      { name: "Ahri tails", url: search("ahri tails cosplay nine"), note: "Nine fluffy tails on a waist harness." },
      { name: "Dark purple heeled shoes", url: search("dark purple heels women"), note: "Block heels are easier for a long night." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Outfit on, then shoes."] },
      { itemName: "Tails", steps: ["Harness at the waist, under the jacket hem.", "Fan the tails out evenly."] },
      { itemName: "Wig and ears", steps: ["Wig, ears pinned securely."] },
    ],
    about: [
      "Ahri is a vastaya champion in League of Legends, a fox-like mage who charms her enemies. She is one of the game's most popular champions and the lead of K/DA, Riot's virtual pop group introduced in 2018 with 'POP/STARS'.",
      "Her design draws on the nine-tailed fox of East Asian folklore (the gumiho in Korean tradition).",
    ],
    faqs: [
      { question: "How many tails does Ahri have?", answer: "Nine." },
      { question: "Who is in K/DA?", answer: "Ahri, Akali, Evelynn and Kai'Sa, with Seraphine joining for the 2020 album." },
    ],
    sections: [
      {
        heading: "Pick your Ahri",
        placement: "top",
        table: {
          head: ["Skin", "Look"],
          rows: [
            ["Classic", "Red and white outfit, fox ears, nine tails"],
            ["K/DA", "Pop-star outfit, sleek styling"],
            ["Spirit Blossom", "Pink and white with cherry blossom details"],
            ["Star Guardian", "Magical-girl outfit with stars"],
          ],
        },
      },
      {
        heading: "Making the tails stand up",
        bullets: [
          "Choose tails with a light internal wire or foam core.",
          "Mount them on a wide waist harness so the weight spreads.",
          "Pad the harness where it meets your back.",
          "Fan them so they look full from the front.",
        ],
      },
      {
        heading: "K/DA group",
        placement: "end",
        bullets: ["Akali: cap, mask and jacket (guide on the site).", "Evelynn: purple and silver glamour.", "Kai'Sa: a sleek bodysuit with purple accents.", "Seraphine, for the 2020 line-up."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "akali-cosplay": {
    characterName: "Akali",
    updated: U,
    seoTitle: "Akali Cosplay (K/DA & League): Cap, Mask, Wig & Weapons",
    metaDescription: "Akali from League of Legends and K/DA: costume set, cap, face mask, wig, kama and kunai props and high-cut black shoes, with tips for the K/DA street look.",
    h1Title: "Akali Cosplay Guide (League of Legends & K/DA)",
    excerpt: "Akali is a cap, a face mask, a high ponytail, a streetwear outfit and her kama and kunai.",
    intro: [
      "Akali is a cap, a face mask and attitude. Her K/DA look, from League of Legends' pop group, is streetwear with a cap pulled low, a mask over the nose and mouth, a long high ponytail, and her weapons: a curved kama and kunai. The cap-and-mask silhouette is what fans spot first.",
      "This guide covers her versions, the weapons and convention rules, the wig, and the K/DA group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$70–$170" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Cap and face mask" },
    ],
    items: [
      { name: "Akali costume set", url: search("akali kda cosplay costume set"), note: "Fastest complete option." },
      { name: "Akali cap", url: search("akali cap"), note: "Worn low." },
      { name: "Akali mask", url: search("akali mask"), note: "Covers nose and mouth." },
      { name: "Akali wig", url: search("akali wig ponytail"), note: "Dark, long high ponytail." },
      { name: "Akali weapons prop", url: search("akali kama kunai prop"), note: "Foam kama and kunai." },
      { name: "High-cut black shoes", url: search("black high top sneakers"), note: "Chunky high-tops." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Costume set, shoes."] },
      { itemName: "Head", steps: ["Wig with the ponytail high, cap over it, mask on."] },
      { itemName: "Props", steps: ["Kama in hand, kunai on the belt."] },
    ],
    about: [
      "Akali is a ninja champion in League of Legends and the rapper of K/DA, Riot's virtual pop group. Her 2018 rework gave her the masked streetwear look that the K/DA skin builds on.",
      "She left the Kinkou Order to fight in her own way.",
    ],
    faqs: [
      { question: "What weapons does Akali use?", answer: "A kama (a curved blade) and kunai (throwing knives)." },
      { question: "Is Akali in K/DA?", answer: "Yes, she's the group's rapper." },
    ],
    sections: [
      {
        heading: "K/DA or classic Akali?",
        placement: "top",
        table: {
          head: ["Look", "Key pieces"],
          rows: [
            ["K/DA POP/STARS", "Cap, mask, jacket, high ponytail, spray-paint effects"],
            ["K/DA ALL OUT", "Updated streetwear with brighter accents"],
            ["Classic (reworked)", "Dark ninja clothing, mask, kama"],
          ],
        },
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Ahri, Evelynn and Kai'Sa for K/DA.", "Shen and Kennen from the Kinkou Order."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "sombra-costume-cosplay": {
    characterName: "Sombra",
    updated: U,
    seoTitle: "Sombra Costume (Overwatch): Purple Undercut, Bodysuit, Jacket & Gun",
    metaDescription: "Overwatch hacker Sombra: purple undercut wig, bodysuit, cropped jacket, boots and her machine pistol, with makeup tips for the cybernetic lines.",
    h1Title: "Sombra Costume Guide (Overwatch)",
    excerpt: "Sombra is a purple undercut, a dark bodysuit with glowing purple accents, a cropped jacket, boots and her machine pistol.",
    intro: [
      "Sombra, Overwatch's hacker, is a purple undercut (long on one side, shaved on the other with glowing cybernetic lines), a dark bodysuit with purple accents, a cropped jacket, boots and a machine pistol. The hair is the giveaway.",
      "This guide covers the wig, drawing the implant lines, purple glow details and the Talon group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$80–$180" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Purple undercut" },
    ],
    items: [
      { name: "Sombra bodysuit", url: search("sombra bodysuit cosplay"), note: "Dark with purple details." },
      { name: "Sombra jacket", url: search("sombra jacket cosplay"), note: "Cropped." },
      { name: "Sombra purple wig", url: search("sombra wig purple undercut"), note: "Long on one side, short on the other." },
      { name: "Toy gun", url: search("toy gun purple prop"), note: "Her machine pistol; obvious toys only." },
      { name: "Sombra boots", url: search("sombra boots"), note: "Black." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Bodysuit, jacket, boots."] },
      { itemName: "Hair and face", steps: ["Wig with the shaved side out.", "Draw thin glowing purple lines from the temple down the shaved side with UV or metallic liner.", "Dark purple lipstick."] },
    ],
    about: [
      "Sombra is a Mexican hacker who works with, and against, the organisation Talon in Overwatch. She can hack enemies, turn invisible and translocate.",
      "Her catchphrase is 'Boop!'",
    ],
    faqs: [
      { question: "What are Sombra's abilities?", answer: "Hack, Translocator and Stealth, with EMP as her ultimate." },
    ],
    sections: [
      {
        heading: "Glow details",
        placement: "top",
        bullets: ["Purple LED strips sewn along the jacket's seams.", "UV-reactive liner for the implant lines.", "Purple hologram-style props: a printed 'hacking' screen."],
      },
      {
        heading: "Talon group",
        placement: "end",
        bullets: ["Reaper (guide on the site).", "Widowmaker: purple-blue skin and a long ponytail.", "Moira: a long coat and red and blue energy hands.", "Doomfist for the leader."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "reaper-cosplay": {
    characterName: "Reaper",
    updated: U,
    seoTitle: "Reaper Cosplay (Overwatch): Black Hooded Coat, Skull Mask & Shotguns",
    metaDescription: "Overwatch's Reaper: black hooded coat or cape, white skull-like mask, black athletic shirt, compression pants, boots and the twin Hellfire Shotguns.",
    h1Title: "Reaper Cosplay Guide (Overwatch)",
    excerpt: "Reaper is a black hooded coat, a white skull-like mask, black layers, boots and two shotguns.",
    intro: [
      "Reaper is a black hooded coat, a pale skull-like mask under the hood, black armor and layers underneath, boots and two Hellfire Shotguns. The mask in a dark hood does almost everything, which makes Reaper an easy, dramatic costume.",
      "This guide covers the mask, the coat, prop guidance and the Talon and Blackwatch groups.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$60–$140" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Skull mask under a black hood" },
    ],
    items: [
      { name: "Black hooded cape", url: search("black hooded cape long"), note: "Or a long black hooded coat." },
      { name: "Reaper costume props", url: search("reaper overwatch mask shotguns"), note: "Mask and shotgun props." },
      { name: "Black athletic shirt", url: search("black athletic shirt long sleeve"), note: "Base layer." },
      { name: "Men's compression pants", url: search("black compression pants men"), note: "Under black trousers." },
      { name: "Reaper shoes", url: search("black combat boots men"), note: "Black, heavy boots." },
    ],
    dressingGuide: [
      { itemName: "Layers", steps: ["Shirt, pants, boots, black gloves."] },
      { itemName: "Coat and mask", steps: ["Cape or coat with the hood up.", "Mask under the hood."] },
    ],
    about: [
      "Reaper, Gabriel Reyes, was once the commander of Blackwatch, Overwatch's covert unit, and a friend of Soldier: 76. Now he works with Talon, and his ultimate is 'Death Blossom'.",
    ],
    faqs: [
      { question: "Who is Reaper?", answer: "Gabriel Reyes, former Blackwatch commander, now a mercenary with Talon." },
      { question: "What does Reaper say during his ultimate?", answer: "'Die! Die! Die!'" },
    ],
    sections: [
      {
        heading: "Prop shotgun guidance",
        placement: "top",
        paragraphs: ["Choose obviously fake, lightweight foam or plastic shotguns, and check event prop rules. Many conventions inspect props at the door."],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Soldier: 76, his old friend and rival.", "Sombra and Widowmaker from Talon.", "Tracer as the hero."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "soldier-76-costume": {
    characterName: "Soldier: 76",
    updated: U,
    seoTitle: "Soldier: 76 Costume (Overwatch): 76 Jacket, Red Visor & Pulse Rifle",
    metaDescription: "Overwatch's Soldier: 76: blue jacket with 76 on the back, joggers, holster, shin guards, red gloves, neck cover, red visor glasses, white wig and his rifle.",
    h1Title: "Soldier: 76 Costume Guide (Overwatch)",
    excerpt: "Soldier: 76 is a blue jacket with a big 76 on the back, a red visor, a face cover, white hair, red gloves and a pulse rifle.",
    intro: [
      "Soldier: 76 is a blue tactical jacket with a big white '76' on the back, dark joggers, shin guards, red gloves, a face cover, a red visor and short white hair, carrying his Heavy Pulse Rifle. The jacket's '76' and the red visor are the two things that make it him.",
      "This guide covers the jacket, the visor, the rifle and the Overwatch group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$160" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "'76' jacket and red visor" },
    ],
    items: [
      { name: "Soldier 76 jacket", url: search("soldier 76 jacket"), note: "Blue with the white 76 on the back." },
      { name: "Jogger pants", url: search("black jogger pants men"), note: "Dark." },
      { name: "Holster", url: search("drop leg holster black"), note: "On the thigh." },
      { name: "Shin guard", url: search("shin guards black"), note: "Over the joggers." },
      { name: "Red gloves", url: search("red gloves men"), note: "Red." },
      { name: "Neck and face cover", url: search("black neck gaiter face cover"), note: "Over the lower face." },
      { name: "Cyclops glasses", url: search("cyclops visor glasses red"), note: "Red visor." },
      { name: "White wig", url: search("short white wig men"), note: "Short, slightly spiky." },
      { name: "Signature gun", url: search("soldier 76 rifle prop"), note: "His Heavy Pulse Rifle; foam or plastic." },
      { name: "Dark sneakers", url: search("black sneakers men"), note: "Black." },
    ],
    dressingGuide: [
      { itemName: "Clothes", steps: ["Joggers, sneakers, shin guards, holster.", "Jacket, gloves."] },
      { itemName: "Head", steps: ["White wig, face cover, red visor."] },
    ],
    about: [
      "Soldier: 76, Jack Morrison, was Overwatch's strike commander before he was thought dead. He returns as a vigilante. He uses a Heavy Pulse Rifle, helix rockets and a biotic field that heals nearby allies.",
    ],
    faqs: [
      { question: "Who is Soldier: 76?", answer: "Jack Morrison, former strike commander of Overwatch." },
      { question: "What is Soldier: 76's ultimate?", answer: "Tactical Visor, which locks his aim onto enemies." },
    ],
    sections: [
      {
        heading: "Making the 76 jacket",
        placement: "top",
        bullets: ["Start with a blue zip jacket.", "Cut '76' from white iron-on vinyl and iron it onto the back.", "Add red and white trim strips on the sleeves."],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Reaper, his old friend.", "Ana: a blue coat, an eye patch and a rifle.", "Tracer, Mercy and the rest of Overwatch."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "mccree-costume": {
    characterName: "Cassidy (McCree)",
    updated: U,
    seoTitle: "Cassidy (McCree) Costume: Hat, Serape, Robot Arm & Revolver",
    metaDescription: "Overwatch's Cassidy (formerly McCree): cowboy hat, red serape, brown shirt, chest plate, chaps, robotic left arm, revolver, belt buckle, spurs and a cigar.",
    h1Title: "Cassidy (McCree) Costume Guide (Overwatch)",
    excerpt: "Cassidy is a cowboy hat, a red serape, a brown shirt, a chest plate, leather chaps, a robotic left arm, a revolver, spurs and a cigar.",
    intro: [
      "Cassidy, the cowboy formerly known as McCree, is a wide-brimmed cowboy hat, a red serape over one shoulder, a brown shirt under a gold-trimmed chest plate, leather chaps, a robotic left arm, a revolver called Peacekeeper, spurred boots and a cigar. The hat and serape do most of the work.",
      "This guide covers the robotic arm, the serape, the props, and why his name changed.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$100–$230" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Cowboy hat and red serape" },
    ],
    items: [
      { name: "Tejada hat", url: search("cowboy hat brown wide brim"), note: "Brown, wide brim." },
      { name: "Red wrap shawl flannel scarf", url: search("red serape shawl"), note: "Draped over one shoulder." },
      { name: "Brown shirt", url: search("brown button shirt men"), note: "Long-sleeve." },
      { name: "Gold breast plate armor", url: search("gold breast plate armor costume"), note: "Over the shirt." },
      { name: "Brown leather chaps", url: search("brown leather chaps"), note: "Over brown pants." },
      { name: "Brown pants", url: search("brown pants men"), note: "Under the chaps." },
      { name: "Robotic latex hand gloves", url: search("robot hand glove costume"), note: "For his cybernetic left arm." },
      { name: "Belt and gun holster", url: search("western belt holster"), note: "With a big buckle." },
      { name: "Fake revolver", url: search("toy revolver prop orange tip"), note: "Obvious toy only." },
      { name: "Boot spurs and cowboy boots", url: search("cowboy boots spurs"), note: "Brown boots with spurs." },
      { name: "Puff cigar", url: search("fake cigar prop"), note: "Unlit prop." },
    ],
    dressingGuide: [
      { itemName: "Clothes", steps: ["Shirt, pants, chaps, boots with spurs."] },
      { itemName: "Armor and gear", steps: ["Chest plate, belt with holster, robot glove on the left hand."] },
      { itemName: "Finish", steps: ["Serape over the shoulder, hat, cigar."] },
    ],
    about: [
      "Cole Cassidy is a former Blackwatch agent turned bounty hunter in Overwatch. Originally named Jesse McCree, he was renamed Cole Cassidy in 2021.",
      "His ultimate, Deadeye, comes with the line 'It's high noon.'",
    ],
    faqs: [
      { question: "Why was McCree renamed Cassidy?", answer: "Blizzard renamed the character in 2021, moving away from the name of a former developer." },
      { question: "What does Cassidy say during his ultimate?", answer: "'It's high noon.'" },
    ],
    sections: [
      {
        heading: "The robotic arm",
        placement: "top",
        bullets: ["A robot-hand glove on the left hand.", "Silver or grey arm sleeve to the elbow.", "Add a few painted panel lines with silver marker."],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Ashe: a white hat and a rifle, his old partner.", "Reaper, his former Blackwatch commander.", "Genji, the other Blackwatch recruit."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "cal-kestis-cosplay": {
    characterName: "Cal Kestis",
    updated: U,
    seoTitle: "Cal Kestis Cosplay (Star Wars Jedi): Vest, Shirt, Lightsaber & BD-1",
    metaDescription: "Cal Kestis from Star Wars Jedi: Fallen Order and Survivor: shirt, vest, cargo pants, pouch belt, gloves, boots, his lightsaber and a BD-1 droid on your shoulder.",
    h1Title: "Cal Kestis Cosplay Guide (Star Wars Jedi)",
    excerpt: "Cal is a shirt under a padded vest, cargo pants, a pouch belt, gloves, boots, a lightsaber and BD-1 on his shoulder.",
    intro: [
      "Cal Kestis, from Star Wars Jedi: Fallen Order and Survivor, is a long-sleeve shirt under a padded vest, cargo pants, a pouch belt, black gloves, boots, his lightsaber and red hair. Put BD-1, his little droid, on your shoulder and fans know you instantly.",
      "This guide covers the outfit, the lightsaber, BD-1 and the Mantis crew.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$80–$180" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "BD-1 on the shoulder and the lightsaber" },
    ],
    items: [
      { name: "Cal Kestis shirt", url: search("cal kestis shirt"), note: "Long-sleeve." },
      { name: "Cal Kestis vest", url: search("cal kestis vest"), note: "Padded." },
      { name: "Carhartt cargo pants", url: search("carhartt cargo pants"), note: "Earth tones." },
      { name: "Pouches belt", url: search("utility pouch belt"), note: "Brown or black." },
      { name: "Black leather gloves", url: search("black leather gloves men"), note: "Black." },
      { name: "Cal Kestis lightsaber", url: search("cal kestis lightsaber"), note: "Blue in Fallen Order; customisable later." },
      { name: "Cal Kestis boots", url: search("cal kestis boots"), note: "Brown or black." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Shirt, vest, cargo pants, boots, belt, gloves."] },
      { itemName: "Finish", steps: ["Lightsaber on the belt, BD-1 plush on the shoulder."] },
    ],
    about: [
      "Cal Kestis, played by Cameron Monaghan, is a former Jedi Padawan who survived Order 66 and hides as a scrapper on Bracca. He's the hero of Star Wars Jedi: Fallen Order (2019) and Star Wars Jedi: Survivor (2023).",
      "BD-1 is his droid companion, who rides on his shoulder.",
    ],
    faqs: [
      { question: "Who plays Cal Kestis?", answer: "Cameron Monaghan, through performance capture." },
      { question: "What colour is Cal's lightsaber?", answer: "Blue at the start of Fallen Order, but players can customise its colour later." },
    ],
    sections: [
      {
        heading: "Making BD-1",
        placement: "top",
        bullets: ["Buy a BD-1 plush or toy.", "Attach it to the shoulder with a hidden safety pin or a velcro strap.", "Angle it toward your face for photos."],
      },
      {
        heading: "The Mantis crew",
        placement: "end",
        bullets: ["Cere Junda: a Jedi tunic and short dark hair.", "Merrin: a Nightsister with pale makeup.", "Greez: a four-armed pilot.", "The Second Sister: an Inquisitor helmet and red lightsaber."],
      },
    ],
  },
};
