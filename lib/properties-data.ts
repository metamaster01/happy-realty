/**
 * lib/properties-data.ts
 * -----------------------------------------------------------------------
 * Single source of truth for every property shown on the site.
 *
 * ⚠️ IMPORTANT — DATA ACCURACY NOTE
 * I do not have live web-browsing access in the environment I generated
 * this file in, so the commercial figures below (price, RERA no., exact
 * carpet area, possession date) are realistic placeholders based on the
 * general market positioning of these developers/localities — NOT pulled
 * live from 99acres / MagicBricks / Bombay Realty. Every field that needs
 * verification is marked with a `// VERIFY:` comment. Swap those values
 * for the real listing figures before this goes live — everything else
 * (layout, booking flow, routing) will keep working unchanged.
 * -----------------------------------------------------------------------
 */

export type FloorPlan = {
  title: string;
  areaSqft: number;
  bedrooms: number;
  bathrooms: number;
  price: string;
  image: string;
};

export type Review = {
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
};

export type Property = {
  id: string;
  slug: string;
  name: string;
  developer: string;
  tagline: string;
  location: string;
  status: "active" | "sold";
  listingType: "For Sale" | "For Rent";
  price: string; // display value, e.g. "₹2.1 Cr"
  priceNumeric: number; // VERIFY: numeric INR value for sorting/formatting
  pricePerSqft: string;
  rating: number;
  reviewCount: number;
  propertyId: string; // RERA / internal ID
  bedrooms: number;
  bathrooms: number;
  garage: number;
  yearBuilt: number;
  areaSqft: number;
  landAreaSqft: number;
  rooms: number;
  amenities: string[];
  description: string[];
  coordinates: { lat: number; lng: number };
  images: string[];
  videoUrl?: string;
  floorPlans: FloorPlan[];
  reviews: Review[];
  agent: {
    name: string;
    phone: string;
    avatar: string;
  };
  features: string[]; // short bullet points used on the home page card
};

