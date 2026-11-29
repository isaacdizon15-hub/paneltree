import { ReadingTree } from "@/types/tree";

export const SAMPLE_TREES: ReadingTree[] = [
  {
    slug: "spider-man-secret-wars",
    title: "Spider-Man: Spider-Verse & Secret Wars",
    subtitle: "From Earth-616 & Ultimate origins to the multiversal collapse",
    primaryMedium: "Marvel",
    nodes: [
      {
        id: "sm-origin-616",
        position: { x: 220, y: 0 },
        data: {
          id: "sm-origin-616",
          title: "Spider-Man: Blue / Classic Origin",
          issueRange: "Amazing Fantasy #15 • Spider-Man: Blue #1–6",
          medium: "Marvel",
          universeTag: "Earth-616",
          minDepth: "core",
          summary:
            "Peter Parker's foundational origin and his early years with Gwen Stacy and Mary Jane, retold through Jeph Loeb and Tim Sale's emotional modern classic.",
          whyItMatters:
            "Sets the emotional core of Peter Parker before multiversal stakes escalate.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/459/spider-man_blue_2002_-_2003",
            },
          ],
          physicalEdition: {
            title: "Spider-Man: Blue (Gallery Edition)",
            format: "Hardcover",
            priceEstimate: "$39.99",
            affiliateUrl: "https://www.amazon.com/s?k=Spider-Man+Blue+Hardcover",
          },
        },
      },
      {
        id: "sm-ultimate-1610",
        position: { x: 600, y: 0 },
        data: {
          id: "sm-ultimate-1610",
          title: "Ultimate Spider-Man (Peter Parker)",
          issueRange: "Ultimate Spider-Man #1–39",
          medium: "Marvel",
          universeTag: "Earth-1610",
          minDepth: "fast",
          summary:
            "Brian Michael Bendis and Mark Bagley's modernized retelling of teenage Peter Parker—widely considered the best modern entry point for new readers.",
          whyItMatters:
            "Establishes the Ultimate Universe (Earth-1610) that later collides with Earth-616 in Secret Wars.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/466/ultimate_spider-man_2000_-_2009",
            },
          ],
          physicalEdition: {
            title: "Ultimate Spider-Man Omnibus Vol. 1",
            format: "Omnibus",
            priceEstimate: "$75.00",
            affiliateUrl:
              "https://www.amazon.com/s?k=Ultimate+Spider-Man+Omnibus+Vol+1",
          },
        },
      },
      {
        id: "sm-miles-intro",
        position: { x: 600, y: 200 },
        data: {
          id: "sm-miles-intro",
          title: "Miles Morales: Ultimate Comics Spider-Man",
          issueRange: "Ultimate Fallout #4 • Ultimate Comics Spider-Man #1–12",
          medium: "Marvel",
          universeTag: "Earth-1610",
          minDepth: "fast",
          summary:
            "Following the fall of Earth-1610's Peter Parker, young Miles Morales steps up with new powers (venom blast & camouflage) and a heavy legacy.",
          whyItMatters:
            "Essential introduction to Miles Morales—directly inspiring Into the Spider-Verse.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/13831/ultimate_comics_spider-man_2011_-_2013",
            },
          ],
          physicalEdition: {
            title: "Miles Morales: Spider-Man Omnibus Vol. 1",
            format: "Omnibus",
            priceEstimate: "$82.00",
            affiliateUrl:
              "https://www.amazon.com/s?k=Miles+Morales+Spider-Man+Omnibus+Vol+1",
          },
        },
      },
      {
        id: "sm-spider-men",
        position: { x: 410, y: 390 },
        data: {
          id: "sm-spider-men",
          title: "Spider-Men (First Crossover)",
          issueRange: "Spider-Men #1–5",
          medium: "Marvel",
          universeTag: "616 × 1610",
          minDepth: "core",
          summary:
            "Mysterio accidentally sends Earth-616 Peter Parker into Earth-1610, leading to the historic first meeting between Peter and Miles Morales.",
          whyItMatters:
            "Bridges both universes and sets up Miles' eventual move to the main Marvel continuity.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/16196/spider-men_2012",
            },
          ],
          physicalEdition: {
            title: "Spider-Men (Trade Paperback)",
            format: "TPB",
            priceEstimate: "$19.99",
            affiliateUrl: "https://www.amazon.com/s?k=Spider-Men+Bendis+TPB",
          },
        },
      },
      {
        id: "sm-superior",
        position: { x: 60, y: 200 },
        data: {
          id: "sm-superior",
          title: "Superior Spider-Man",
          issueRange: "Amazing Spider-Man #698–700 • Superior Spider-Man #1–31",
          medium: "Marvel",
          universeTag: "Earth-616",
          minDepth: "completionist",
          summary:
            "Otto Octavius swaps minds with a dying Peter Parker and vows to become a 'superior', ruthless Spider-Man using Spider-Bots and relentless tech.",
          whyItMatters:
            "Explains why Superior Spider-Man shows up as a major faction leader during Spider-Verse.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/17554/superior_spider-man_2013_-_2014",
            },
          ],
          physicalEdition: {
            title: "Superior Spider-Man Omnibus Vol. 1",
            format: "Omnibus",
            priceEstimate: "$78.00",
            affiliateUrl:
              "https://www.amazon.com/s?k=Superior+Spider-Man+Omnibus",
          },
        },
      },
      {
        id: "sm-spider-verse",
        position: { x: 220, y: 580 },
        data: {
          id: "sm-spider-verse",
          title: "Spider-Verse (Main Event)",
          issueRange: "Edge of Spider-Verse #2 • Amazing Spider-Man (2014) #9–15",
          medium: "Marvel",
          universeTag: "Multiverse",
          minDepth: "fast",
          summary:
            "Morlun and the Inheritors hunt Spider-Totems across every reality, forcing Earth-616 Peter, Miles, Spider-Gwen, and Spider-Ham to unite.",
          whyItMatters:
            "Introduces Spider-Gwen and establishes the multiversal Web of Life and Destiny.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/events/321/spider-verse",
            },
          ],
          physicalEdition: {
            title: "Spider-Verse / Spider-Geddon Omnibus",
            format: "Omnibus",
            priceEstimate: "$89.00",
            affiliateUrl:
              "https://www.amazon.com/s?k=Spider-Verse+Spider-Geddon+Omnibus",
          },
        },
      },
      {
        id: "sm-spider-gwen",
        position: { x: -40, y: 770 },
        data: {
          id: "sm-spider-gwen",
          title: "Spider-Gwen (Ghost-Spider)",
          issueRange: "Spider-Gwen (2015) #1–5 • #1–34",
          medium: "Marvel",
          universeTag: "Earth-65",
          minDepth: "completionist",
          summary:
            "On Earth-65, Gwen Stacy was bitten by the radioactive spider while Peter Parker became the Lizard. Punk rock aesthetics meet noir superhero drama.",
          whyItMatters:
            "Deepens Gwen's backstory and sets up her recurring role in multiversal crossovers.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/19692/spider-gwen_2015",
            },
          ],
          physicalEdition: {
            title: "Spider-Gwen: Ghost-Spider Omnibus",
            format: "Omnibus",
            priceEstimate: "$75.00",
            affiliateUrl: "https://www.amazon.com/s?k=Spider-Gwen+Omnibus",
          },
        },
      },
      {
        id: "sm-hickman-incursions",
        position: { x: 600, y: 580 },
        data: {
          id: "sm-hickman-incursions",
          title: "Time Runs Out (Incursions Prelude)",
          issueRange: "New Avengers (2013) #1–3 • Avengers #35–44",
          medium: "Marvel",
          universeTag: "616 × 1610",
          minDepth: "core",
          summary:
            "The multiverse is collapsing as Earth-616 and Earth-1610 hurtle toward a final Incursion. Reed Richards, Tony Stark, and Doctor Doom race to stop it.",
          whyItMatters:
            "Gives essential context for why Battleworld exists in Secret Wars (2015).",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/16451/new_avengers_2013_-_2015",
            },
          ],
          physicalEdition: {
            title: "Avengers by Jonathan Hickman Omnibus Vol. 2",
            format: "Omnibus",
            priceEstimate: "$85.00",
            affiliateUrl:
              "https://www.amazon.com/s?k=Avengers+by+Jonathan+Hickman+Omnibus+Vol+2",
          },
        },
      },
      {
        id: "sm-secret-wars-2015",
        position: { x: 410, y: 770 },
        data: {
          id: "sm-secret-wars-2015",
          title: "Secret Wars (2015)",
          issueRange: "Secret Wars #1–9",
          medium: "Marvel",
          universeTag: "Battleworld",
          minDepth: "fast",
          summary:
            "Earth-616 and Earth-1610 collide. God Emperor Doom rules the patchwork planet Battleworld, while Peter Parker and Miles Morales survive on the life raft.",
          whyItMatters:
            "The climactic event that permanently merges Miles Morales into Earth-616.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/events/323/secret_wars_2015",
            },
          ],
          physicalEdition: {
            title: "Secret Wars (2015) Paperback",
            format: "TPB",
            priceEstimate: "$24.99",
            affiliateUrl:
              "https://www.amazon.com/s?k=Secret+Wars+2015+Jonathan+Hickman",
          },
        },
      },
      {
        id: "sm-spider-geddon",
        position: { x: 220, y: 950 },
        data: {
          id: "sm-spider-geddon",
          title: "Spider-Geddon",
          issueRange: "Spider-Geddon #0–5",
          medium: "Marvel",
          universeTag: "Multiverse",
          minDepth: "completionist",
          summary:
            "The Inheritors escape their radioactive prison, forcing Miles Morales and PlayStation's Insomniac Spider-Man to lead a new Spider-Army.",
          whyItMatters:
            "Features PS4 Spider-Man's comic debut and expands the Spider-Verse roster.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/events/336/spider-geddon",
            },
          ],
          physicalEdition: {
            title: "Spider-Geddon (Trade Paperback)",
            format: "TPB",
            priceEstimate: "$24.99",
            affiliateUrl: "https://www.amazon.com/s?k=Spider-Geddon+TPB",
          },
        },
      },
      {
        id: "sm-new-ultimate-2024",
        position: { x: 600, y: 950 },
        data: {
          id: "sm-new-ultimate-2024",
          title: "Ultimate Spider-Man (2024)",
          issueRange: "Ultimate Invasion #1–4 • Ultimate Spider-Man (2024) #1+",
          medium: "Marvel",
          universeTag: "Earth-6160",
          minDepth: "fast",
          summary:
            "In a brand-new Ultimate Universe reshaped by the Maker, a 35-year-old married Peter Parker with kids chooses to reclaim his stolen destiny as Spider-Man.",
          whyItMatters:
            "The biggest modern Spider-Man hit—written by Jonathan Hickman & drawn by Marco Checchetto.",
          digitalLinks: [
            {
              platform: "Marvel Unlimited",
              url: "https://www.marvel.com/comics/series/38397/ultimate_spider-man_2024_-_present",
            },
          ],
          physicalEdition: {
            title: "Ultimate Spider-Man Vol. 1: Married With Children",
            format: "TPB",
            priceEstimate: "$17.99",
            affiliateUrl:
              "https://www.amazon.com/s?k=Ultimate+Spider-Man+Vol+1+Hickman",
          },
        },
      },
    ],
    edges: [
      {
        id: "e-616-sup",
        source: "sm-origin-616",
        target: "sm-superior",
        label: "616 Path",
        edgeType: "optional",
        minDepth: "completionist",
      },
      {
        id: "e-616-smen",
        source: "sm-origin-616",
        target: "sm-spider-men",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-1610-miles",
        source: "sm-ultimate-1610",
        target: "sm-miles-intro",
        label: "Torch Passed",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-miles-smen",
        source: "sm-miles-intro",
        target: "sm-spider-men",
        edgeType: "branch",
        minDepth: "core",
      },
      {
        id: "e-sup-sverse",
        source: "sm-superior",
        target: "sm-spider-verse",
        edgeType: "optional",
        minDepth: "completionist",
      },
      {
        id: "e-smen-sverse",
        source: "sm-spider-men",
        target: "sm-spider-verse",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-miles-sverse",
        source: "sm-miles-intro",
        target: "sm-spider-verse",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-sverse-gwen",
        source: "sm-spider-verse",
        target: "sm-spider-gwen",
        label: "Earth-65 Spin-Off",
        edgeType: "branch",
        minDepth: "completionist",
      },
      {
        id: "e-sverse-sw",
        source: "sm-spider-verse",
        target: "sm-secret-wars-2015",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-miles-inc",
        source: "sm-miles-intro",
        target: "sm-hickman-incursions",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-inc-sw",
        source: "sm-hickman-incursions",
        target: "sm-secret-wars-2015",
        label: "Final Incursion",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-sverse-sged",
        source: "sm-spider-verse",
        target: "sm-spider-geddon",
        edgeType: "optional",
        minDepth: "completionist",
      },
      {
        id: "e-sw-newult",
        source: "sm-secret-wars-2015",
        target: "sm-new-ultimate-2024",
        label: "New Ultimate Reboot",
        edgeType: "branch",
        minDepth: "fast",
      },
    ],
  },
  {
    slug: "dc-batman-multiverse",
    title: "Batman & DC Multiverse: Year One to Absolute",
    subtitle: "Gotham street-level classics colliding with Dark Multiverse crises",
    primaryMedium: "DC",
    nodes: [
      {
        id: "dc-year-one",
        position: { x: 260, y: 0 },
        data: {
          id: "dc-year-one",
          title: "Batman: Year One",
          issueRange: "Batman #404–407",
          medium: "DC",
          universeTag: "Prime Earth",
          minDepth: "fast",
          summary:
            "Frank Miller and David Mazzucchelli's definitive origin of Bruce Wayne's first year in Gotham alongside Lt. James Gordon.",
          whyItMatters:
            "The gold-standard starting point for modern Batman—directly inspiring Batman Begins and The Batman.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Batman: Year One (Deluxe Edition)",
            format: "TPB / Hardcover",
            priceEstimate: "$14.99",
            affiliateUrl: "https://www.amazon.com/s?k=Batman+Year+One",
          },
        },
      },
      {
        id: "dc-long-halloween",
        position: { x: 260, y: 190 },
        data: {
          id: "dc-long-halloween",
          title: "Batman: The Long Halloween",
          issueRange: "Batman: The Long Halloween #1–13",
          medium: "DC",
          universeTag: "Prime Earth",
          minDepth: "core",
          summary:
            "A year-long murder mystery where the Holiday killer strikes Gotham's crime families every month, leading to Harvey Dent's tragic transformation.",
          whyItMatters:
            "Bridges grounded detective noir with the rise of Gotham's supervillains.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Batman: The Long Halloween Deluxe",
            format: "Hardcover",
            priceEstimate: "$29.99",
            affiliateUrl: "https://www.amazon.com/s?k=Batman+Long+Halloween",
          },
        },
      },
      {
        id: "dc-flashpoint",
        position: { x: 620, y: 190 },
        data: {
          id: "dc-flashpoint",
          title: "Flashpoint (Timeline Fracture)",
          issueRange: "Flashpoint #1–5",
          medium: "DC",
          universeTag: "Flashpoint",
          minDepth: "fast",
          summary:
            "Barry Allen wakes up in a fractured timeline where Thomas Wayne is a ruthless gun-toting Batman and Atlanteans wage war on Amazons.",
          whyItMatters:
            "Reboots the DC Universe into the New 52 and introduces Thomas Wayne's Batman.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Flashpoint (Trade Paperback)",
            format: "TPB",
            priceEstimate: "$19.99",
            affiliateUrl: "https://www.amazon.com/s?k=Flashpoint+Geoff+Johns",
          },
        },
      },
      {
        id: "dc-court-of-owls",
        position: { x: 260, y: 380 },
        data: {
          id: "dc-court-of-owls",
          title: "Batman: The Court of Owls",
          issueRange: "Batman (2011) #1–11",
          medium: "DC",
          universeTag: "New 52",
          minDepth: "fast",
          summary:
            "Scott Snyder and Greg Capullo pit Batman against a secret society of Gotham elites and undead Talons who have ruled the city for centuries.",
          whyItMatters:
            "The best modern Batman run and sets up the Dark Multiverse mythology.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Batman by Scott Snyder & Greg Capullo Omnibus Vol. 1",
            format: "Omnibus",
            priceEstimate: "$75.00",
            affiliateUrl: "https://www.amazon.com/s?k=Batman+Snyder+Omnibus+1",
          },
        },
      },
      {
        id: "dc-dark-nights-metal",
        position: { x: 440, y: 570 },
        data: {
          id: "dc-dark-nights-metal",
          title: "Dark Nights: Metal",
          issueRange: "Dark Days • Dark Nights: Metal #1–6",
          medium: "DC",
          universeTag: "Dark Multiverse",
          minDepth: "core",
          summary:
            "Batman uncovers a nightmare Dark Multiverse beneath reality, unleashing seven evil Batmen led by The Batman Who Laughs.",
          whyItMatters:
            "Turns Batman lore cosmic and shatters the Source Wall around the DC Multiverse.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Dark Nights: Metal Omnibus",
            format: "Omnibus",
            priceEstimate: "$89.00",
            affiliateUrl: "https://www.amazon.com/s?k=Dark+Nights+Metal+Omnibus",
          },
        },
      },
      {
        id: "dc-death-metal",
        position: { x: 440, y: 760 },
        data: {
          id: "dc-death-metal",
          title: "Dark Nights: Death Metal",
          issueRange: "Dark Nights: Death Metal #1–7",
          medium: "DC",
          universeTag: "Omniverse",
          minDepth: "completionist",
          summary:
            "Wonder Woman leads the surviving heroes on a heavy-metal Earth to restore the DC Omniverse.",
          whyItMatters:
            "Unlocks the 'Elseworlds / Infinite Frontier' era where all DC continuity coexists.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Dark Nights: Death Metal Omnibus",
            format: "Omnibus",
            priceEstimate: "$79.00",
            affiliateUrl: "https://www.amazon.com/s?k=Dark+Nights+Death+Metal",
          },
        },
      },
      {
        id: "dc-absolute-batman",
        position: { x: 260, y: 950 },
        data: {
          id: "dc-absolute-batman",
          title: "Absolute Batman (2024)",
          issueRange: "DC All In Special #1 • Absolute Batman #1+",
          medium: "DC",
          universeTag: "Absolute Universe",
          minDepth: "fast",
          summary:
            "In a darker universe forged by Darkseid's energy, Bruce Wayne is a working-class civil engineer—no mansion, no butler, no billions—fighting a brutal Gotham.",
          whyItMatters:
            "DC's massive new alternate-universe hit alongside Absolute Wonder Woman & Superman.",
          digitalLinks: [
            {
              platform: "DC Universe Infinite",
              url: "https://www.dcuniverseinfinite.com",
            },
          ],
          physicalEdition: {
            title: "Absolute Batman Vol. 1",
            format: "TPB",
            priceEstimate: "$17.99",
            affiliateUrl: "https://www.amazon.com/s?k=Absolute+Batman+Vol+1",
          },
        },
      },
    ],
    edges: [
      {
        id: "e-dc-y1-lh",
        source: "dc-year-one",
        target: "dc-long-halloween",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-dc-y1-coo",
        source: "dc-year-one",
        target: "dc-court-of-owls",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-dc-lh-coo",
        source: "dc-long-halloween",
        target: "dc-court-of-owls",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-dc-fp-coo",
        source: "dc-flashpoint",
        target: "dc-court-of-owls",
        label: "New 52 Reboot",
        edgeType: "branch",
        minDepth: "fast",
      },
      {
        id: "e-dc-coo-metal",
        source: "dc-court-of-owls",
        target: "dc-dark-nights-metal",
        label: "Nth Metal Mystery",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-dc-metal-dm",
        source: "dc-dark-nights-metal",
        target: "dc-death-metal",
        edgeType: "main",
        minDepth: "completionist",
      },
      {
        id: "e-dc-coo-abs",
        source: "dc-court-of-owls",
        target: "dc-absolute-batman",
        label: "Elseworld Jump",
        edgeType: "branch",
        minDepth: "fast",
      },
      {
        id: "e-dc-dm-abs",
        source: "dc-death-metal",
        target: "dc-absolute-batman",
        edgeType: "branch",
        minDepth: "completionist",
      },
    ],
  },
  {
    slug: "jujutsu-kaisen",
    title: "Jujutsu Kaisen: Anime → Manga & Spin-Offs",
    subtitle: "Exact anime-to-manga jump points, arcs, and prequel lore",
    primaryMedium: "Manga",
    nodes: [
      {
        id: "jjk-vol0",
        position: { x: 120, y: 0 },
        data: {
          id: "jjk-vol0",
          title: "Jujutsu Kaisen 0 (Prequel)",
          issueRange: "Vol. 0 (Ch. 0.1–0.4) • JJK 0 Movie",
          medium: "Anime Jump",
          universeTag: "Prequel",
          minDepth: "fast",
          summary:
            "Yuta Okkotsu is haunted by his childhood friend Rika and enrolled at Tokyo Jujutsu High by Satoru Gojo—leading to Suguru Geto's Night Parade of a Hundred Demons.",
          whyItMatters:
            "Crucial setup for Yuta's return and Geto's fate before Shibuya.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100034",
            },
            {
              platform: "Viz Shonen Jump",
              url: "https://www.viz.com/shonenjump/chapters/jujutsu-kaisen",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen 0",
            format: "Manga Vol. 0",
            priceEstimate: "$9.99",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+0",
          },
        },
      },
      {
        id: "jjk-s1",
        position: { x: 480, y: 0 },
        data: {
          id: "jjk-s1",
          title: "Season 1: Cursed Child & Death Painting",
          issueRange: "Ch. 1–63 (Vol. 1–8) • Anime Ep. 1–24",
          medium: "Anime Jump",
          universeTag: "Main Canon",
          minDepth: "fast",
          summary:
            "Yuji Itadori swallows Sukuna's finger, joins Jujutsu High with Megumi and Nobara, and battles Mahito and the Kyoto Goodwill Event.",
          whyItMatters:
            "Anime Season 1 ends cleanly at Chapter 63—no skipped canon arcs.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100034",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 1–8 Bundle",
            format: "Manga Volumes",
            priceEstimate: "$68.00",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+1+8",
          },
        },
      },
      {
        id: "jjk-hidden-inv",
        position: { x: 300, y: 190 },
        data: {
          id: "jjk-hidden-inv",
          title: "Hidden Inventory / Premature Death",
          issueRange: "Ch. 65–78 (Vol. 8–9) • Anime S2 Ep. 1–5",
          medium: "Manga",
          universeTag: "Flashback",
          minDepth: "core",
          summary:
            "Gojo and Geto's teenage mission to protect the Star Plasma Vessel, shattered by Toji Fushiguro.",
          whyItMatters:
            "Explains Gojo's awakening, Toji's legacy, and why Geto turned against sorcerers.",
          digitalLinks: [
            {
              platform: "Viz Shonen Jump",
              url: "https://www.viz.com/shonenjump/chapters/jujutsu-kaisen",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 8 & 9",
            format: "Manga Volumes",
            priceEstimate: "$19.98",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+8",
          },
        },
      },
      {
        id: "jjk-shibuya",
        position: { x: 300, y: 380 },
        data: {
          id: "jjk-shibuya",
          title: "Shibuya Incident",
          issueRange: "Ch. 79–136 (Vol. 9–16) • Anime S2 Ep. 6–23",
          medium: "Anime Jump",
          universeTag: "Main Canon",
          minDepth: "fast",
          summary:
            "On Halloween night, curses seal Satoru Gojo inside the Prison Realm, unleashing Sukuna and plunging Japan into chaos.",
          whyItMatters:
            "Anime Season 2 ends right after Ch. 137—jump straight to Ch. 138 if switching from anime!",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100034",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 10–16",
            format: "Manga Volumes",
            priceEstimate: "$62.00",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+10",
          },
        },
      },
      {
        id: "jjk-light-novels",
        position: { x: -40, y: 380 },
        data: {
          id: "jjk-light-novels",
          title: "Light Novels: Summer of Ashes & Thorny Road",
          issueRange: "2 Side-Story Novels",
          medium: "Manga",
          universeTag: "Side Lore",
          minDepth: "completionist",
          summary:
            "Official slice-of-life and mission side stories featuring Yuji, Megumi, Nanami, and Gojo.",
          whyItMatters:
            "Great character moments before the relentless pace of the late-series arcs.",
          digitalLinks: [
            {
              platform: "Viz Media",
              url: "https://www.viz.com/jujutsu-kaisen",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen: Summer of Ashes, Autumn of Dust",
            format: "Light Novel",
            priceEstimate: "$11.99",
            affiliateUrl:
              "https://www.amazon.com/s?k=Jujutsu+Kaisen+Summer+of+Ashes",
          },
        },
      },
      {
        id: "jjk-extermination",
        position: { x: 300, y: 570 },
        data: {
          id: "jjk-extermination",
          title: "Itadori's Extermination (Post-S2 Jump)",
          issueRange: "Ch. 137–143 (Vol. 16)",
          medium: "Manga",
          universeTag: "Anime → Manga",
          minDepth: "fast",
          summary:
            "Yuta Okkotsu returns to Tokyo with orders to execute Yuji Itadori, while Choso and Yuki Tsukumo reveal Kenjaku's master plan.",
          whyItMatters:
            "Exact starting point for anyone finishing Anime Season 2.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100034",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 16",
            format: "Manga Volume",
            priceEstimate: "$9.99",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+16",
          },
        },
      },
      {
        id: "jjk-perfect-prep",
        position: { x: 640, y: 570 },
        data: {
          id: "jjk-perfect-prep",
          title: "Perfect Preparation",
          issueRange: "Ch. 144–158 (Vol. 17–18)",
          medium: "Manga",
          universeTag: "Main Canon",
          minDepth: "core",
          summary:
            "Maki Zenin confronts the Zenin Clan head-on, while Yuji and Megumi recruit Hakari from an underground fight club.",
          whyItMatters:
            "Major power-up for Maki and key allies recruited for the Culling Game.",
          digitalLinks: [
            {
              platform: "Viz Shonen Jump",
              url: "https://www.viz.com/shonenjump/chapters/jujutsu-kaisen",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 17–18",
            format: "Manga Volumes",
            priceEstimate: "$19.98",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+17",
          },
        },
      },
      {
        id: "jjk-culling-game",
        position: { x: 300, y: 760 },
        data: {
          id: "jjk-culling-game",
          title: "The Culling Game",
          issueRange: "Ch. 159–221 (Vol. 18–25)",
          medium: "Manga",
          universeTag: "Main Canon",
          minDepth: "fast",
          summary:
            "A nationwide battle royale among ancient reincarnated sorcerers across isolated colonies as our heroes race to free Gojo.",
          whyItMatters:
            "Introduces Higuruma, Kashimo, and leads directly into the final war.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100034",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 19–25",
            format: "Manga Volumes",
            priceEstimate: "$69.93",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+19",
          },
        },
      },
      {
        id: "jjk-fanbook",
        position: { x: -40, y: 760 },
        data: {
          id: "jjk-fanbook",
          title: "Official Fanbook & Gege Q&A",
          issueRange: "Databook",
          medium: "Manga",
          universeTag: "Lore Guide",
          minDepth: "completionist",
          summary:
            "Gege Akutami's breakdown of Domain Expansions, cursed technique mechanics, and character profiles.",
          whyItMatters:
            "Clarifies complex power-system rules before the final showdown.",
          digitalLinks: [
            {
              platform: "Viz Media",
              url: "https://www.viz.com/jujutsu-kaisen",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen: The Official Character Guide",
            format: "Hardcover / Databook",
            priceEstimate: "$19.99",
            affiliateUrl:
              "https://www.amazon.com/s?k=Jujutsu+Kaisen+Official+Character+Guide",
          },
        },
      },
      {
        id: "jjk-shinjuku",
        position: { x: 300, y: 950 },
        data: {
          id: "jjk-shinjuku",
          title: "Shinjuku Showdown (Finale)",
          issueRange: "Ch. 222–271 (Vol. 25–30)",
          medium: "Manga",
          universeTag: "Finale",
          minDepth: "fast",
          summary:
            "The ultimate clash of the strongest sorcerers in history, culminating in the final battle for the future of Jujutsu society.",
          whyItMatters:
            "The complete conclusion of the Jujutsu Kaisen manga.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100034",
            },
          ],
          physicalEdition: {
            title: "Jujutsu Kaisen Vol. 26–30",
            format: "Manga Volumes",
            priceEstimate: "$49.95",
            affiliateUrl: "https://www.amazon.com/s?k=Jujutsu+Kaisen+Vol+26",
          },
        },
      },
    ],
    edges: [
      {
        id: "e-jjk-0-shibuya",
        source: "jjk-vol0",
        target: "jjk-hidden-inv",
        label: "Geto Context",
        edgeType: "branch",
        minDepth: "core",
      },
      {
        id: "e-jjk-s1-hi",
        source: "jjk-s1",
        target: "jjk-hidden-inv",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-jjk-s1-shibuya",
        source: "jjk-s1",
        target: "jjk-shibuya",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-jjk-hi-shibuya",
        source: "jjk-hidden-inv",
        target: "jjk-shibuya",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-jjk-s1-ln",
        source: "jjk-s1",
        target: "jjk-light-novels",
        edgeType: "optional",
        minDepth: "completionist",
      },
      {
        id: "e-jjk-shibuya-ext",
        source: "jjk-shibuya",
        target: "jjk-extermination",
        label: "Anime S2 Ends Here",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-jjk-ext-pp",
        source: "jjk-extermination",
        target: "jjk-perfect-prep",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-jjk-ext-cg",
        source: "jjk-extermination",
        target: "jjk-culling-game",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-jjk-pp-cg",
        source: "jjk-perfect-prep",
        target: "jjk-culling-game",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-jjk-cg-fanbook",
        source: "jjk-culling-game",
        target: "jjk-fanbook",
        edgeType: "optional",
        minDepth: "completionist",
      },
      {
        id: "e-jjk-cg-shinjuku",
        source: "jjk-culling-game",
        target: "jjk-shinjuku",
        edgeType: "main",
        minDepth: "fast",
      },
    ],
  },
  {
    slug: "chainsaw-man-fujimoto",
    title: "Chainsaw Man & Fujimoto-Verse",
    subtitle: "Public Safety to Academy Saga—plus Tatsuki Fujimoto's one-shots",
    primaryMedium: "Manga",
    nodes: [
      {
        id: "csm-s1",
        position: { x: 300, y: 0 },
        data: {
          id: "csm-s1",
          title: "Part 1: Public Safety Intro (Anime S1)",
          issueRange: "Ch. 1–38 (Vol. 1–5) • Anime Ep. 1–12",
          medium: "Anime Jump",
          universeTag: "Part 1",
          minDepth: "fast",
          summary:
            "Denji merges with Pochita to become Chainsaw Man and joins Makima's Special Division 4, culminating in the Katana Man ambush.",
          whyItMatters:
            "Anime Season 1 ends at Chapter 38—jump straight to Ch. 39 (Bomb Girl Arc)!",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100037",
            },
          ],
          physicalEdition: {
            title: "Chainsaw Man Box Set (Vol. 1–11)",
            format: "Manga Box Set",
            priceEstimate: "$69.99",
            affiliateUrl: "https://www.amazon.com/s?k=Chainsaw+Man+Box+Set",
          },
        },
      },
      {
        id: "csm-reze",
        position: { x: 300, y: 190 },
        data: {
          id: "csm-reze",
          title: "Bomb Girl Arc (Post-S1 Jump)",
          issueRange: "Ch. 39–52 (Vol. 5–6) • Reze Movie",
          medium: "Manga",
          universeTag: "Anime → Manga",
          minDepth: "fast",
          summary:
            "Denji meets Reze, a mysterious café worker who turns out to be the Bomb Devil hybrid.",
          whyItMatters:
            "Exact continuation after Anime Season 1 and one of the most beloved arcs in Part 1.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100037",
            },
          ],
          physicalEdition: {
            title: "Chainsaw Man Vol. 5 & 6",
            format: "Manga Volumes",
            priceEstimate: "$19.98",
            affiliateUrl: "https://www.amazon.com/s?k=Chainsaw+Man+Vol+5",
          },
        },
      },
      {
        id: "csm-assassins",
        position: { x: 300, y: 380 },
        data: {
          id: "csm-assassins",
          title: "International Assassins & Gun Devil",
          issueRange: "Ch. 53–79 (Vol. 7–9)",
          medium: "Manga",
          universeTag: "Part 1",
          minDepth: "core",
          summary:
            "Assassins from around the world descend on Tokyo for Denji's heart, leading to Darkness Devil in Hell and the Gun Devil's arrival.",
          whyItMatters:
            "Contains the iconic Darkness Devil sequence and permanently alters Denji, Aki, and Power.",
          digitalLinks: [
            {
              platform: "Viz Shonen Jump",
              url: "https://www.viz.com/shonenjump/chapters/chainsaw-man",
            },
          ],
          physicalEdition: {
            title: "Chainsaw Man Vol. 7–9",
            format: "Manga Volumes",
            priceEstimate: "$29.97",
            affiliateUrl: "https://www.amazon.com/s?k=Chainsaw+Man+Vol+7",
          },
        },
      },
      {
        id: "csm-control",
        position: { x: 300, y: 570 },
        data: {
          id: "csm-control",
          title: "Control Devil Arc (Part 1 Finale)",
          issueRange: "Ch. 80–97 (Vol. 10–11)",
          medium: "Manga",
          universeTag: "Part 1 Finale",
          minDepth: "fast",
          summary:
            "Makima's true identity and centuries-long plan are unveiled in a shattering climax.",
          whyItMatters:
            "Completes Part 1 and sets the stage for Nayuta and Part 2.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100037",
            },
          ],
          physicalEdition: {
            title: "Chainsaw Man Vol. 10–11",
            format: "Manga Volumes",
            priceEstimate: "$19.98",
            affiliateUrl: "https://www.amazon.com/s?k=Chainsaw+Man+Vol+11",
          },
        },
      },
      {
        id: "csm-look-back",
        position: { x: -40, y: 570 },
        data: {
          id: "csm-look-back",
          title: "Look Back & Goodbye, Eri",
          issueRange: "Standalone One-Shots",
          medium: "Manga",
          universeTag: "Fujimoto-Verse",
          minDepth: "completionist",
          summary:
            "Tatsuki Fujimoto's critically acclaimed standalone manga about art, grief, and filmmaking between Part 1 and Part 2.",
          whyItMatters:
            "Essential companion reads if you love Fujimoto's cinematic pacing.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp",
            },
          ],
          physicalEdition: {
            title: "Look Back (Paperback)",
            format: "One-Shot",
            priceEstimate: "$12.99",
            affiliateUrl: "https://www.amazon.com/s?k=Look+Back+Fujimoto",
          },
        },
      },
      {
        id: "csm-part2",
        position: { x: 300, y: 760 },
        data: {
          id: "csm-part2",
          title: "Part 2: Academy Saga (Asa Mitaka)",
          issueRange: "Ch. 98+ (Vol. 12+)",
          medium: "Manga",
          universeTag: "Part 2",
          minDepth: "fast",
          summary:
            "High schooler Asa Mitaka becomes host to the War Devil Yoru, crossing paths with a battle-weary Denji.",
          whyItMatters:
            "Ongoing Part 2—shifts perspective to a dual protagonist dynamic.",
          digitalLinks: [
            {
              platform: "MANGA Plus",
              url: "https://mangaplus.shueisha.co.jp/titles/100037",
            },
          ],
          physicalEdition: {
            title: "Chainsaw Man Vol. 12",
            format: "Manga Volume",
            priceEstimate: "$11.99",
            affiliateUrl: "https://www.amazon.com/s?k=Chainsaw+Man+Vol+12",
          },
        },
      },
    ],
    edges: [
      {
        id: "e-csm-s1-reze",
        source: "csm-s1",
        target: "csm-reze",
        label: "Anime S1 Ends Here",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-csm-reze-assassins",
        source: "csm-reze",
        target: "csm-assassins",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-csm-reze-control",
        source: "csm-reze",
        target: "csm-control",
        edgeType: "main",
        minDepth: "fast",
      },
      {
        id: "e-csm-assassins-control",
        source: "csm-assassins",
        target: "csm-control",
        edgeType: "main",
        minDepth: "core",
      },
      {
        id: "e-csm-control-lb",
        source: "csm-control",
        target: "csm-look-back",
        label: "Author Interlude",
        edgeType: "optional",
        minDepth: "completionist",
      },
      {
        id: "e-csm-control-p2",
        source: "csm-control",
        target: "csm-part2",
        label: "Part 2 Begins",
        edgeType: "branch",
        minDepth: "fast",
      },
    ],
  },
];
