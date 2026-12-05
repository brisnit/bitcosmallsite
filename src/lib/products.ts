/**
 * Product content.
 * Descriptions and size ranges come from the BITCO, Inc. trade show flyer and
 * the current BITCO website. Images are the approved BITCO product renders,
 * trimmed and scaled proportionally only — never edited.
 */
export type Product = {
  slug: string;
  name: string;
  /** Short line used on the homepage. */
  lede: string;
  /** Longer technical description for the Products page. */
  description: string;
  points: string[];
  sizes?: string;
  applications?: string[];
  image: { src: string; width: number; height: number; alt: string };
};

export const products: Product[] = [
  {
    slug: "pdc-bits",
    name: "PDC Bits",
    lede: "Fixed-cutter bits that shear rock instead of crushing it. Built for footage and rate of penetration in consistent formations.",
    description:
      "Fixed-cutter bits with polycrystalline diamond compact (PDC) cutters. A PDC bit shears rock rather than crushing it, which makes it a strong candidate for consistent formations where footage per bit and rate of penetration matter.",
    points: [
      "Multiple blade configurations and cutter counts",
      "PDC bit repair available",
      "Larger sizes available on request",
    ],
    sizes: '3-3/4" to 17-1/2"',
    applications: ["Oil & Gas", "Geothermal", "Exploration", "Water Well"],
    image: {
      src: "/products/pdc-bit.png",
      width: 925,
      height: 1415,
      alt: "BITCO PDC drill bit with fixed diamond cutters on steel blades and a threaded pin connection",
    },
  },
  {
    slug: "mill-tooth-bits",
    name: "Mill Tooth Bits",
    lede: "Tricone roller bits with steel teeth milled from the cone. The workhorse for softer ground.",
    description:
      "Three-cone roller bits with steel teeth milled directly from the cones. Mill tooth bits are the traditional choice for softer formations, where a longer, more aggressive tooth keeps the bit cutting.",
    points: [
      "Three-cone roller bit design",
      "Suited to softer formations",
      "Available alongside TCI tricones for all formation types",
    ],
    sizes: '1-15/16" to 36"',
    applications: ["Water Well", "Oil & Gas", "Mining", "Construction", "Geothermal"],
    image: {
      src: "/products/mill-tooth-bit.png",
      width: 1296,
      height: 1800,
      alt: "BITCO mill tooth tricone bit with three cones of milled steel teeth and a threaded pin",
    },
  },
  {
    slug: "tci-button-bits",
    name: "TCI / Button Bits",
    lede: "Tricone bits with tungsten carbide inserts for harder, more abrasive rock.",
    description:
      "Tricone bits with tungsten carbide inserts (TCI) — buttons — pressed into the cones. Used where formations are harder or more abrasive and steel teeth would wear too quickly.",
    points: [
      "Tungsten carbide insert cutting structure",
      "For harder and abrasive formations",
      "Available alongside mill tooth tricones",
    ],
    sizes: '1-15/16" to 36"',
    applications: ["Water Well", "Oil & Gas", "Mining", "Construction", "Geothermal"],
    image: {
      src: "/products/tci-button-bit.png",
      width: 1242,
      height: 1800,
      alt: "BITCO TCI tricone button bit with tungsten carbide inserts on three cones and a threaded pin",
    },
  },
  {
    slug: "hole-openers",
    name: "Hole Openers",
    lede: "Enlarge an existing pilot hole to the finished diameter you need. Built in-house, to any size.",
    description:
      "Hole openers enlarge an existing pilot hole to a larger finished diameter. BITCO builds custom hole openers in-house to the size the job requires — rotary cone, PDC and drag bit styles — and repairs them too.",
    points: [
      "Rotary cone, PDC and drag bit hole openers",
      "Manufactured in-house to any size required",
      "Hole opener repair and re-tipping",
    ],
    sizes: "Built to size — pilot and finished diameter confirmed per job",
    applications: ["Water Well", "Construction", "HDD", "Oil & Gas", "Geothermal"],
    image: {
      src: "/products/hole-opener.png",
      width: 660,
      height: 1498,
      alt: "BITCO hole opener with roller cone cutters around a central body, pilot stem above and base plate below",
    },
  },
  {
    slug: "bit-breakers",
    name: "Bit Breakers",
    lede: "Hold the bit steady in the rotary table while it is made up or broken out.",
    description:
      "A bit breaker seats in the rotary table and holds the bit securely while it is made up to, or broken out from, the drill string — so torque goes into the connection, not the cutting structure.",
    points: [
      "Matched to bit size and type",
      "Hinged, split-collar design",
      "Used wherever bits are made up and broken out",
    ],
    sizes: "Matched to bit size",
    image: {
      src: "/products/bit-breaker.png",
      width: 1241,
      height: 778,
      alt: "BITCO hinged bit breaker collar with chain and locking pin",
    },
  },
  {
    slug: "lifting-tools",
    name: "Lifting Tools",
    lede: "Lifters and handling tools built for your connections and your job.",
    description:
      "Lifters and handling tools for picking up and moving bits, subs and bottom-hole assembly components on the rig. Built to your needs and threaded to your connection.",
    points: [
      "Lifters and handling tools",
      "Threaded to Reg, I.F., X-Hole and other connections",
      "Built for your needs",
    ],
    sizes: "Built to your connection",
    image: {
      src: "/products/lifting-tool.png",
      width: 1800,
      height: 625,
      alt: "BITCO lifting tool with threaded pin, swivel body and lifting bail",
    },
  },
];

/** Additional offerings confirmed on BITCO's trade show flyer. */
export const moreOfferings = [
  {
    name: "Drag Bits",
    text: 'Standard sizes 3-1/2" to 22", with custom sizing available. For soft to medium formations.',
  },
  {
    name: "Down-the-Hole Hammers & Bits",
    text: "Complete DTH air hammer assemblies and bits. Hammer oil and replacement parts in stock.",
  },
  {
    name: "Custom Stabilizers",
    text: "Built to your exact specifications, in any size, for borehole stability.",
  },
  {
    name: "Custom Subs & Adapters",
    text: "Crossover subs, fishing subs, lift subs, pup joints and BHA adapters — made to order.",
  },
  {
    name: "Bit Repair & Re-tipping",
    text: "Hole opener and tricone re-tipping, drag bit rewings, PDC repair and full reconditioning.",
  },
  {
    name: "Threading",
    text: "Reg, I.F., X-Hole — any connection made.",
  },
] as const;

export const industries = [
  {
    name: "Water Well",
    text: "Domestic, agricultural and municipal wells — from valley alluvium to hard rock.",
  },
  {
    name: "Oil & Gas",
    text: "Conventional and workover programs where connections and availability have to line up.",
  },
  {
    name: "Mining",
    text: "Production, blasthole and dewatering work where uptime and cost per foot matter.",
  },
  {
    name: "Construction",
    text: "Caissons, piers, anchors and foundation work, where hole diameter leads the design.",
  },
  {
    name: "Geothermal",
    text: "Geothermal programs that depend on repeatable hole quality and consistent tooling.",
  },
  {
    name: "Exploration",
    text: "Mineral exploration programs where depth and recovery matter as much as speed.",
  },
] as const;