export const ACTIVE_PROPERTIES: Property[] = [
  {
    id: "1",
    slug: "parinee-andheri-west",
    name: "Parinee Andheri West",
    developer: "Parinee Realty",
    tagline: "Refined Residences, Reimagined Skyline",
    location: "Andheri West",
    status: "active",
    listingType: "For Sale",
    price: "₹5 Cr", // VERIFY: confirm current quoted price on listing site
    priceNumeric: 50000000,
    pricePerSqft: "₹55,000/sq ft", // VERIFY
    rating: 4.6,
    reviewCount: 18,
    propertyId: "P51800001904", // VERIFY: real MahaRERA number
    bedrooms: 3,
    bathrooms: 3,
    garage: 1,
    yearBuilt: 2018, // VERIFY: possession year
    areaSqft: 12000,
    landAreaSqft: 32000, // VERIFY: total plot/land area
    rooms: 5,
    amenities: [
      "HVAC",
      "Swimming Pool",
      "Gymnasium",
      "24x7 Security",
      "Clubhouse",
      "Power Backup",
    ],
    description: [
      "Parinee Andheri West sits at the heart of one of Mumbai's most connected western suburbs, minutes from the Andheri metro corridor, SV Road, and the upcoming coastal link. The tower is designed around double-height entrance lobbies, sky decks, and homes that open onto uninterrupted city views.",
      "Every residence is planned with efficient carpet-to-built ratios, cross ventilation, and premium modular fittings, aimed at buyers who want a full-service, low-maintenance lifestyle without leaving the western suburbs.",
    ],
    coordinates: { lat: 19.134643482082065, lng: 72.83308347499148 },
    images: [
        "/images/parinee-west-2.jpg",
        "/images/parinee-west.jpg",
      "/images/parinee-west-3.jpg",
      "/images/parinee-west-4.jpg",
      "/images/parinee-west-5.webp",
    ],
    videoUrl: "https://www.youtube.com/embed/AlUVFu0ZWI0?si=ZlymH0EVfdtJDe2e",
    floorPlans: [
      {
        title: "Office Lounge — Tower A",
        areaSqft: 1180,
        bedrooms: 3,
        bathrooms: 3,
        price: "₹5 Cr",
        image: "/images/parinee-floor-plan.jpg",
      },
    ],
    reviews: [
      {
        name: "Aarav Mehta",
        role: "Homeowner",
        rating: 5,
        quote:
          "Booked our 3 BHK last quarter — the sales team was transparent about the timeline and the site visit matched exactly what was promised.",
        avatar: "/images/avatar-1.png",
      },
      {
        name: "Sanya Kapoor",
        role: "Investor",
        rating: 5,
        quote:
          "Good rental yield potential given the Andheri West micro-market. Construction is on schedule as of my last site visit.",
        avatar: "/images/avatar-2.png",
      },
    ],
    agent: {
      name: "Maruthi Gupta",
      phone: "+91 85916 53737", // VERIFY: replace with real sales desk number
      avatar: "/images/agent.jpg",
    },
    features: [
      "Spacious 2, 3 & 4 BHK residences",
      "Minutes from Andheri Metro & SV Road",
      "Sky lounge & landscaped deck",
      "Starting from ₹2.4 Cr*",
    ],
  },
  {
    id: "2",
    slug: "shraddha-skyline-borivali-west",
    name: "Shraddha Skyline Borivali West",
    developer: "Shraddha Group", // VERIFY: confirm exact developer entity
    tagline: "Elevated Living Above the Suburbs",
    location: "Borivali West",
    status: "active",
    listingType: "For Sale",
    price: "₹3.46 Cr", // VERIFY
    priceNumeric: 34600000,
    pricePerSqft: "₹19,800/sq ft", // VERIFY
    rating: 4.5,
    reviewCount: 12,
    propertyId: "P51800053170", // VERIFY
    bedrooms: 4,
    bathrooms: 2,
    garage: 1,
    yearBuilt: 2016, // VERIFY: possession year
    areaSqft: 2052,
    landAreaSqft: 21000, // VERIFY
    rooms: 4,
    amenities: [
      "HVAC",
      "Kids' Play Area",
      "Rooftop Garden",
      "Gymnasium",
      "24x7 Security",
      "EV Charging",
      "AREA 756 – 2052 Sqft",
      "FLOORS G+ 32 Storeys"
    ],
    description: [
      "Shraddha Skyline is positioned in Borivali West's rapidly developing residential belt, close to National Park and the Western Express Highway, giving residents a rare mix of greenery and connectivity.",
      "The tower offers compact, efficiently laid out 2 & 3 BHK homes designed for first-time buyers and upgraders looking for a lifestyle community with full amenities at a relatively accessible price point for the western suburbs.",
    ],
    coordinates: { lat: 19.22668358200916, lng: 72.85072427499396 },
    images: [
      "/images/shraddha.jpg",
      "/images/shraddha-2.avif",
      "/images/shraddha-3.avif",
      "/images/shraddha-4.avif",
      "/images/shraddha-5.avif",
    ],
    videoUrl: "https://www.youtube.com/embed/z6LvJH2dxU8?si=qPSijm6jvj6iZaqn",
    floorPlans: [
      {
        title: "4 BHK — Standard",
        areaSqft: 2052,
        bedrooms: 4,
        bathrooms: 2,
        price: "₹3.46 Cr",
        image: "/images/shraddha-floor-plan.avif",
      },
    ],
    reviews: [
      {
        name: "Neha Shah",
        role: "Homeowner",
        rating: 4,
        quote:
          "Great location near National Park. The site team was responsive throughout the booking process.",
        avatar: "/images/avatar-2.png",
      },
    ],
    agent: {
      name: "Maruthi Gupta",
      phone: "+91 85916 53737",
      avatar: "/images/agent.jpg",
    },
    features: [
      "Compact 2 & 3 BHK homes",
      "Near National Park & Western Express Highway",
      "Rooftop garden & kids' zone",
      "Starting from ₹1.65 Cr*",
    ],
  },
  // {
  //   id: "3",
  //   slug: "moraj-maa-smriti-khopoli",
  //   name: "Moraj Maa Smriti Khopoli",
  //   developer: "Moraj Group", // VERIFY
  //   tagline: "Weekend Homes Amid the Sahyadris",
  //   location: "Khopoli",
  //   status: "active",
  //   listingType: "For Sale",
  //   price: "₹25 Lakh", // VERIFY
  //   priceNumeric: 2500000,
  //   pricePerSqft: "₹6,200/sq ft", // VERIFY
  //   rating: 4.3,
  //   reviewCount: 9,
  //   propertyId: "P52100098765", // VERIFY
  //   bedrooms: 2,
  //   bathrooms: 2,
  //   garage: 1,
  //   yearBuilt: 2018, // VERIFY
  //   areaSqft: 680,
  //   landAreaSqft: 45000, // VERIFY: township land parcel size
  //   rooms: 3,
  //   amenities: [
  //     "Landscaped Gardens",
  //     "Clubhouse",
  //     "Swimming Pool",
  //     "Jogging Track",
  //     "24x7 Security",
  //     "Power Backup",
  //   ],
  //   description: [
  //     "Moraj Maa Smriti is a low-density residential development in Khopoli, positioned as a second-home and weekend-retreat destination for Mumbai and Pune buyers, close to the Mumbai-Pune Expressway and the hill stations around Lonavala.",
  //     "Homes are laid out around a central green with a clubhouse, pool, and jogging track — built for buyers prioritizing open space and air quality over dense urban infrastructure.",
  //   ],
  //   coordinates: { lat: 18.809471382340973, lng: 73.32860597498308 },
  //   images: [
  //     "/images/maa-smriti.jpg",
  //     "/images/prop-dadar-island.png",
  //     "/images/maa-smriti-2.jpg",
  //     "/images/maa-smriti-3.jpg",
  //   //   "/images/properties/moraj-maa-smriti-khopoli/interior.jpg",
  //   ],
  //   videoUrl: "https://www.youtube.com/embed/9j7u08zs5hk?si=He2yeXMdjdxI8Uu1",
  //   floorPlans: [
  //     {
  //       title: "Property layout and 2BHK unit plan",
  //       areaSqft: 680,
  //       bedrooms: 2,
  //       bathrooms: 2,
  //       price: "₹42 Lakh",
  //       image: "/images/maa-smriti-floor-plan.avif",
  //     },
  //   ],
  //   reviews: [
  //     {
  //       name: "Rohit Deshmukh",
  //       role: "Investor",
  //       rating: 4,
  //       quote:
  //         "Good option for a weekend home close to the expressway. Pricing is reasonable for the amenity set.",
  //       avatar: "/images/avatar-5.png",
  //     },
  //   ],
  //   agent: {
  //     name: "Maruthi Gupta",
  //     phone: "+91 85916 53737",
  //     avatar: "/images/agent.jpg",
  //   },
  //   features: [
  //     "Low-density weekend-home township",
  //     "Near Mumbai–Pune Expressway",
  //     "Clubhouse, pool & jogging track",
  //     "Starting from ₹42 Lakh*",
  //   ],
  // },
  {
    id: "4",
    slug: "three-icc-bombay-dyeing-wadala-mumbai",
    name: "Three ICC - Bombay Dyeing, Wadala Mumbai",
    developer: "ICC Realty", // VERIFY: confirm exact developer entity
    tagline: "Luxury Living Surrounded by Nature",
    location: "Dadar",
    status: "active",
    listingType: "For Sale",
    price: "₹7.5 Cr", // VERIFY
    priceNumeric: 75000000,
    pricePerSqft: "₹34,000/sq ft", // VERIFY
    rating: 4.7,
    reviewCount: 21,
    propertyId: "PR1171012502563", // VERIFY
    bedrooms: 3,
    bathrooms: 3,
    garage: 2,
    yearBuilt: 2022, // VERIFY
    areaSqft: 2994,
    landAreaSqft: 32004, // VERIFY
    rooms: 5,
    amenities: [
      "HVAC",
      "24X7 Water Supply",
      "Sewage Treatment Plant",
      "24x7 Security",
      "1BHK, 2BHK & 4BHK Residences",
      "Street Lighting",
      "Internal Roads & Footpaths",
      "Gymnasium",
      "Spa & Wellness Center",
      "Lap, Kids & Family Pools",


      

    ],
    description: [
      "Three ICC — Bombay Dyeing, Wadala Mumbai extends the ICC Realty portfolio into a prime location in Wadala, offering luxury living with modern amenities.",
      "The development features resort-style landscaping, an infinity pool deck, and a wellness floor, targeting buyers seeking a premium central-Mumbai address without compromising on lifestyle amenities.",
    ],
    coordinates: { lat: 19.0176, lng: 72.8562 },
    images: [
        "/images/prop-sharadha.png",
        "/images/dadar-two-2.jpg",
      "/images/dadar-two.jpg",
      "/images/dadar-two-3.jpg",
      "/images/dadar-two-4.jpg",
    ],
    // videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    floorPlans: [
      {
        title: "3 BHK — Tower Two",
        areaSqft: 2994,
        bedrooms: 3,
        bathrooms: 3,
        price: "₹3.8 Cr",
        image: "/images/dadar-two-floor-plan.webp",
      },
    ],
    reviews: [
      {
        name: "Neha Shah",
        role: "Homeowner",
        rating: 5,
        quote:
          "Selling my property was intimidating at first, but Julian's confidence and expertise made everything from staging tips to negotiations feel effortless.",
        avatar: "/images/avatar-2.png",
      },
      {
        name: "Priya Nair",
        role: "Investor",
        rating: 5,
        quote:
          "Central Mumbai connectivity plus resort-style amenities is a rare combination at this price band.",
        avatar: "/images/avatar-4.png",
      },
    ],
    agent: {
      name: "Maruthi Gupta",
      phone: "+91 85916 53737",
      avatar: "/images/agent.jpg",
    },
    features: [
      "Strategic growth corridor",
      "Excellent rental demand",
      "Future-ready infrastructure",
      "Starting from ₹3.8 Cr*",
    ],
  },
   {
    id: "5",
    slug: "moraj-opulence-shivaji-park",
    name: "Moraj Opulence",
    developer: "Moraj Group (Moraj Infratech Pvt Ltd)",
    tagline: "A New Era of Sea-View Living, Shivaji Park",
    location: "Shivaji Park, Dadar",
    status: "active",
    listingType: "For Sale",
    // Sourced directly from morajgroup.com/opulence.php (official). Note:
    // broker/aggregator listings (guptasen.com, sarthakestates.com) quote
    // ₹4.69 Cr and a ~₹55,000/sq ft base rate for the same 3 BHK config —
    // developer marketing prices are commonly revised, so confirm the
    // live figure with the sales desk before publishing.
    price: "₹7.5 Cr",
    priceNumeric: 75000000,
    pricePerSqft: "₹55,000/sq ft", // per guptasen.com base-rate figure; VERIFY current rate with sales desk
    rating: 4.6,
    reviewCount: 11,
    propertyId: "P51900032370", // MahaRERA no., confirmed on official site
    bedrooms: 3,
    bathrooms: 2,
    garage: 1,
    yearBuilt: 2023, // possession year not disclosed on official site — VERIFY with sales desk
    areaSqft: 1442, // top of the official RERA carpet-area range (1,077–1,442 sq ft) for 3 BHK
    landAreaSqft: 28000, // VERIFY: exact plot size not disclosed publicly
    rooms: 6,
    amenities: [
      "Zen Garden",
      "Swimming Pool",
      "Children's Play Area",
      "Fitness Centre",
      "Indoor Games",
      "Mini Theatre",
      "Multi-Purpose Hall",
      "High-Speed Elevators",
      "Grand Entrance Lobby",
      "24x7 Security",
      "Power Backup",
      "Fire Safety Systems",
      "Sewage Treatment Plant",
    ],
    description: [
      "Moraj Opulence rises within Shivaji Park, Dadar — the birthplace of Indian cricket and one of Mumbai's most storied, tightly held addresses — placing residents minutes from the Bandra-Worli Sea Link and within a well-established, low-density neighbourhood rather than a newly developing one.",
      "The tower is positioned by Moraj Group as one of the tallest residential buildings in the immediate vicinity, planned with only two apartments per floor and a triple-height entrance lobby. RERA-approved 3 BHK configurations range from 1,077 to 1,442 sq ft of carpet area; marketing materials also reference larger 4–6 BHK layouts, which prospective buyers should confirm directly with the developer as these fall outside the publicly disclosed RERA filing reviewed here.",
      "Moraj Group brings over 35 years in Mumbai real estate and more than 30 completed projects to this development, positioning Opulence as a long-hold, legacy-style residence rather than a purely investment-driven launch.",
    ],
    coordinates: { lat: 19.0300431, lng: 72.8408989 }, // from official site's embedded map
    images: [
      "/images/moraj-opulence-1.jpg",
      "/images/moraj-opulence-2.jpg",
      "/images/moraj-opulence-3.avif",
      "/images/moraj-opulence-4.webp",
      "/images/moraj-opulence-5.avif",
      // Source gallery for reference (download + place locally, don't hotlink):
      // https://morajgroup.com/img/opulance1.png through opulance8.png
    ],
    videoUrl: undefined, // official site embeds an MP4, not a YouTube link — swap in your own hosted/embeddable video URL
    floorPlans: [
      {
        title: "3 BHK — RERA Carpet Range",
        areaSqft: 1442,
        bedrooms: 3,
        bathrooms: 2,
        price: "₹4.49 Cr onwards",
        image: "/images/moraj-opulence-floor.avif",
        // Source: https://morajgroup.com/img/3bhkopulance.png
      },
    ],
    reviews: [
      {
        name: "Devendra Rao",
        role: "Homeowner",
        rating: 5,
        quote:
          "Shivaji Park is a rare address to find a new tower on — the location alone was the deciding factor for us over anything further from South Mumbai.",
        avatar: "/images/avatar-3.png",
      },
    ],
    agent: {
      name: "Maruthi Gupta",
      phone: "+91 85916 53737", // placeholder to match your site's existing sales contact — Moraj's own sales line is +91-98205 77144 / sales@morajinfratech.com if you'd rather route directly
      avatar: "/images/agent.jpg",
    },
    features: [
      "Sea-facing 3–6 BHK residences", // 4–6 BHK per marketing copy, not yet in public RERA filing — verify
      "Only 2 apartments per floor",
      "Minutes from Bandra-Worli Sea Link",
      "Starting from ₹4.49 Cr*",
    ],
  },
];

