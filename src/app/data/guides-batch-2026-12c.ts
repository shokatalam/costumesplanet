// =============================================================================
// CostumesPlanet.com — Hand-written guides, batch 8 (Dec 2026)
// Disney, Star Wars, anime and gaming. Item names use standard product terms
// so mergeExactLinks can attach each page's original exact products.
// =============================================================================

import type { GuideContent } from "./guides";

const search = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=cplanet0c-20`;
const U = "2026-12-02";

export const guidesBatch8: Record<string, GuideContent> = {
  // ───────────────────────────────────────────────────────────────────────────
  "best-ariel-costume": {
    characterName: "Ariel",
    updated: U,
    seoTitle: "Ariel Costume: Mermaid Tail, Pink Dress or Blue Dress? (Adult & Kids)",
    metaDescription: "Every Ariel costume compared: mermaid tail and seashell top, the pink dinner dress, the blue Kiss the Girl dress. Red wig tips, a walkable tail and the full Little Mermaid group.",
    h1Title: "Ariel Costume Guide (The Little Mermaid)",
    excerpt: "Ariel is bright red hair plus one of three looks: the green mermaid tail with a purple seashell top, the pink dinner dress, or the light blue Kiss the Girl dress.",
    intro: [
      "Ariel is bright red hair first, then one of three looks: the mermaid (green tail and purple seashell top), the pink dinner dress with puffed sleeves, or the light blue dress with a big blue bow in her hair from 'Kiss the Girl'. The hair is non-negotiable; Ariel's red is a vivid, slightly pinkish red, not auburn.",
      "The mermaid look is the classic but the hardest to walk in; the dresses are comfortable and just as recognisable. This guide compares them, shows how to make a tail you can walk in, picks the right wig, and builds the Little Mermaid group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy (dresses) to moderate (tail)" },
      { label: "Rough budget", value: "$50–$140" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Bright red hair" },
    ],
    items: [
      { name: "Ariel mermaid costume dress", url: search("ariel mermaid costume adult"), note: "Fastest complete option: green fitted skirt that flares at the hem like a tail, with a purple shell top." },
      { name: "Ariel wig (bright red)", url: search("ariel wig red long"), note: "Long, voluminous, with the swept-up front. Vivid red, not copper." },
      { name: "Purple seashell top", url: search("purple seashell bra top costume"), note: "If building the mermaid look yourself." },
      { name: "Green mermaid tail skirt", url: search("green mermaid tail skirt adult"), note: "A fitted skirt with a fin hem you can walk in." },
      { name: "Ariel pink dress", url: search("ariel pink dress costume adult"), note: "The dinner dress: pink with puffed sleeves and a bow." },
      { name: "Ariel blue dress with hair bow", url: search("ariel blue dress costume"), note: "The 'Kiss the Girl' look." },
      { name: "Dinglehopper fork prop", url: search("silver fork prop"), note: "A fork. She combs her hair with it." },
      { name: "Flounder plush", url: search("flounder plush"), note: "Yellow and blue." },
      { name: "Flat sandals", url: search("flat sandals women"), note: "Comfortable and mostly hidden." },
    ],
    dressingGuide: [
      { itemName: "Dress or tail", steps: ["Costume or skirt on, then the shell top.", "Check you can take a full stride in the tail; slit the back seam a few inches if not."] },
      { itemName: "Hair", steps: ["Wig cap, then the wig; push the front up into Ariel's swoop.", "For the blue dress, add a big blue bow at the back."] },
    ],
    about: [
      "Ariel is the mermaid princess of Disney's The Little Mermaid (1989), voiced by Jodi Benson, and of the 2023 live-action remake, played by Halle Bailey. She trades her voice to the sea witch Ursula for legs so she can be with Prince Eric.",
      "Her friends Flounder and Sebastian, and her fork, the 'dinglehopper', are the props fans love.",
    ],
    faqs: [
      { question: "What colour is Ariel's hair?", answer: "Bright red, slightly pinkish, with a high swoop at the front." },
      { question: "Can you walk in an Ariel mermaid costume?", answer: "Yes, if the skirt is a fitted mermaid skirt rather than a closed tail. Look for a fin hem with room to stride, or open the back seam a little." },
      { question: "Who voices Ariel?", answer: "Jodi Benson in the 1989 film; Halle Bailey plays her in the 2023 remake." },
    ],
    sections: [
      {
        heading: "Which Ariel?",
        placement: "top",
        table: {
          head: ["Look", "Scene", "Comfort", "Best for"],
          rows: [
            ["Mermaid", "Under the sea", "Lowest", "Photos and costume contests"],
            ["Pink dinner dress", "Dinner at Eric's castle", "High", "Parties where you'll sit and dance"],
            ["Blue 'Kiss the Girl' dress", "The lagoon boat ride", "High", "Couples with Eric"],
            ["Sailcloth dress", "Washing up on shore", "High", "A cheap, recognisable DIY"],
          ],
        },
      },
      {
        heading: "Getting Ariel's hair right",
        bullets: [
          "Pick a wig labelled 'Ariel red' or 'bright red', not 'auburn' or 'copper'.",
          "Tease the front section up and back for her signature swoop.",
          "Keep the length to the waist and the ends soft and slightly wavy.",
          "For the pink dress, pin a pink bow at the back; for the blue dress, a big blue bow.",
        ],
      },
      {
        heading: "The Little Mermaid group",
        placement: "end",
        bullets: [
          "Prince Eric: a white loose shirt, blue sash and black trousers.",
          "Ursula: a black dress, purple-lavender skin, white hair and tentacles.",
          "Sebastian: red crab claws and a hat.",
          "Flounder: a yellow and blue striped outfit.",
          "King Triton: a white beard, a crown and a trident.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "gru-costume-cosplay": {
    characterName: "Gru",
    updated: U,
    seoTitle: "Gru Costume: Striped Scarf, Long Coat, Bald Cap & Pointy Nose",
    metaDescription: "Despicable Me's Gru: grey-and-black striped scarf, long black coat, black trousers and boots, bald cap and pointy nose, plus a freeze ray and Minions for your group.",
    h1Title: "Gru Costume Guide (Despicable Me)",
    excerpt: "Gru is a grey-and-black striped scarf over a long black coat, black trousers and boots, a bald head and a long pointy nose.",
    intro: [
      "Gru is a long charcoal-black coat with a grey-and-black striped scarf wrapped high around the neck, black trousers and pointy black boots, a bald head and a long, pointed nose. The scarf and the bald head are what make it Gru; get those right and the coat can be anything long and dark.",
      "It's one of the best family costumes there is, because everyone else can be Minions. This guide covers the scarf, the bald cap and nose, a freeze ray, and the Despicable Me group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$110" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Striped scarf with a bald head" },
    ],
    items: [
      { name: "Gru sweater", url: search("gru costume adult"), note: "Dark grey sweater that sits under the coat." },
      { name: "Grey and black striped scarf", url: search("grey black striped scarf"), note: "Thick horizontal stripes, wrapped twice high on the neck." },
      { name: "Gru jacket (long black coat)", url: search("long black coat men wool"), note: "Mid-calf or longer, charcoal or black." },
      { name: "Bald cap", url: search("latex bald cap"), note: "Blend the edge with foundation." },
      { name: "Pointy nose prosthetic", url: search("long pointy nose prosthetic"), note: "Long and pointed; spirit gum holds it." },
      { name: "Black pants", url: search("black slim pants men"), note: "Slim." },
      { name: "Black boots", url: search("black pointed boots men"), note: "Pointed toe if you can find it." },
      { name: "Freeze ray toy", url: search("toy ray gun"), note: "Paint it blue for Gru's freeze ray." },
    ],
    dressingGuide: [
      { itemName: "Head", steps: ["Bald cap, edges glued and blended.", "Nose with spirit gum, then light stubble shading on the jaw."] },
      { itemName: "Clothes", steps: ["Black trousers, boots, coat.", "Scarf wrapped twice, high, ends tucked or hanging at the front."] },
    ],
    about: [
      "Gru is the supervillain-turned-dad of Illumination's Despicable Me films (2010–2024), voiced by Steve Carell with a thick, vaguely Eastern European accent. He adopts Margo, Edith and Agnes, marries Lucy Wilde, and is never far from his Minions.",
    ],
    faqs: [
      { question: "Who voices Gru?", answer: "Steve Carell." },
      { question: "What is a good Gru group costume?", answer: "Gru with Minions, Lucy Wilde, the three girls and Dr. Nefario." },
    ],
    sections: [
      {
        heading: "Bald cap and nose without visible edges",
        placement: "top",
        bullets: [
          "Slick your hair flat with gel and pin it down.",
          "Pull the cap on from the forehead, glue the front and the ear edges.",
          "Stipple foundation over the seam with a sponge, then powder.",
          "Glue the nose last and blend its edge the same way.",
          "A touch of grey eyeshadow under the cheekbones makes Gru's long face.",
        ],
      },
      {
        heading: "Minions for the whole family",
        paragraphs: [
          "A Minion is a yellow top, denim overalls, black gloves and round goggles (one or two lenses). Kids, partners and friends can all join for very little, and a line of Minions behind a Gru is one of the best group photos of the season.",
        ],
      },
      {
        heading: "The Despicable Me group",
        placement: "end",
        bullets: [
          "Lucy Wilde: a teal dress and a flipped red bob (guide on the site).",
          "Margo, Edith and Agnes: glasses and a ponytail, a pink hat, and pigtails with a unicorn.",
          "Dr. Nefario: a lab coat and goggles.",
          "Vector: an orange tracksuit and glasses.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "wendy-darling-costume": {
    characterName: "Wendy Darling",
    updated: U,
    seoTitle: "Wendy Darling Costume: Blue Nightgown, Hair Bow & Peter Pan Group",
    metaDescription: "Disney's Wendy Darling: light blue nightgown, blue hair bow, brown hair and slippers. A comfortable costume that completes the Peter Pan, Tinker Bell and Captain Hook group.",
    h1Title: "Wendy Darling Costume Guide (Peter Pan)",
    excerpt: "Wendy is a long light blue nightgown with puffed sleeves, a blue bow in brown hair and simple slippers.",
    intro: [
      "Wendy Darling is a long, light blue nightgown with short puffed sleeves, a big blue bow at the back of brown hair, and slippers. It's one of the most comfortable Disney costumes you can wear, and it's the piece that makes a Peter Pan group complete.",
      "This guide covers the nightgown, the hair, small props and the full Neverland group, with links to our Peter Pan, Tinker Bell, Captain Hook and Mr. Smee guides.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$30–$80" },
      { label: "Time to put on", value: "10 minutes" },
      { label: "What people recognise first", value: "Blue nightgown and hair bow" },
    ],
    items: [
      { name: "Wendy Darling costume dress", url: search("wendy darling costume adult"), note: "Light blue nightgown with puffed sleeves." },
      { name: "Light blue nightgown", url: search("light blue long nightgown cotton"), note: "If building from basics: long, cotton, light blue." },
      { name: "Blue hair bow", url: search("large blue hair bow"), note: "Big, at the back of the head." },
      { name: "Brown wig", url: search("brown wavy wig shoulder length"), note: "Only if your hair isn't brown." },
      { name: "Ballerina flats", url: search("blue ballet flats slippers"), note: "Blue or white." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Nightgown on, slippers on."] },
      { itemName: "Hair", steps: ["Soft waves, half the hair pulled back, bow pinned at the back."] },
    ],
    about: [
      "Wendy Darling is the eldest of the Darling children in J.M. Barrie's Peter Pan and Disney's 1953 film, where she is voiced by Kathryn Beaumont. She flies to Neverland with Peter, Tinker Bell and her brothers John and Michael, and becomes the Lost Boys' 'mother'.",
    ],
    faqs: [
      { question: "What colour is Wendy's nightgown?", answer: "Light blue, with a matching blue bow in her hair." },
      { question: "Who voices Wendy in Disney's Peter Pan?", answer: "Kathryn Beaumont, who also voiced Alice in Alice in Wonderland." },
    ],
    sections: [
      {
        heading: "Props that tell the story",
        placement: "top",
        bullets: [
          "A thimble on a ribbon: Wendy's 'kiss' to Peter.",
          "A black felt shadow pinned to Peter's back, which Wendy sews back on.",
          "A storybook, for the bedtime stories that bring Peter to her window.",
          "A small candle prop or lantern for night photos.",
        ],
      },
      {
        heading: "Neverland group",
        placement: "end",
        bullets: [
          "Peter Pan, Tinker Bell, Captain Hook and Mr. Smee: guides on the site.",
          "John Darling: a top hat, glasses and an umbrella.",
          "Michael Darling: pyjamas and a teddy bear.",
          "Nana the dog: a Saint Bernard plush with a nurse's cap.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "princess-aurora-cosplay": {
    characterName: "Princess Aurora",
    updated: U,
    seoTitle: "Princess Aurora Costume: Pink or Blue Gown, Briar Rose & Tiara",
    metaDescription: "Sleeping Beauty's Aurora: the pink or blue ball gown, gold tiara and long blonde hair, or her Briar Rose peasant dress. Wig tips, the pink-vs-blue joke and the Maleficent group.",
    h1Title: "Princess Aurora Costume Guide (Sleeping Beauty)",
    excerpt: "Aurora is a ball gown in pink or blue, a gold tiara and long wavy blonde hair, or the Briar Rose peasant look with a black bodice.",
    intro: [
      "Princess Aurora is a long, off-the-shoulder ball gown, a gold tiara, a gold necklace and long, wavy golden-blonde hair. The famous twist: the fairies keep changing her gown between pink and blue, so either colour is correct, and wearing a half-and-half dress is a fan-favourite joke.",
      "Her other look, Briar Rose, the peasant girl in the forest, is cheaper, comfier and very recognisable. This guide compares both, covers the wig and tiara, and builds the Sleeping Beauty group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy to moderate" },
      { label: "Rough budget", value: "$50–$150" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Pink or blue gown with a gold tiara" },
    ],
    items: [
      { name: "Princess Aurora costume dress", url: search("princess aurora costume adult pink"), note: "Fastest complete option. Pink or blue are both accurate." },
      { name: "Aurora wig (long golden blonde)", url: search("aurora wig blonde long wavy"), note: "Golden, wavy, waist-length." },
      { name: "Gold tiara", url: search("gold tiara princess"), note: "Simple gold, slightly pointed at the front." },
      { name: "Gold necklace", url: search("gold collar necklace costume"), note: "A wide gold necklace sits on the collarbone." },
      { name: "Briar Rose peasant dress", url: search("briar rose peasant dress costume"), note: "Black bodice, grey skirt, white blouse." },
      { name: "Petticoat", url: search("petticoat floor length"), note: "Gives the gown its shape." },
      { name: "Flat shoes", url: search("ballet flats women"), note: "Hidden by the gown." },
    ],
    dressingGuide: [
      { itemName: "Gown", steps: ["Petticoat, then gown, off the shoulder."] },
      { itemName: "Hair and jewellery", steps: ["Wig with soft waves, tiara pinned in, necklace on."] },
    ],
    about: [
      "Aurora is the princess of Disney's Sleeping Beauty (1959), voiced by Mary Costa. Cursed by Maleficent to prick her finger on a spinning wheel, she is raised in the forest as Briar Rose by three fairies, Flora, Fauna and Merryweather, who argue about whether her gown should be pink or blue.",
    ],
    faqs: [
      { question: "Is Aurora's dress pink or blue?", answer: "Both. Flora turns it pink and Merryweather turns it blue in a running gag; the finale shows it switching." },
      { question: "Who is Briar Rose?", answer: "Aurora's name while the fairies hide her in the forest." },
      { question: "Who voices Aurora?", answer: "Mary Costa, in the 1959 film." },
    ],
    sections: [
      {
        heading: "Ball gown or Briar Rose?",
        placement: "top",
        table: {
          head: ["Look", "Pieces", "Best for"],
          rows: [
            ["Pink gown", "Pink off-shoulder gown, tiara, necklace", "The classic"],
            ["Blue gown", "The same in blue", "Pairing with the fairies joke"],
            ["Half pink, half blue", "A gown split down the middle", "Disney fans and costume contests"],
            ["Briar Rose", "Black bodice, grey skirt, white blouse, bare feet or flats", "Comfort and a cheaper build"],
          ],
        },
      },
      {
        heading: "Sleeping Beauty group",
        placement: "end",
        bullets: [
          "Prince Phillip: a red cape, a red-feathered hat and a sword.",
          "Maleficent: black horns, a black robe, green skin and a staff with a raven.",
          "Flora, Fauna and Merryweather: red, green and blue fairy dresses with pointed hats.",
          "A spinning wheel prop for the curse.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "moana-running-costume": {
    characterName: "Moana",
    updated: U,
    seoTitle: "Moana Running Costume: Race-Ready Top, Skirt, Hair & Necklace",
    metaDescription: "A Moana costume you can run a 5K, half or runDisney race in: moisture-wicking top, tapa-print running skirt, necklace, flower and hair tips, plus Maui, Heihei and Pua for your team.",
    h1Title: "Moana Running Costume Guide (5K to Half Marathon)",
    excerpt: "A race-ready Moana is a coral-red sports top, a tapa-print running skirt over compression shorts, the shell necklace, a flower and long curly hair secured for running.",
    intro: [
      "A Moana running costume needs to look like Moana and survive the miles: a coral-red or red-orange sports top, a cream-and-brown tapa-pattern running skirt over compression shorts, the shell necklace holding the heart of Te Fiti, a flower behind one ear and her long dark curly hair, braided or tied so it doesn't tangle. Everything should be moisture-wicking and tested on a long training run.",
      "This guide covers race-day fabrics, the hair, small details that read from a distance, race rules, and Maui, Heihei and Pua for a running team.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$40–$110" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Red top, tapa skirt and long curly hair" },
    ],
    items: [
      { name: "Red sports top", url: search("red orange sports bra crop top running"), note: "Moisture-wicking; coral-red to match Moana's top." },
      { name: "Moana running skirt", url: search("moana running skirt tapa print"), note: "Tapa or tribal print in cream and brown, with built-in shorts if possible." },
      { name: "Compression shorts", url: search("women compression running shorts"), note: "Under the skirt to stop chafing." },
      { name: "Moana necklace", url: search("moana heart of te fiti necklace"), note: "Shell locket with the green spiral stone." },
      { name: "Hair flower clip", url: search("hibiscus hair clip red"), note: "Pinned securely behind one ear." },
      { name: "Moana wig or curly hair extensions", url: search("moana wig curly black"), note: "Only for short races; braid your own hair for longer distances." },
      { name: "Running shoes", url: search("women running shoes"), note: "Your usual pair. Race day isn't the time to try new shoes." },
    ],
    dressingGuide: [
      { itemName: "Kit", steps: ["Compression shorts, skirt, sports top.", "Anti-chafe balm on seams and straps."] },
      { itemName: "Hair and details", steps: ["Loose low braid or half-up ponytail.", "Flower clip secured with a bobby pin.", "Necklace tucked or taped so it doesn't bounce."] },
    ],
    about: [
      "Moana is the Polynesian wayfinder of Disney's Moana (2016) and Moana 2 (2024), voiced by Auliʻi Cravalho. She sails beyond the reef with the demigod Maui to return the heart of Te Fiti, carried in her necklace.",
    ],
    faqs: [
      { question: "Can I run a race in a Moana costume?", answer: "Yes. Choose technical fabrics, wear compression shorts under the skirt, secure the hair and test everything on a long training run." },
      { question: "What's in Moana's necklace?", answer: "The heart of Te Fiti: a green spiral stone, kept in a shell locket." },
    ],
    sections: [
      {
        heading: "Race-day rules worth checking",
        placement: "top",
        bullets: [
          "Many races, including runDisney events, allow costumes but ban full masks and anything that covers your bib.",
          "Props that look like weapons may not be allowed. Maui's fishhook is best left for the finish photo.",
          "Make sure nothing trails or drags; long skirts and hair can trip others in a crowd.",
          "Pin your bib to the skirt or the front of the top where it stays visible.",
        ],
      },
      {
        heading: "Details that read from a distance",
        bullets: [
          "The red top and the tapa skirt pattern are what spectators see.",
          "A red or pink flower behind the ear.",
          "Draw small Maui-style tattoo patterns on a teammate's arms with body-safe eyeliner.",
          "A Heihei or Pua plush clipped to a hydration belt for photos.",
        ],
      },
      {
        heading: "A Moana running team",
        placement: "end",
        bullets: [
          "Maui: a brown tee printed with tattoo designs, a leaf skirt over shorts and a foam fishhook for the finish line.",
          "Heihei: a yellow-red-green rooster outfit, with eyes going in different directions.",
          "Pua: a pink pig ears headband and a pink shirt.",
          "Gramma Tala: a stingray print skirt and a flower crown.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "bo-katan-kryze-costume": {
    characterName: "Bo-Katan Kryze",
    updated: U,
    seoTitle: "Bo-Katan Kryze Costume: Blue Mandalorian Armor, Helmet & Red Hair",
    metaDescription: "Bo-Katan Kryze from The Mandalorian and The Clone Wars: blue-grey Mandalorian armor, the Nite Owl helmet, flight suit, jetpack, blasters and red hair, plus the Darksaber.",
    h1Title: "Bo-Katan Kryze Costume Guide (Star Wars)",
    excerpt: "Bo-Katan is blue-grey Mandalorian armor with the Nite Owl helmet, a dark flight suit, a jetpack, twin blasters and short red hair.",
    intro: [
      "Bo-Katan Kryze wears blue-grey Mandalorian armor over a dark flight suit, with a T-visor helmet marked with the Nite Owl design, a jetpack, gauntlets, a utility belt and two blasters. Under the helmet she has short red hair, which she shows often, so carrying the helmet is part of the look.",
      "This guide covers the armor and helmet, the hair, the Darksaber, and the Mandalorian group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$120–$300" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "Blue Mandalorian helmet with red hair" },
    ],
    items: [
      { name: "Bo-Katan helmet", url: search("bo katan helmet"), note: "Blue-grey T-visor helmet with the Nite Owl markings." },
      { name: "Mandalorian armor set", url: search("mandalorian armor set adult"), note: "Chest, shoulder and arm plates; repaint blue-grey if needed." },
      { name: "Black flight suit", url: search("black flight suit jumpsuit"), note: "Dark grey or black under the armor." },
      { name: "Mandalorian jetpack prop", url: search("mandalorian jetpack prop"), note: "Light foam versions are comfortable." },
      { name: "Red wig (short)", url: search("short red wig bob"), note: "Short, swept to the side." },
      { name: "Blaster props", url: search("star wars blaster toy"), note: "Two, holstered." },
      { name: "Utility belt", url: search("utility belt pouches black"), note: "With pouches." },
      { name: "Black boots", url: search("black combat boots women"), note: "Flat, lace-up." },
      { name: "Gloves", url: search("black tactical gloves"), note: "Black." },
    ],
    dressingGuide: [
      { itemName: "Base", steps: ["Flight suit, boots, gloves."] },
      { itemName: "Armor", steps: ["Chest and shoulder plates, belt with holsters, jetpack."] },
      { itemName: "Head", steps: ["Red wig; carry the helmet and put it on for action photos."] },
    ],
    about: [
      "Bo-Katan Kryze is a Mandalorian leader of the Nite Owls, voiced by Katee Sackhoff in The Clone Wars and Rebels and played by her in live action in The Mandalorian. She once held the Darksaber and fights to reclaim Mandalore.",
    ],
    faqs: [
      { question: "Who plays Bo-Katan?", answer: "Katee Sackhoff, who voiced her in animation and plays her in The Mandalorian." },
      { question: "What is the Darksaber?", answer: "A black-bladed lightsaber that symbolises the right to rule Mandalore." },
    ],
    sections: [
      {
        heading: "Painting armor Bo-Katan blue",
        placement: "top",
        bullets: [
          "Prime plastic or foam armor with a flexible primer.",
          "Spray a mid blue-grey base, then dry-brush silver on the edges for wear.",
          "Add dark grey wash in recesses for depth.",
          "Seal with matte varnish so it doesn't look shiny.",
        ],
      },
      {
        heading: "The Darksaber",
        paragraphs: ["A Darksaber prop (black blade with a white glowing edge) is an optional extra. Bo-Katan held it in The Clone Wars era and later fights for it in The Mandalorian. It makes a great photo prop."],
      },
      {
        heading: "Mandalorian group",
        placement: "end",
        bullets: ["Din Djarin in beskar with Grogu.", "The Armorer in gold and brown.", "Sabine Wren with colourful painted armor.", "Moff Gideon in black with the Darksaber."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "cad-bane-costume": {
    characterName: "Cad Bane",
    updated: U,
    seoTitle: "Cad Bane Costume: Wide-Brimmed Hat, Blue Mask, Breathing Tubes & Duster",
    metaDescription: "Star Wars bounty hunter Cad Bane: blue Duros mask with red eyes and breathing tubes, wide-brimmed hat, long brown duster coat, twin blasters, gloves and boots.",
    h1Title: "Cad Bane Costume Guide (Star Wars)",
    excerpt: "Cad Bane is a blue Duros face with red eyes, a wide-brimmed hat, breathing tubes at the cheeks, a long brown coat and two blasters.",
    intro: [
      "Cad Bane is a space-western bounty hunter: a blue-skinned Duros face with big red eyes, breathing tubes running from his cheeks, a wide-brimmed hat, a long brown duster coat over armor, gloves, boots and two blasters. The mask and the hat are the costume; everything else is a cowboy outfit.",
      "This guide covers the mask, the hat, building the coat look, and a Star Wars bounty hunter group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$100–$250" },
      { label: "Time to put on", value: "20 minutes" },
      { label: "What people recognise first", value: "Blue face, red eyes and the big hat" },
    ],
    items: [
      { name: "Cad Bane mask", url: search("cad bane mask"), note: "Blue Duros mask with red eyes and cheek tubes." },
      { name: "Wide-brimmed hat", url: search("wide brim western hat brown"), note: "Brown, flat and wide." },
      { name: "Cad Bane jacket (long duster)", url: search("long brown duster coat men"), note: "To the calf." },
      { name: "Armor vest", url: search("brown armor vest costume"), note: "Under the coat." },
      { name: "Cad Bane gun (twin blasters)", url: search("star wars blaster toy"), note: "Two, holstered at the hips." },
      { name: "Leather gloves", url: search("brown leather gloves men"), note: "Brown." },
      { name: "Brown boots", url: search("brown cowboy boots men"), note: "Tall." },
    ],
    dressingGuide: [
      { itemName: "Clothes", steps: ["Dark trousers, boots, armor vest, gun belt."] },
      { itemName: "Coat and head", steps: ["Duster, gloves, mask, then the hat sitting low."] },
    ],
    about: [
      "Cad Bane is a ruthless Duros bounty hunter from Star Wars: The Clone Wars, voiced by Corey Burton. He returns in The Bad Batch and in live action in The Book of Boba Fett (2022).",
    ],
    faqs: [
      { question: "What species is Cad Bane?", answer: "A Duros, with blue skin and red eyes." },
      { question: "Is Cad Bane in live action?", answer: "Yes, in The Book of Boba Fett (2022)." },
    ],
    sections: [
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Boba Fett in green Mandalorian armor.", "Fennec Shand in black armor.", "The Bad Batch clones.", "Hondo Ohnaka, the pirate."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "darth-revan-cosplay": {
    characterName: "Darth Revan",
    updated: U,
    seoTitle: "Darth Revan Cosplay: Mask, Hood, Robes, Belt & Red Lightsaber",
    metaDescription: "Darth Revan from Knights of the Old Republic: the iconic mask, deep hood and cape, layered dark robes and armor, belt, boots and lightsaber, with tips for the mask fit.",
    h1Title: "Darth Revan Cosplay Guide (Knights of the Old Republic)",
    excerpt: "Darth Revan is a dark metal mask under a deep hood, a long cape, layered black and brown robes and armor, a belt, boots and a lightsaber.",
    intro: [
      "Darth Revan is the mask and the hood. A dark metal mask with a vertical red-maroon panel, worn under a deep black hood with a long cape, over layered dark robes, armor plates, a wide belt with a hanging cloth, gloves and boots, with a lightsaber at the hip. Nothing else in Star Wars looks quite like it.",
      "This guide covers the mask fit, layering the robes, the lightsaber choice and the Knights of the Old Republic group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$120–$280" },
      { label: "Time to put on", value: "30 minutes" },
      { label: "What people recognise first", value: "The mask under a deep hood" },
    ],
    items: [
      { name: "Darth Revan mask", url: search("darth revan mask"), note: "The centrepiece. Check the eye slits for visibility." },
      { name: "Black outfit robe", url: search("darth revan cosplay costume"), note: "Hooded black robe: the base of the Revan silhouette." },
      { name: "Black hooded cape", url: search("black hooded cape long"), note: "A deep hood that frames the mask." },
      { name: "Armor vest", url: search("black armor vest costume"), note: "Chest and shoulder plates over the robes." },
      { name: "Wide belt with tabard", url: search("wide leather belt costume"), note: "With a long cloth panel hanging at the front." },
      { name: "Toy light-up sword (lightsaber)", url: search("red lightsaber"), note: "Red for Darth Revan; purple for the redeemed Revan." },
      { name: "Black gloves", url: search("black gloves men"), note: "Black." },
      { name: "Black boots", url: search("black knee high boots men"), note: "Tall." },
    ],
    dressingGuide: [
      { itemName: "Layers", steps: ["Dark under-robe, then armor plates, then the belt and tabard."] },
      { itemName: "Hood and mask", steps: ["Cape with the hood up, then the mask, then pull the hood forward."] },
    ],
    about: [
      "Revan is the central figure of BioWare's Star Wars: Knights of the Old Republic (2003). A Jedi who fell to the dark side as Darth Revan, he is later captured, his memory wiped, and becomes the player's character. He is part of the Star Wars Legends continuity.",
    ],
    faqs: [
      { question: "What colour is Revan's lightsaber?", answer: "Red as Darth Revan. Many cosplayers carry purple for the redeemed Revan." },
      { question: "Is Revan canon?", answer: "He belongs to Star Wars Legends, the continuity outside today's main canon." },
    ],
    sections: [
      {
        heading: "Fitting the mask under a hood",
        placement: "top",
        bullets: ["Wear a thin black balaclava under the mask so no skin shows.", "Adjust the strap so the mask sits level with your eyes.", "Pull the hood forward to just above the mask's top edge."],
      },
      {
        heading: "Who to bring",
        placement: "end",
        bullets: ["Darth Malak: a bald head and a metal jaw prosthetic.", "Bastila Shan: a yellow-orange outfit and a double-bladed saber.", "HK-47: a red-orange assassin droid."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "manjiro-sano-costume": {
    characterName: "Manjiro Sano (Mikey)",
    updated: U,
    seoTitle: "Mikey Costume (Manjiro Sano): Toman Uniform, Blond Hair & Taiyaki",
    metaDescription: "Tokyo Revengers' Mikey: the black Toman uniform worn like a cape, white or black inner shirt, blond hair, a calm stare and a taiyaki. Plus Draken and the Toman squad.",
    h1Title: "Manjiro Sano (Mikey) Costume Guide (Tokyo Revengers)",
    excerpt: "Mikey is the black Toman uniform jacket, often worn over his shoulders like a cape, matching trousers, short blond hair and a taiyaki in hand.",
    intro: [
      "Manjiro 'Mikey' Sano wears the black Tokyo Manji Gang (Toman) uniform, a long black tokkōfuku with gold embroidery, often draped over his shoulders like a cape, with matching trousers, sandals or sneakers, short blond hair (sometimes tied in a small top knot) and a calm, half-lidded stare. A taiyaki or dorayaki in hand is the fan-favourite detail.",
      "This guide covers the uniform, the hair, the way he wears the jacket, and the Toman group.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Easy" },
      { label: "Rough budget", value: "$60–$140" },
      { label: "Time to put on", value: "15 minutes" },
      { label: "What people recognise first", value: "Black Toman jacket worn like a cape" },
    ],
    items: [
      { name: "Manjiro Sano coat (Toman uniform)", url: search("tokyo revengers mikey cosplay toman uniform"), note: "Long black jacket and trousers with embroidery." },
      { name: "Mikey wig (short blond)", url: search("tokyo revengers mikey wig"), note: "Short, pale blond." },
      { name: "White inner shirt", url: search("white t shirt men"), note: "Under the jacket." },
      { name: "Black boots", url: search("black slide sandals men"), note: "Casual." },
      { name: "Taiyaki plush or prop", url: search("taiyaki plush"), note: "His favourite snack." },
    ],
    dressingGuide: [
      { itemName: "Uniform", steps: ["Shirt, trousers, then the jacket over the shoulders, arms not in the sleeves."] },
      { itemName: "Hair and attitude", steps: ["Wig, optional small top knot, half-lidded calm expression."] },
    ],
    about: [
      "Mikey is the leader of the Tokyo Manji Gang in Ken Wakui's Tokyo Revengers. Known as 'Invincible Mikey', he is laid-back and childlike off the street but terrifying in a fight. Takemichi time-travels to try to change Mikey's future.",
    ],
    faqs: [
      { question: "Why does Mikey wear his jacket like a cape?", answer: "It's his signature style as Toman's leader, a mix of confidence and casualness." },
      { question: "What is Mikey's favourite food?", answer: "Taiyaki and dorayaki; he's often shown eating sweets." },
    ],
    sections: [
      {
        heading: "Toman group",
        placement: "end",
        bullets: ["Draken: a tall braid on one side and a dragon tattoo on the temple.", "Takemichi Hanagaki: a blond pompadour and a nervous look.", "Chifuyu Matsuno: blond with black under-hair.", "Baji Keisuke: long black hair and fangs."],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  "miss-fortune-costume": {
    characterName: "Miss Fortune",
    updated: U,
    seoTitle: "Miss Fortune Costume (League of Legends): Pirate Coat, Hat & Twin Pistols",
    metaDescription: "League of Legends' Miss Fortune: long red pirate coat, tricorne hat, corset, fitted trousers, boots, long red hair and twin pistols, plus her skins and the Bilgewater group.",
    h1Title: "Miss Fortune Costume Guide (League of Legends)",
    excerpt: "Miss Fortune is a long red pirate coat, a tricorne hat, a corset, fitted trousers, tall boots, long red hair and two pistols.",
    intro: [
      "Miss Fortune, the bounty hunter of Bilgewater, is a long red pirate coat with gold trim, a tricorne hat, a corset, fitted trousers, tall boots, long wavy red hair and twin pistols. The hat and the two pistols are her silhouette.",
      "This guide covers her classic look, popular skins, the hair, the props, and the Bilgewater crew.",
    ],
    quickFacts: [
      { label: "Difficulty", value: "Moderate" },
      { label: "Rough budget", value: "$90–$200" },
      { label: "Time to put on", value: "25 minutes" },
      { label: "What people recognise first", value: "Tricorne hat and twin pistols" },
    ],
    items: [
      { name: "Miss Fortune outfit", url: search("miss fortune cosplay costume"), note: "Fastest complete option." },
      { name: "Long red pirate coat", url: search("red pirate coat women long"), note: "With gold trim." },
      { name: "Tricorne hat", url: search("tricorne pirate hat"), note: "Black or brown with gold trim." },
      { name: "Corset", url: search("black corset top"), note: "Over a white blouse or on its own." },
      { name: "Red wig (long wavy)", url: search("long wavy red wig"), note: "Long and voluminous." },
      { name: "Cosplay gun props (twin pistols)", url: search("toy flintlock pistol prop"), note: "Two, obvious toys." },
      { name: "Tall boots", url: search("tall black boots women"), note: "Over the knee works well." },
    ],
    dressingGuide: [
      { itemName: "Outfit", steps: ["Trousers, corset, boots, then the coat."] },
      { itemName: "Hat and hair", steps: ["Wig, hat tilted, pistols in hand or at the belt."] },
    ],
    about: [
      "Miss Fortune, Sarah Fortune, is a pirate captain and bounty hunter from Bilgewater in League of Legends. She seeks revenge on the pirate Gangplank, who killed her mother when she was a child.",
    ],
    faqs: [
      { question: "Who is Miss Fortune's rival?", answer: "Gangplank, the pirate lord of Bilgewater." },
      { question: "What are popular Miss Fortune skins?", answer: "Arcade, Star Guardian, Battle Bunny, Bewitching and many more." },
    ],
    sections: [
      {
        heading: "Classic or a skin?",
        placement: "top",
        table: {
          head: ["Skin", "Look"],
          rows: [["Classic", "Red pirate coat, tricorne hat, corset"], ["Arcade", "Retro game-themed outfit"], ["Star Guardian", "Magical-girl style"], ["Bewitching", "A witchy Halloween look"]],
        },
      },
      {
        heading: "Bilgewater crew",
        placement: "end",
        bullets: ["Gangplank: a pirate captain with an orange.", "Graves: a gunslinger with a shotgun.", "Twisted Fate: a gambler with cards.", "Illaoi: a priestess with tentacles."],
      },
    ],
  },
};
