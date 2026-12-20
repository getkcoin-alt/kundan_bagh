/**
 * Single source of truth for owner-approved restaurant content.
 * Empty values are intentional: do not fill them with sample business data.
 * Keep suppliedAddress internal until the owner confirms the exact Maps pin.
 */
export type Source = {
  kind: "owner" | "official";
  label: string;
  url?: string;
  verifiedOn: string;
};

export type OpeningHours = {
  days: Array<"Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday">;
  opens: string;
  closes: string;
  verified: boolean;
};

export type BusinessConfig = {
  name: string;
  tagline: string;
  previousName: string;
  description: string;
  logo: { src: string; alt: string; width: number; height: number };
  location: {
    city: string;
    region: string;
    country: string;
    streetAddress: string | null;
    postalCode: string | null;
    latitude: number | null;
    longitude: number | null;
    verified: boolean;
    suppliedAddress: string;
  };
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  openingHours: OpeningHours[];
  cuisines: string[];
  facilities: string[];
  priceRange: string | null;
  maps: {
    url: string | null;
    placeId: string | null;
    reviewUrl: string | null;
    embedUrl: string | null;
    searchUrl: string;
    verified: boolean;
  };
  socialProfiles: string[];
  menuPdfUrl: string | null;
  source: Source;
};

export const ownerSource: Source = {
  kind: "owner",
  label: "Owner-supplied Kundan Bagh build brief and official logo",
  verifiedOn: "2026-12-05",
};

export const business: BusinessConfig = {
  name: "Kundan Bagh",
  tagline: "The Dining Courtyard",
  previousName: "Papa’s Jawai Restaurant Cafe",
  description: "Kundan Bagh — The Dining Courtyard is a restaurant in Falna, Rajasthan, India.",
  logo: {
    src: "/images/kundan-bagh-logo.webp",
    alt: "Kundan Bagh — The Dining Courtyard official logo",
    width: 1280,
    height: 854,
  },
  location: {
    city: "Falna",
    region: "Rajasthan",
    country: "India",
    streetAddress: null,
    postalCode: null,
    latitude: null,
    longitude: null,
    verified: false,
    suppliedAddress: "Ranakpur Road, Shri Sela, Falna, Rajasthan 306701, India",
  },
  phone: null,
  whatsapp: null,
  email: null,
  openingHours: [],
  cuisines: [],
  facilities: [],
  priceRange: null,
  maps: {
    url: null,
    placeId: null,
    reviewUrl: null,
    embedUrl: null,
    searchUrl: "https://www.google.com/maps/search/?api=1&query=Papa%27s%20Jawai%20Restaurant%20Cafe%20Falna%20Rajasthan",
    verified: false,
  },
  socialProfiles: [],
  menuPdfUrl: "/menu/kundan-bagh-menu.pdf",
  source: ownerSource,
};

export type MenuItem = {
  id: string;
  name: string;
  nameHi?: string;
  description: string;
  descriptionHi?: string;
  price: number;
  currency: "INR";
  diet: "vegetarian" | "non-vegetarian" | "vegan" | null;
  popular: boolean;
  allergens: string[] | null;
  image: string | null;
  verified: boolean;
  source: Source;
};

export type MenuCategory = {
  id: string;
  name: string;
  nameHi?: string;
  description: string;
  verified: boolean;
  items: MenuItem[];
};

/** Owner-supplied menu; prices are INR amounts, not paise. */
export { menuCategories } from "./menu-data";

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: "ambience" | "interior" | "exterior" | "dining" | "food" | "occasions";
  caption: string;
  attribution: { name: string; url: string | null } | null;
  verified: boolean;
  source: Source;
};

/** Owner-authorized local assets only. Google Places photos stay transient. */
export const galleryPhotos: GalleryPhoto[] = [];

export type CustomerReview = {
  id: string;
  author: string;
  quote: string;
  sourceUrl: string;
  sourceLabel: string;
  permissionBasis: string;
  verified: boolean;
};
/** Publish only genuine, permitted quotations with a visible original source. */
export const customerReviews: CustomerReview[] = [];

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  verified: boolean;
  source: Source;
};

export const verifiedFaqs: FAQItem[] = [
  {
    id: "location",
    question: "Where is Kundan Bagh?",
    answer: "Kundan Bagh — The Dining Courtyard is in Falna, Rajasthan, India.",
    verified: true,
    source: ownerSource,
  },
  {
    id: "name",
    question: "Was Kundan Bagh previously called Papa’s Jawai Restaurant Cafe?",
    answer: "Yes. Kundan Bagh — The Dining Courtyard is the restaurant’s new name. It was previously listed as Papa’s Jawai Restaurant Cafe.",
    verified: true,
    source: ownerSource,
  },
];

export type NearbyAttraction = {
  id: string;
  name: string;
  kicker: string;
  description: string;
  sourceUrl: string;
  sourceLabel: string;
  mapsUrl: string;
  distanceKm: number | null;
  driveMinutes: number | null;
  routeVerified: boolean;
  visitNote: string;
};

export const nearbyAttractions: NearbyAttraction[] = [
  {
    id: "jawai-dam",
    name: "Jawai Dam",
    kicker: "Water & wilderness",
    description: "Jawai Dam is a reservoir in Rajasthan’s Pali region, associated with birdlife and the surrounding rocky landscape.",
    sourceUrl: "https://www.tourism.rajasthan.gov.in/pali.html",
    sourceLabel: "Rajasthan Tourism",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jawai%20Dam%20Rajasthan",
    distanceKm: null,
    driveMinutes: null,
    routeVerified: false,
    visitNote: "If your journey takes you through Falna, you can include Kundan Bagh in your dining plans. Check your route before travelling.",
  },
  {
    id: "jawai-region",
    name: "The Jawai region",
    kicker: "A landscape to explore",
    description: "The Jawai region is known for leopard sightings and birdwatching. Arrange safaris with an appropriate local operator.",
    sourceUrl: "https://www.tourism.rajasthan.gov.in/pali.html",
    sourceLabel: "Rajasthan Tourism",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jawai%20Rajasthan",
    distanceKm: null,
    driveMinutes: null,
    routeVerified: false,
    visitNote: "Plan your safari and meal times separately, and confirm restaurant hours before making a special trip.",
  },
  {
    id: "ranakpur",
    name: "Ranakpur Jain Temple",
    kicker: "Architecture & heritage",
    description: "Ranakpur’s Jain temple is celebrated for its marble architecture and intricately carved pillars, set within the Aravalli landscape.",
    sourceUrl: "https://www.tourism.rajasthan.gov.in/content/rajasthan-tourism/en/tourist-destinations/ranakpur-temple.html",
    sourceLabel: "Rajasthan Tourism",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ranakpur%20Jain%20Temple%20Rajasthan",
    distanceKm: null,
    driveMinutes: null,
    routeVerified: false,
    visitNote: "Travelling via Falna? Check the current route and plan your dining stop around your temple visit.",
  },
];