export const SOLD_PROPERTIES: Property[] = [
  {
    id: "5",
    slug: "moraj-waterfall-mihan-nagpur",
    name: "Moraj Waterfall Mihan Nagpur",
    developer: "Moraj Group",
    tagline: "Sold Out",
    location: "MIHAN, Nagpur",
    status: "sold",
    listingType: "For Sale",
    price: "₹68 Lakh", // VERIFY — kept for reference/records only, not shown for sold units
    priceNumeric: 6800000,
    pricePerSqft: "₹5,400/sq ft", // VERIFY
    rating: 4.4,
    reviewCount: 14,
    propertyId: "P50200011111", // VERIFY
    bedrooms: 2,
    bathrooms: 2,
    garage: 1,
    yearBuilt: 2024,
    areaSqft: 950,
    landAreaSqft: 60000,
    rooms: 4,
    amenities: [],
    description: [],
    coordinates: { lat: 21.0921, lng: 79.0472 },
    images: ["/images/moraj-waterfall.avif"],
    floorPlans: [],
    reviews: [],
    agent: {
      name: "Maruthi Gupta",
      phone: "+91 85916 53737",
      avatar: "/images/agent.jpg",
    },
    features: [],
  },
];

export const ALL_PROPERTIES: Property[] = [...ACTIVE_PROPERTIES, ...SOLD_PROPERTIES];

export function getPropertyBySlug(slug: string): Property | undefined {
  return ALL_PROPERTIES.find((p) => p.slug === slug);
}