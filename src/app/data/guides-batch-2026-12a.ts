// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 6 (Dec 2026): Marvel & DC
// Each guide is built around the original exact products on the page; item
// names line up with them so mergeExactLinks attaches the /dp/ links.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-02";

export const guidesBatch6: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "captain-america-costume": {
    characterName: "Captain America",
    updated: U,
    seoTitle: "Captain America Costume: WWII, Avengers & Stealth Suits Compared",
    metaDescription: "Build Steve Rogers's Captain America from real gear: star compression shirt, brown leather jacket, tactical pants, pouch belt, holsters, helmet and a metal shield.",
    h1Title: "Captain America Costume Guide (Steve Rogers)",
    excerpt: "Steve Rogers's suit is a star-chest navy top, brown leather straps and pouches, tactical pants, brown boots, the winged A helmet and the round shield.",
    intro: [
      "Captain America is a navy top with the white star on the chest and red-and-white stripes at the waist, worn under brown leather: a jacket or harness, a pouch belt and holsters, with tactical pants, brown combat boots, gloves, the helmet with the white A and, above all, the round red, white and blue shield. The shield is the piece everyone looks at, so it is where to spend.",
      "Building Cap from real gear rather than a printed suit looks far more like the films, especially the World War II version from The First Avenger. This guide compares his suits, shows how to layer the leather so it reads as a uniform, explains what makes a good shield, and suggests who to bring.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$120–$260" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "The round shield and the star on the chest" },
    ],
    items: [
      { name: "Captain America compression shirt (star chest)", url: search("captain america compression shirt"), note: "The base layer: navy with a white star and the red-and-white striped band. Fitted is better than loose." },
      { name: "Brown leather jacket", url: search("brown leather jacket men vintage"), note: "For the WWII look. Short, fitted, worn open over the star." },
      { name: "Metal shield", url: search("captain america metal shield replica"), note: "The single most important piece. A full-size, concave metal or resin shield beats a flat plastic one every time." },
      { name: "Captain America helmet", url: search("captain america helmet ww2"), note: "Blue with the white A and small wings. Optional for indoor parties." },
      { name: "Police tactical pants", url: search("navy tactical pants men"), note: "Navy or dark blue, with cargo pockets." },
      { name: "Leather pouch belt", url: search("brown leather pouch belt"), note: "Brown, with two or three pouches at the front." },
      { name: "Leather gun holsters", url: search("brown leather shoulder holster costume"), note: "Brown shoulder or hip holsters complete the WWII harness. Keep them empty or use an obvious toy." },
      { name: "Driving gloves", url: search("brown leather driving gloves"), note: "Brown leather, short cuff." },
      { name: "Brown combat boots", url: search("brown combat boots men"), note: "Lace-up, mid-calf, with the trousers tucked in." },
    ],
    dressingGuide: [
      { itemName: "Base and trousers", steps: ["Compression shirt on, smoothed flat so the star sits centred.", "Tactical pants tucked into the boots."] },
      { itemName: "Leather", steps: ["Belt with pouches at the front.", "Holsters on, straps flat and symmetrical.", "Jacket over the top, open so the star shows."] },
      { itemName: "Finish", steps: ["Gloves, then helmet.", "Shield on the left arm or slung on your back between photos."] },
    ],
    about: [
      "Captain America, Steve Rogers, was created by Joe Simon and Jack Kirby in 1941. In the Marvel Cinematic Universe Chris Evans plays him from Captain America: The First Avenger (2011) to Avengers: Endgame (2019), where he finally lifts Mjölnir and passes the shield to Sam Wilson.",
      "His shield is made of vibranium, which is why it can stop almost anything and come back when thrown.",
    ],
    faqs: [
      { question: "Which Captain America suit is easiest?", answer: "The WWII look: a star compression shirt, a brown leather jacket, tactical pants and boots are all real clothing, and the shield does the rest." },
      { question: "What is Captain America's shield made of?", answer: "Vibranium, from Wakanda, in the MCU." },
      { question: "Who is Captain America after Endgame?", answer: "Sam Wilson, the former Falcon, takes the shield in The Falcon and the Winter Soldier and stars in Captain America: Brave New World (2025)." },
    ],
    sections: [
      {
        heading: "Which Captain America suit?",
        placement: "top",
        table: {
          head: ["Suit", "Film", "Defining details"],
          rows: [
            ["WWII combat", "The First Avenger (2011)", "Navy star top under brown leather, helmet with a white A, brown boots"],
            ["Avengers", "The Avengers (2012)", "Bright, glossy blue with white star, red stripes and a cowl"],
            ["Stealth", "The Winter Soldier (2014)", "Dark navy with a silver star, no red, tactical straps"],
            ["Endgame", "Avengers: Endgame (2019)", "Blue with a darker palette, red and white stripes, plus Mjölnir for the finale"],
            ["Sam Wilson", "The Falcon and the Winter Soldier", "White and blue with mechanical wings"],
          ],
        },
        paragraphs: ["Your original product list here is built for the WWII combat look, which is also the most convincing to build from real gear."],
      },
      {
        heading: "Choosing a shield that looks right",
        bullets: [
          "Size: about 24 inches across. Small shields look like toys in photos.",
          "Shape: slightly concave, not flat.",
          "Finish: metal or painted resin with crisp rings and a centred white star.",
          "Handles: an arm strap and a grip on the back so it sits on your forearm, plus a back strap for carrying.",
          "Weight: metal shields are heavy after a few hours; resin is easier to carry all night.",
        ],
      },
      {
        heading: "Making the leather read as a uniform",
        bullets: [
          "Keep every leather piece the same brown so it looks issued, not collected.",
          "Line up buckles and straps symmetrically.",
          "Scuff the boots and gloves slightly; this is a soldier's kit.",
          "Short, neat blond hair parted to the side.",
        ],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: [
          "Bucky Barnes: a dark jacket, a metal-look left arm and a red star.",
          "Peggy Carter: a blue skirt suit, red lips, victory rolls and a red hat.",
          "Sam Wilson as Falcon with wings.",
          "Red Skull: a red mask and a black uniform.",
          "The Avengers, matched to your chosen film.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "natasha-romanoff-costume-diy": {
    characterName: "Natasha Romanoff",
    updated: U,
    seoTitle: "Black Widow Costume (Natasha Romanoff): Suit, Hair & Widow's Bites",
    metaDescription: "Natasha Romanoff's Black Widow look by film: black tactical suit, utility belt with the red hourglass, leg holsters, gloves, boots and the right red hair for your era.",
    h1Title: "Black Widow Costume Guide (Natasha Romanoff, DIY)",
    excerpt: "Natasha is a fitted black tactical suit, a utility belt with the red hourglass, leg holsters, fingerless gloves, boots and red hair styled for the film you're copying.",
    intro: [
      "Black Widow is a fitted black tactical suit with a utility belt carrying the red hourglass, thigh holsters, fingerless gloves and black boots. What changes between films is the hair: long red curls, a short red bob, blonde ends or a braid. Matching the hair to one film is what makes your Natasha look intentional.",
      "This guide compares her looks across the MCU, explains the belt and Widow's Bite details, how to style each era's hair, and who to bring along.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$70–$170" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Black suit with the red hourglass belt" },
    ],
    items: [
      { name: "Natasha Endgame suit", url: search("black widow endgame suit costume"), note: "Fitted black tactical bodysuit. Size up if between sizes; there's little stretch at the shoulders." },
      { name: "Black Widow wig", url: search("black widow wig red"), note: "Pick the length and colour of your chosen film (see the table above)." },
      { name: "Black Widow utility belt", url: search("black widow utility belt hourglass"), note: "The red hourglass buckle is the logo. Make sure it's visible and centred." },
      { name: "Leg holsters", url: search("drop leg holster black"), note: "One or two, strapped mid-thigh." },
      { name: "Fingerless satin gloves", url: search("black fingerless gloves women"), note: "Black, short." },
      { name: "Natasha boots", url: search("black combat boots women"), note: "Black, lace-up, flat or low heel." },
      { name: "Dummy pistol", url: search("toy pistol black prop orange tip"), note: "Only where props are allowed; choose an obvious toy with an orange tip." },
    ],
    dressingGuide: [
      { itemName: "Suit and boots", steps: ["Suit on, zip checked.", "Boots, then the leg holsters fastened mid-thigh."] },
      { itemName: "Belt and gloves", steps: ["Utility belt with the hourglass centred.", "Fingerless gloves; add silver bracelets as Widow's Bites."] },
      { itemName: "Hair", steps: ["Wig cap, then the wig styled for your film."] },
    ],
    about: [
      "Natasha Romanoff, played by Scarlett Johansson, is a former Russian spy trained in the Red Room who joins S.H.I.E.L.D. and the Avengers. She appears from Iron Man 2 (2010) to Avengers: Endgame (2019), with her own film, Black Widow, in 2021.",
      "Her signature gadgets are the Widow's Bites, electrified wrist gauntlets, and twin batons.",
    ],
    faqs: [
      { question: "What colour is Black Widow's hair?", answer: "Red in most films, in different lengths. In Infinity War she's blonde, and in Endgame she has red roots with blonde ends." },
      { question: "What are Widow's Bites?", answer: "Wrist-mounted gauntlets that fire electric charges, her signature weapon." },
      { question: "Who plays Black Widow?", answer: "Scarlett Johansson." },
    ],
    sections: [
      {
        heading: "Natasha's hair, film by film",
        placement: "top",
        table: {
          head: ["Film", "Hair"],
          rows: [
            ["Iron Man 2 (2010)", "Long, voluminous red curls"],
            ["The Avengers (2012)", "Short, curly red bob"],
            ["The Winter Soldier (2014)", "Straight, chin-length red bob"],
            ["Age of Ultron (2015)", "Short, straight, darker red"],
            ["Civil War (2016)", "Straight red, shoulder length"],
            ["Infinity War (2018)", "Platinum blonde, shoulder length"],
            ["Endgame (2019)", "Red roots fading to blonde, often in a braid"],
            ["Black Widow (2021)", "Long red, straight or loosely waved"],
          ],
        },
      },
      {
        heading: "Small details that sell it",
        bullets: [
          "The hourglass: on the belt buckle, and in red. If yours is grey, paint it.",
          "Widow's Bites: chunky silver or black bracelets on both wrists.",
          "Batons: two short black rods with blue tape tips, holstered at the back.",
          "Makeup: neat brows, a soft smoky eye and a nude lip.",
        ],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: [
          "Yelena Belova, her sister, in the vest with lots of pockets.",
          "Hawkeye, for the Budapest story.",
          "Red Guardian and Melina for the Black Widow family.",
          "Taskmaster as the villain.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "yelena-belova-costume": {
    characterName: "Yelena Belova",
    updated: U,
    seoTitle: "Yelena Belova Costume: The Pocket Vest, White Suit & Blonde Braid",
    metaDescription: "Yelena Belova from Black Widow, Hawkeye and Thunderbolts*: the green-grey vest with all the pockets, white or black suit, tactical belt, holster, gloves and boots.",
    h1Title: "Yelena Belova Costume Guide (Black Widow & Thunderbolts*)",
    excerpt: "Yelena is a tactical suit under the green-grey vest she loves for its pockets, with a tactical belt, a drop-leg holster, fingerless gloves, boots and blonde hair.",
    intro: [
      "Yelena Belova is the vest. In Black Widow she's delighted by a green-grey tactical vest because it has so many pockets, and that vest, worn over a white or black Widow suit with a tactical belt, a drop-leg holster, fingerless gloves, boots and blonde hair tied back, is the look fans know.",
      "She's also one of the most comfortable Marvel costumes going. This guide covers the vest and suit, her looks across Black Widow, Hawkeye and Thunderbolts*, the hair, and the best group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$70–$150" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "The many-pocketed vest" },
    ],
    items: [
      { name: "Yelena white suit", url: search("yelena belova white suit costume"), note: "Fitted white Widow suit. A black tactical suit works for the Hawkeye or Thunderbolts* look." },
      { name: "Yelena Belova vest", url: search("yelena belova vest"), note: "The star piece. Green-grey with lots of pockets; the more the better." },
      { name: "Tactical belt gear", url: search("tactical belt black women"), note: "Black, with pouches." },
      { name: "Drop leg holster", url: search("drop leg holster black"), note: "One on the right thigh." },
      { name: "Fingerless combat gloves", url: search("fingerless combat gloves black"), note: "Black, padded knuckles." },
      { name: "Yelena Belova boots", url: search("black tactical boots women"), note: "Flat and practical." },
    ],
    dressingGuide: [
      { itemName: "Suit and vest", steps: ["Suit on, then the vest zipped.", "Fill a few pockets with something so they look used."] },
      { itemName: "Kit", steps: ["Belt, holster on the right thigh, gloves, boots."] },
      { itemName: "Hair", steps: ["Blonde hair pulled back in a low braid or ponytail, loose strands at the front."] },
    ],
    about: [
      "Yelena Belova, played by Florence Pugh, is Natasha Romanoff's 'sister' from the Red Room. She's introduced in Black Widow (2021), hunts Clint Barton in the Hawkeye series (2021) and leads the team in Thunderbolts* (2025).",
      "She is dry, funny and blunt, and her love of the pocket vest became a fan-favourite moment.",
    ],
    faqs: [
      { question: "Who plays Yelena Belova?", answer: "Florence Pugh." },
      { question: "Why does Yelena love her vest?", answer: "Because it has so many pockets, a running joke in Black Widow." },
      { question: "Is Yelena the new Black Widow?", answer: "She takes on the role after Natasha's death, appearing in Hawkeye and leading Thunderbolts*." },
    ],
    sections: [
      {
        heading: "Yelena's three looks",
        placement: "top",
        table: {
          head: ["Look", "Where", "Pieces"],
          rows: [
            ["Pocket vest", "Black Widow (2021)", "Green-grey vest over a tactical suit, belt, holster"],
            ["Widow suit", "Black Widow", "White or black fitted suit, gloves, blonde braid"],
            ["Thunderbolts*", "Thunderbolts* (2025)", "Dark tactical gear, a more worn and practical look"],
          ],
        },
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: [
          "Natasha Romanoff in her black suit.",
          "Red Guardian: a red suit with a white star and a shield.",
          "Melina Vostokoff in dark tactical gear.",
          "The Thunderbolts*: Bucky, U.S. Agent, Ghost and Taskmaster.",
          "Hawkeye, for the Christmas showdown.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "hawkeye-cosplay-costume": {
    characterName: "Hawkeye",
    updated: U,
    seoTitle: "Hawkeye Costume: Sleeveless Vest, Recurve Bow, Quiver & Glasses",
    metaDescription: "Clint Barton's Avengers look: black leather sleeveless vest, recurve bow, back quiver, armguard, gauntlet, duty belt, racing pants, boots and his glasses. Plus Ronin and Kate Bishop.",
    h1Title: "Hawkeye Costume Guide (Clint Barton)",
    excerpt: "Hawkeye is a black sleeveless leather vest, a recurve bow, a back quiver, an armguard and gauntlet, a duty belt, black trousers, boots and tinted glasses.",
    intro: [
      "Hawkeye, Clint Barton, wears a black sleeveless leather vest, black trousers and boots, an archery armguard on the bow arm, a gauntlet on the other, a duty belt, tinted glasses, and carries a recurve bow with a back quiver. The bow and quiver are the costume; everything else is black.",
      "This guide covers the Avengers look your products are built for, plus Ronin and Kate Bishop as alternatives, with tips on the bow, quiver and arrows that are safe for events.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$90–$200" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Recurve bow and back quiver" },
    ],
    items: [
      { name: "Hawkeye leather vest", url: search("black leather vest sleeveless men"), note: "Black, sleeveless, with a zip front; the arms show." },
      { name: "Recurve bow", url: search("recurve bow takedown"), note: "A real recurve looks best; keep it unstrung around people and use foam-tipped arrows." },
      { name: "Hawkeye back quiver", url: search("back quiver arrows"), note: "Over one shoulder, arrows angled toward your drawing hand." },
      { name: "Archery armguard", url: search("archery armguard black"), note: "On the inner forearm of your bow arm." },
      { name: "Ultron adult gauntlet", url: search("hawkeye gauntlet costume"), note: "On the drawing hand." },
      { name: "Hawkeye duty belt", url: search("black duty belt"), note: "Black, with a pouch or two." },
      { name: "Hawkeye glasses", url: search("hawkeye glasses"), note: "Tinted, angular frames." },
      { name: "Fabric racing pants", url: search("black cargo pants men"), note: "Black, fitted." },
      { name: "Hawkeye boots", url: search("black tactical boots men"), note: "Black, lace-up." },
    ],
    dressingGuide: [
      { itemName: "Clothes", steps: ["Trousers into boots, then the vest.", "Duty belt at the waist."] },
      { itemName: "Archery kit", steps: ["Armguard on the bow arm, gauntlet on the drawing hand.", "Quiver over the shoulder, then the bow.", "Glasses last."] },
    ],
    about: [
      "Clint Barton, played by Jeremy Renner, is a S.H.I.E.L.D. agent and expert archer who joins the Avengers in 2012. After the Blip he becomes the vigilante Ronin, and in the Hawkeye series (2021) he trains Kate Bishop, who inherits the name.",
      "The series also shows his hearing loss, a nod to the character's comics history.",
    ],
    faqs: [
      { question: "Is it safe to carry a real bow to a party?", answer: "Keep it unstrung and use foam or rubber-tipped arrows. Many conventions ban functional bows, so check the prop policy." },
      { question: "Who is Kate Bishop?", answer: "A young archer, played by Hailee Steinfeld, who becomes Clint's protégé and the new Hawkeye in the 2021 series." },
      { question: "What is Ronin?", answer: "Clint's vigilante identity after the Blip: a black hooded suit and a katana, seen in Avengers: Endgame." },
    ],
    sections: [
      {
        heading: "Avengers Clint, Ronin or Kate Bishop?",
        placement: "top",
        table: {
          head: ["Look", "Key pieces"],
          rows: [
            ["Avengers (2012)", "Sleeveless black vest, armguard, quiver, recurve bow, tinted glasses"],
            ["Ronin (Endgame)", "Black hooded suit, face covering and a katana"],
            ["Kate Bishop (Hawkeye series)", "Purple jacket, bow, quiver, and Lucky the Pizza Dog"],
          ],
        },
      },
      {
        heading: "Trick arrows for photos",
        bullets: [
          "Glue small foam shapes to foam arrow tips: a boxing glove, a 'boom' cap, a suction cup.",
          "Colour-code the fletching for different 'effects'.",
          "Keep a 'pym arrow' joke ready for Ant-Man fans.",
        ],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Black Widow, his closest friend.", "Kate Bishop and a golden retriever for Lucky.", "The rest of the 2012 Avengers.", "Loki, who mind-controls him in The Avengers."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "gamora-costume": {
    characterName: "Gamora",
    updated: U,
    seoTitle: "Gamora Costume: Green Skin, Ombré Hair, Leather & Sword",
    metaDescription: "Gamora from Guardians of the Galaxy: green catsuit or green skin, black leather corset and arm armor, leg holster, boots, the dark-to-magenta wig and a sword. Makeup steps included.",
    h1Title: "Gamora Costume Guide (Guardians of the Galaxy)",
    excerpt: "Gamora is green skin, black leather (corset, arm armor and boots), a leg holster, dark hair fading to magenta, and a sword.",
    intro: [
      "Gamora is green: green skin (paint or a green catsuit), black leather on top in a corset or fitted top with arm armor, a leg holster, black knee-high boots, long dark hair fading to magenta at the ends, and a sword. Matching the green on every bit of visible skin is what makes it look finished.",
      "This guide covers paint versus catsuit, the hair, the face markings, the sword and a full Guardians group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate (green skin)" },
      { label: "Rough budget", value: "$70–$160" },
      { label: "Time to put on", value: "30 minutes with catsuit, 75 with paint" },
      { label: "What people recognise first", value: "Green skin with dark-to-magenta hair" },
    ],
    items: [
      { name: "Green catsuit", url: search("green catsuit bodysuit"), note: "Covers arms and legs in green, so you only paint face, neck and hands." },
      { name: "Black leather corset", url: search("black faux leather corset top"), note: "Over the catsuit." },
      { name: "Leather arm armor", url: search("faux leather arm armor bracers"), note: "On one or both forearms." },
      { name: "Galaxy wig", url: search("ombre wig black to pink magenta long"), note: "Long, dark at the root fading to magenta or pink." },
      { name: "Leg holster", url: search("drop leg holster black"), note: "Black, mid-thigh." },
      { name: "Stretchy leggings", url: search("black stretch leggings"), note: "If you're not using a full catsuit." },
      { name: "Black knee-length boots", url: search("black knee high boots women flat"), note: "Flat or low heel." },
      { name: "Fire sword", url: search("foam sword prop black"), note: "A slim sword; foam for events." },
      { name: "Green lipstick", url: search("green lipstick"), note: "Dark green, to match the skin." },
    ],
    dressingGuide: [
      { itemName: "Green skin", steps: ["Catsuit on.", "Water-activated green paint on face, neck, ears and hands, in thin layers.", "Seal with setting spray."] },
      { itemName: "Leather and kit", steps: ["Corset, arm armor, holster, boots."] },
      { itemName: "Hair and face", steps: ["Wig, then green lips and a few thin silver lines along the cheekbones."] },
    ],
    about: [
      "Gamora, played by Zoe Saldaña, is the adopted daughter of Thanos and one of the Guardians of the Galaxy. She appears in Guardians of the Galaxy (2014), Vol. 2, Infinity War, Endgame and Vol. 3.",
      "She is known as the most dangerous woman in the galaxy, and her sister Nebula is her rival and later her ally.",
    ],
    faqs: [
      { question: "How do I paint my skin green for Gamora?", answer: "Use water-activated face and body paint applied with a damp sponge in thin layers, then seal it with setting spray. A green catsuit means you only paint your face, neck and hands." },
      { question: "Who plays Gamora?", answer: "Zoe Saldaña." },
      { question: "Is Gamora related to Thanos?", answer: "She's his adopted daughter, taken in as a child." },
    ],
    sections: [
      {
        heading: "Catsuit or full paint?",
        placement: "top",
        table: {
          head: ["", "Green catsuit + face paint", "Full body paint"],
          rows: [
            ["Time", "About 30 minutes", "About 75 minutes"],
            ["Transfer onto furniture", "Minimal", "Likely without sealing"],
            ["Look", "Very good", "Best for photos"],
          ],
        },
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: [
          "Star-Lord: a red leather coat, a Walkman and a mask.",
          "Drax: grey paint with red tattoo patterns.",
          "Nebula: blue skin, a bald cap and cybernetic details.",
          "Rocket and Groot, as plushes or friends in costume.",
          "Thanos, her adoptive father.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "iron-man-age-of-ultron-suit": {
    characterName: "Iron Man",
    updated: U,
    seoTitle: "Iron Man Age of Ultron Suit (Mark 43): Armor, Helmet & Arc Reactor",
    metaDescription: "Build the red-and-gold Mark 43 Iron Man from Age of Ultron: wearable armor, helmet, light-up arc reactor, chest piece, repulsor glove and red boots. Sizing and lighting tips.",
    h1Title: "Iron Man Age of Ultron Suit Guide (Mark 43)",
    excerpt: "The Mark 43 is red-and-gold armor with a light-up arc reactor, a helmet with glowing eyes, repulsor gloves and red boots.",
    intro: [
      "The Age of Ultron Iron Man suit, the Mark 43, is red-and-gold armor with a glowing circular arc reactor in the chest, a helmet with lit eyes, repulsor gloves that glow in the palms and red boots. Light is what makes Iron Man: the reactor, eyes and palms glowing in a dark room are worth more than perfect armor.",
      "This guide covers choosing wearable armor, the lights, sizing, a 'Tony Stark unmasked' option, and an Age of Ultron group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$120–$350" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Glowing arc reactor and red-gold armor" },
    ],
    items: [
      { name: "Iron Man armor", url: search("iron man armor costume adult"), note: "Wearable foam or plastic armor. Check the sizing chart against your chest and height." },
      { name: "Iron Man helmet", url: search("iron man helmet wearable light up"), note: "Light-up eyes; some have a motorised faceplate." },
      { name: "Iron Man arc reactor", url: search("iron man arc reactor light up wearable"), note: "Battery-powered, centred on the chest." },
      { name: "Iron Man chest piece", url: search("iron man chest piece costume"), note: "If your armor set doesn't include a chest plate." },
      { name: "Dual laser Iron Man glove", url: search("iron man glove repulsor light"), note: "Glowing palm repulsor." },
      { name: "Iron Man repulsor", url: search("iron man repulsor light"), note: "A second palm light for the other hand." },
      { name: "Funtasma red boots", url: search("funtasma red boots men"), note: "Red, knee-high, or boot covers." },
    ],
    dressingGuide: [
      { itemName: "Armor", steps: ["Black base layer, then armor pieces from legs up.", "Chest piece with the arc reactor centred."] },
      { itemName: "Lights", steps: ["Fresh batteries in reactor, gloves and helmet.", "Test everything in a dark room before leaving."] },
      { itemName: "Helmet", steps: ["Helmet last; carry it between photos to stay cool."] },
    ],
    about: [
      "Tony Stark, played by Robert Downey Jr., is the billionaire inventor behind the Iron Man armor. In Avengers: Age of Ultron (2015) he wears the Mark 43 and, against the Hulk, the giant Mark 44 'Hulkbuster'.",
      "Tony's attempt to build a peacekeeping AI creates Ultron, the film's villain.",
    ],
    faqs: [
      { question: "Which Iron Man suit is in Age of Ultron?", answer: "The Mark 43 for most of the film, and the Mark 44 Hulkbuster for the fight with the Hulk." },
      { question: "How do I make the arc reactor glow?", answer: "Use a battery-powered wearable arc reactor or an LED puck light behind a clear disc." },
      { question: "Is Iron Man armor comfortable?", answer: "Foam armor is light but warm. Wear a breathable base layer and take the helmet off between photos." },
    ],
    sections: [
      {
        heading: "Sizing wearable armor",
        placement: "top",
        bullets: [
          "Measure chest, waist and height and compare them with the seller's chart, not just S/M/L.",
          "Foam armor bends to fit; hard plastic doesn't, so be more careful with sizing.",
          "Make sure you can sit down: some leg pieces restrict bending.",
          "Wear a black long-sleeve base so gaps between plates disappear.",
        ],
      },
      {
        heading: "Tony Stark unmasked",
        paragraphs: [
          "For a cooler indoor version, wear the armor and carry the helmet, with Tony's goatee, tinted glasses and a bit of attitude. Pair with a glowing arc reactor under a black T-shirt for an even simpler 'off-duty Tony'.",
        ],
      },
      {
        heading: "Age of Ultron group",
        placement: "end",
        bullets: ["Ultron: silver armor with red eyes.", "Vision: red skin with a yellow gem.", "Scarlet Witch and Quicksilver.", "Hulk, and a Hulkbuster for the biggest friend."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "deadshot-cosplay": {
    characterName: "Deadshot",
    updated: U,
    seoTitle: "Deadshot Costume (Suicide Squad): Lighted Mask, Tactical Gear & Holsters",
    metaDescription: "Will Smith's Deadshot: the lighted latex mask with red eyepiece, roost guard, compression shirt, forearm armor, tactical belt, knee pads, cargo pants, holsters and boots.",
    h1Title: "Deadshot Costume Guide (Suicide Squad)",
    excerpt: "Deadshot is the mask with the red targeting eyepiece, black tactical armor over a compression shirt, forearm guards, holsters, cargo pants and boots.",
    intro: [
      "Deadshot, as Will Smith plays him in Suicide Squad (2016), wears a dark mask with a glowing red targeting eyepiece, black tactical armor over a long-sleeve compression shirt, forearm guards, a tactical belt, leg holsters, knee pads, cargo pants and boots. The lit mask is what people recognise.",
      "This guide shows how to layer the tactical kit so it looks like armor, the comic version, prop rules, and the Suicide Squad group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$120–$260" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "The mask with the red eyepiece" },
    ],
    items: [
      { name: "Deadshot lighted latex mask", url: search("deadshot mask light up"), note: "The centrepiece: the red eyepiece lights up." },
      { name: "EVS sports roost guard", url: search("evs roost guard chest protector"), note: "A motocross chest guard reads as body armor." },
      { name: "Compression long sleeve shirt", url: search("black compression long sleeve shirt"), note: "Black base layer." },
      { name: "Hand forearm armor", url: search("forearm armor guard black"), note: "On both forearms." },
      { name: "Leather fingerless gloves", url: search("leather fingerless gloves men"), note: "Black." },
      { name: "Condor tactical belt", url: search("condor tactical belt"), note: "With pouches." },
      { name: "Tactical knee pads", url: search("tactical knee pads"), note: "Black." },
      { name: "Military cargo pant", url: search("black military cargo pants"), note: "Black." },
      { name: "Tactical leg holsters", url: search("drop leg holster black"), note: "One per thigh. Keep them empty or use obvious toys." },
      { name: "Magnum response boot", url: search("magnum tactical boots black"), note: "Black, lace-up." },
    ],
    dressingGuide: [
      { itemName: "Base", steps: ["Compression shirt and cargo pants, boots.", "Knee pads over the trousers."] },
      { itemName: "Armor", steps: ["Roost guard on the chest, forearm armor, gloves.", "Belt and leg holsters."] },
      { itemName: "Mask", steps: ["Mask last; switch on the eyepiece."] },
    ],
    about: [
      "Deadshot, Floyd Lawton, is a DC assassin who never misses. Will Smith plays him in Suicide Squad (2016), where Amanda Waller forces him into Task Force X alongside Harley Quinn.",
      "In the comics his classic look is a red suit with wrist-mounted guns and a silver eyepiece mask.",
    ],
    faqs: [
      { question: "Who plays Deadshot?", answer: "Will Smith, in Suicide Squad (2016)." },
      { question: "Can I bring prop guns?", answer: "Only obvious toys, and only where the venue allows them. Many conventions ban realistic replicas." },
    ],
    sections: [
      {
        heading: "Film or comic Deadshot?",
        placement: "top",
        table: {
          head: ["Version", "Look"],
          rows: [
            ["Suicide Squad (2016)", "Black tactical armor, mask with a red eyepiece"],
            ["Comics", "Red suit, silver mask with a targeting eyepiece, wrist guns"],
          ],
        },
      },
      {
        heading: "Making tactical gear look like armor",
        bullets: [
          "Everything matte black; no shiny plastic.",
          "Straps tight and flat so plates don't bounce.",
          "Scuff the knee pads and boots slightly.",
          "Add a few pouches for bulk around the waist.",
        ],
      },
      {
        heading: "Suicide Squad group",
        placement: "end",
        bullets: ["Harley Quinn (guide on the site).", "Captain Boomerang: a long coat and a boomerang.", "Killer Croc: green scaly makeup.", "Katana, El Diablo, Enchantress, Rick Flag and Amanda Waller."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "deathstroke-costume": {
    characterName: "Deathstroke",
    updated: U,
    seoTitle: "Deathstroke Costume: Half-Orange Mask, Armor, Sword & Belt",
    metaDescription: "Deathstroke's look: the half black, half orange one-eyed mask, tactical armor, SWAT belt, grenade pouches, holster, sword and boots, plus which version to choose.",
    h1Title: "Deathstroke Costume Guide (DC)",
    excerpt: "Deathstroke is a mask split half orange, half black with one eye hole, black and orange armor, a sword on the back, a belt of pouches and boots.",
    intro: [
      "Deathstroke is the mask: split down the middle, half orange and half black, with an eye opening only on one side because Slade Wilson lost an eye. Under it he wears black and grey tactical armor, often with orange details, a utility belt with pouches and grenades, gloves, boots, and a sword on his back.",
      "This guide compares his versions, explains the mask, shows how to layer the armor, and suggests a Teen Titans or Arrow group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$110–$250" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "The half-orange, half-black mask" },
    ],
    items: [
      { name: "Deathstroke mask", url: search("deathstroke mask"), note: "Half orange, half black, one eye opening." },
      { name: "Cool ski masks", url: search("black balaclava ski mask"), note: "A black balaclava under the mask hides any skin at the neck." },
      { name: "Deathstroke armor", url: search("deathstroke armor costume"), note: "Black and grey with orange accents." },
      { name: "Biker gloves", url: search("black biker gloves"), note: "Black." },
      { name: "SWAT belt", url: search("swat belt black"), note: "Wide, with pouches." },
      { name: "Molle grenade pouch", url: search("molle grenade pouch"), note: "On the belt or chest." },
      { name: "Pineapple grenades", url: search("toy pineapple grenade prop"), note: "Obvious toy props only." },
      { name: "Gun with holster", url: search("toy pistol holster prop"), note: "Only where props are allowed." },
      { name: "EMT pant", url: search("black emt pants"), note: "Black." },
      { name: "Samurai training bokken", url: search("wooden bokken sword"), note: "A wooden practice sword works as his blade and is safer than metal." },
      { name: "Black jungle boot", url: search("black jungle boots"), note: "Black." },
    ],
    dressingGuide: [
      { itemName: "Base", steps: ["Black pants into boots, armor on top.", "Balaclava for full coverage."] },
      { itemName: "Gear", steps: ["Belt with pouches and grenades, holster, gloves.", "Sword on the back."] },
      { itemName: "Mask", steps: ["Mask last, orange side matching your reference."] },
    ],
    about: [
      "Deathstroke, Slade Wilson, is a mercenary created by Marv Wolfman and George Pérez in 1980 as an enemy of the Teen Titans. Super-soldier experiments give him enhanced strength and reflexes; he lost one eye, which his mask reflects.",
      "He's been played by Manu Bennett in Arrow, Joe Manganiello in Justice League's post-credits scene and Esai Morales in Titans.",
    ],
    faqs: [
      { question: "Why does Deathstroke's mask have one eye?", answer: "Slade Wilson lost an eye, so his mask has an opening on one side only." },
      { question: "Who created Deathstroke?", answer: "Marv Wolfman and George Pérez, in The New Teen Titans #2 (1980)." },
    ],
    sections: [
      {
        heading: "Pick your Deathstroke",
        placement: "top",
        table: {
          head: ["Version", "Look"],
          rows: [
            ["Comics", "Blue and orange armor, chainmail, the split mask"],
            ["Arrow (TV)", "Darker, more tactical black and orange armor"],
            ["Arkham Origins (game)", "Grey-black armor with orange, staff and sword"],
            ["Teen Titans (animated)", "As 'Slade': grey and black with a half-black, half-copper mask"],
          ],
        },
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Robin or Nightwing.", "Ravager, his daughter, in a matching mask.", "Green Arrow, for the Arrow rivalry.", "The Teen Titans."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "nightwing-young-justice-costume": {
    characterName: "Nightwing",
    updated: U,
    seoTitle: "Nightwing Young Justice Costume: Bodysuit, Mask & Escrima Sticks",
    metaDescription: "Dick Grayson's Young Justice Nightwing: black bodysuit with the blue bird emblem, domino mask, gloves, armguards, belt, shoes and twin escrima sticks.",
    h1Title: "Nightwing Young Justice Costume Guide",
    excerpt: "Young Justice Nightwing is a black bodysuit with a blue bird emblem across the chest, a black domino mask, gloves, armguards, a belt and two escrima sticks.",
    intro: [
      "Nightwing in Young Justice is a black bodysuit with a bright blue bird-shaped emblem sweeping across the chest and shoulders, a black domino mask, gloves, armguards, a belt and two escrima sticks. The blue emblem is the whole identity, so make sure it's bright and clean.",
      "This guide covers the suit, the hair, the sticks and the Young Justice team to bring with you.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$60–$140" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Blue bird emblem on a black suit" },
    ],
    items: [
      { name: "Nightwing Young Justice bodysuit", url: search("nightwing young justice bodysuit"), note: "Black with the blue bird emblem. Size up." },
      { name: "Nightwing costume mask", url: search("nightwing domino mask"), note: "Black domino mask; spirit gum or elastic." },
      { name: "Nightwing gloves", url: search("nightwing gloves"), note: "Black." },
      { name: "Nightwing armguards", url: search("nightwing armguards"), note: "Black forearm guards with blue accents." },
      { name: "Nightwing belt", url: search("nightwing belt"), note: "Black utility belt." },
      { name: "Nightwing escrima sticks", url: search("escrima sticks foam"), note: "Two, with blue tips. Foam is safest." },
      { name: "Nightwing shoes", url: search("black boots men costume"), note: "Black, flat." },
    ],
    dressingGuide: [
      { itemName: "Suit", steps: ["Bodysuit, belt, armguards, gloves, shoes."] },
      { itemName: "Face and sticks", steps: ["Mask on, hair swept back and slightly messy.", "Escrima sticks in hand or holstered at the back."] },
    ],
    about: [
      "Dick Grayson is the first Robin, who becomes Nightwing. In Young Justice (2010–2022) he leads the team as Nightwing from season two, in the black suit with a blue emblem.",
      "His fighting style is acrobatic, a nod to his circus childhood with the Flying Graysons.",
    ],
    faqs: [
      { question: "Who is Nightwing?", answer: "Dick Grayson, Batman's first Robin, who takes the name Nightwing when he goes out on his own." },
      { question: "What weapons does Nightwing use?", answer: "Two escrima sticks." },
    ],
    sections: [
      {
        heading: "Hair and mask",
        placement: "top",
        paragraphs: ["Nightwing's hair is black and medium-length, swept back with a few pieces falling forward. Attach the domino mask with spirit gum for a seamless look; elastic is easier but can show."],
      },
      {
        heading: "Young Justice group",
        placement: "end",
        bullets: ["Aqualad, Kid Flash, Superboy, Miss Martian and Artemis.", "Batman as the mentor.", "Starfire, for comic fans."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "daredevil-black-suit": {
    characterName: "Daredevil",
    updated: U,
    seoTitle: "Daredevil Black Suit Costume: Headwrap, Tactical Gear & Stick",
    metaDescription: "Matt Murdock's early Daredevil vigilante look from the Netflix series: black compression shirt, black headwrap over the eyes, tactical gloves and belt, cargo pants, boots and a wooden stick.",
    h1Title: "Daredevil Black Suit Costume Guide",
    excerpt: "The black-suit Daredevil is all black: a compression shirt, a cloth wrapped over the eyes, tactical gloves and belt, cargo pants, boots and a wooden stick.",
    intro: [
      "Daredevil's black suit, from the first season of Netflix's Daredevil, is the simplest superhero costume there is: a black compression shirt, black cargo pants, boots, tactical gloves and belt, and a black cloth tied over the eyes and nose. Carry a wooden stick for his baton. It's cheap, comfortable and instantly recognisable to fans of the show.",
      "This guide shows how to tie the headwrap so you can still see, and covers the red suit, props and the Hell's Kitchen group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$50–$120" },
      { label: "Time to put on", value: "10 minutes" },
      { label: "What people recognise first", value: "Black cloth over the eyes" },
    ],
    items: [
      { name: "Black compression shirt", url: search("black compression shirt long sleeve"), note: "Long-sleeve, fitted." },
      { name: "Black headwrap", url: search("black headwrap cloth"), note: "Thin enough to see through when tied." },
      { name: "Black tactical gloves", url: search("black tactical gloves"), note: "Padded knuckles." },
      { name: "Black tactical belt", url: search("black tactical belt"), note: "Plain black." },
      { name: "Military cargo pants", url: search("black military cargo pants"), note: "Black." },
      { name: "Black military boots", url: search("black military boots"), note: "Lace-up." },
      { name: "Natural wood stick", url: search("wooden walking stick"), note: "For his baton or cane." },
    ],
    dressingGuide: [
      { itemName: "Clothes", steps: ["Shirt, cargo pants, belt, boots, gloves."] },
      { itemName: "Headwrap", steps: ["Fold the cloth into a band.", "Tie it over the eyes and bridge of the nose, knot at the back.", "Check you can see through it before walking anywhere."] },
    ],
    about: [
      "Matt Murdock, played by Charlie Cox, is a blind lawyer whose other senses are heightened. In Daredevil season one (2015) he fights crime in Hell's Kitchen in a black outfit before getting the red suit. The series is famous for its one-take hallway fight in episode two.",
      "Charlie Cox returns in Daredevil: Born Again (2025) on Disney+.",
    ],
    faqs: [
      { question: "Can I see through the Daredevil headwrap?", answer: "With a thin black fabric, yes, enough to walk carefully. Test it at home first." },
      { question: "Who plays Daredevil?", answer: "Charlie Cox, in the Netflix series and Daredevil: Born Again." },
    ],
    sections: [
      {
        heading: "Black suit or red suit?",
        placement: "top",
        table: {
          head: ["Look", "Where", "Key pieces"],
          rows: [
            ["Black suit", "Daredevil season 1", "All black, cloth over the eyes"],
            ["Red suit", "Season 1 finale onward", "Dark red armored suit and horned cowl"],
          ],
        },
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Kingpin: a white suit and a bald head.", "The Punisher: a black shirt with a white skull.", "Elektra: red, with sai.", "Foggy Nelson and Karen Page in office wear."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "killer-frost-costume": {
    characterName: "Killer Frost",
    updated: U,
    seoTitle: "Killer Frost Costume (The Flash): Icy Hair, Blue Lips & Leather",
    metaDescription: "Caitlin Snow's Killer Frost from The Flash: icy white-blonde hair, blue lips and frosty makeup, black bustier top, denim or leather jacket, leather pants and buckle boots.",
    h1Title: "Killer Frost Costume Guide (The Flash)",
    excerpt: "Killer Frost is icy white-blonde hair, blue lips and frosty eye makeup, a black bustier top, a jacket, black leather pants and buckle boots.",
    intro: [
      "Killer Frost is mostly makeup and hair: icy, near-white blonde hair, blue lips, frosted highlights on the cheekbones and pale, cool skin. The outfit is dark and simple: a black satin bustier top, a jacket, black leather pants and buckle boots, with a statement necklace.",
      "This guide walks through the frost makeup step by step and covers the outfit, the hair and The Flash group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$70–$160" },
      { label: "Time to put on", value: "40 minutes including makeup" },
      { label: "What people recognise first", value: "White hair and blue lips" },
    ],
    items: [
      { name: "Black satin bustier top", url: search("black satin bustier top"), note: "Fitted." },
      { name: "Killer Frost denim jacket", url: search("cropped denim jacket women"), note: "Or a black leather jacket." },
      { name: "Express black leather pants", url: search("black faux leather pants women"), note: "Fitted." },
      { name: "Sandy blonde wig", url: search("platinum white blonde wig long wavy"), note: "Go as icy and pale as you can; white-blonde rather than golden." },
      { name: "Black leather buckle boots", url: search("black buckle boots women"), note: "Ankle or knee height." },
      { name: "Danielle necklace", url: search("statement necklace silver"), note: "Silver or crystal." },
    ],
    dressingGuide: [
      { itemName: "Makeup first", steps: ["Pale foundation.", "Silver-white highlighter on cheekbones and brow bone.", "Icy blue eyeshadow, white eyeliner on the waterline.", "Blue lips."] },
      { itemName: "Outfit and hair", steps: ["Bustier, pants, boots, jacket, necklace.", "Wig, softly waved."] },
    ],
    about: [
      "Killer Frost is the icy alter ego of Dr. Caitlin Snow, played by Danielle Panabaker in The CW's The Flash (2014–2023). Her cryokinetic powers let her create and control ice.",
      "She begins as a villain and becomes an ally to Barry Allen's team.",
    ],
    faqs: [
      { question: "Who plays Killer Frost?", answer: "Danielle Panabaker, in The Flash." },
      { question: "What powers does Killer Frost have?", answer: "Cryokinesis: she creates and controls ice and cold." },
    ],
    sections: [
      {
        heading: "Frost effects that photograph well",
        placement: "top",
        bullets: [
          "Dust a little iridescent white glitter on the cheekbones and collarbones.",
          "Frost the lashes with white mascara on the tips.",
          "Carry a 'snowflake' effect: a clear acrylic snowflake or icicle prop.",
          "Cool-toned lighting at the venue makes the blue stand out.",
        ],
      },
      {
        heading: "The Flash group",
        placement: "end",
        bullets: ["The Flash in the red suit.", "Vibe (Cisco Ramon) with goggles.", "Reverse-Flash in yellow.", "Captain Cold with a parka and goggles."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "diy-starlight-costume": {
    characterName: "Starlight",
    updated: U,
    seoTitle: "DIY Starlight Costume (The Boys): White & Gold Suit, Star, Blonde Bob",
    metaDescription: "Annie January's Starlight from The Boys: white and gold suit with the star, short blonde wig, white headband, gold hoops and gold metallic boots. Plus a glowing-hands trick.",
    h1Title: "DIY Starlight Costume Guide (The Boys)",
    excerpt: "Starlight is a white suit with gold details and a gold star, a short blonde wig with a white headband, gold hoop earrings and gold metallic boots.",
    intro: [
      "Starlight is a white suit with gold trim and a gold star on the chest, short blonde hair held back by a white headband, gold hoop earrings and gold metallic boots. It's clean, bright and very recognisable next to a Homelander.",
      "This guide covers her suit versions, a glowing-hands effect, the hair and The Seven group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$60–$140" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "White and gold suit with the star" },
    ],
    items: [
      { name: "Starlight costume", url: search("starlight the boys costume"), note: "White with gold details and the gold star." },
      { name: "Short blonde wig", url: search("short blonde bob wig"), note: "Shoulder-length or shorter." },
      { name: "White headband", url: search("white headband wide"), note: "Pushed back over the wig." },
      { name: "Gold beaded hoop earrings", url: search("gold hoop earrings"), note: "Medium size." },
      { name: "Gold metallic boots", url: search("gold metallic boots women"), note: "Knee-high or ankle." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Suit, then boots."] },
      { itemName: "Hair and accessories", steps: ["Wig, headband, hoops."] },
      { itemName: "Glow", steps: ["Warm-white LED finger lights for photos."] },
    ],
    about: [
      "Starlight, Annie January, played by Erin Moriarty, joins The Seven in the first season of The Boys. She absorbs light and releases it as blinding blasts, and becomes one of the few genuinely heroic Supes.",
      "Vought redesigns her suit into a more revealing version in season one, a storyline about how she's marketed.",
    ],
    faqs: [
      { question: "What are Starlight's powers?", answer: "She absorbs light and electricity and releases it as bright energy blasts." },
      { question: "Who plays Starlight?", answer: "Erin Moriarty." },
    ],
    sections: [
      {
        heading: "Original suit or Vought redesign?",
        placement: "top",
        table: {
          head: ["Suit", "Look"],
          rows: [
            ["Original", "High neck, long sleeves or a modest cut, white with gold and a star"],
            ["Vought redesign", "Lower cut and shorter, the one she's made to wear in season one"],
          ],
        },
      },
      {
        heading: "Glowing hands for photos",
        bullets: ["LED finger lights in warm white.", "A small LED puck held in the palm under a white glove.", "Shoot in a darker room for the best effect."],
      },
      {
        heading: "The Seven group",
        placement: "end",
        bullets: ["Homelander, The Deep and Queen Maeve (guides on the site for the first two).", "A-Train in his blue suit.", "Hughie in a hoodie, her boyfriend.", "Billy Butcher in a long black coat."],
      },
    ],
  },
};
