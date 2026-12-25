import Hero04 from "@/components/shadcn-space/blocks/hero-04/hero";
import type { NavLinkItem } from "@/components/shadcn-space/blocks/hero-04/navbar";
import type {
  Moment,
  Room,
} from "@/components/shadcn-space/blocks/hero-04/data";

const navData: NavLinkItem[] = [
  { name: "Villas & Suites", href: "#" },
  { name: "Island Dining", href: "#" },
  { name: "Spa & Wellness", href: "#" },
  { name: "Special Offers", href: "#" },
];

const ASSETS = "https://images.shadcnspace.com/assets";
const RESORT = `${ASSETS}/landing-page/landing-page-08/landing-page-08`;

const SCENES = `${ASSETS}/hero-img`;

// One view of the resort at five times of day
const moments: Moment[] = [
  {
    id: "mist",
    label: "Sunrise",
    time: "06:00",
    title: "Breakfast on your private deck",
    note: "Fresh pastries, island coffee, a quiet start",
    image: `${SCENES}/hero-78-mist.webp`,
    alt: "Resort pool and island at a pink sunrise with thin mist",
  },
  {
    id: "pool",
    label: "Pool",
    time: "11:00",
    title: "A pool made for long days",
    note: "Infinity pool, shaded daybeds, poolside service",
    image: `${SCENES}/hero-78-pool.webp`,
    alt: "Resort infinity pool under a bright blue sky",
  },
  {
    id: "spa",
    label: "Spa",
    time: "16:00",
    title: "Unwind at the resort spa",
    note: "Signature massages in open air treatment rooms",
    image: `${SCENES}/hero-78-spa.webp`,
    alt: "Resort pool in a soft hazy afternoon light",
  },
  {
    id: "golden",
    label: "Sunset",
    time: "18:30",
    title: "Dinner at the pavilion",
    note: "Fresh seafood, cocktails, lanterns by the water",
    image: `${SCENES}/hero-78-golden.webp`,
    alt: "Orange sunset over the island with lanterns lit",
  },
  {
    id: "stars",
    label: "Stargazing",
    time: "22:00",
    title: "Quiet nights in your villa",
    note: "Evening turndown service under a sky full of stars",
    image: `${SCENES}/hero-78-stars.webp`,
    alt: "Glowing pool and warm villa lights under a starry sky",
  },
];

const rooms: Room[] = [
  {
    id: "lagoon-villa",
    name: "Lagoon Villa",
    view: "Lagoon",
    description: "Private deck over the water",
    image: `${RESORT}-appartment-04.webp`,
    alt: "Open villa with a long dining table and wide view",
    price: 420,
    size: "92 m²",
    maxGuests: 4,
  },
  {
    id: "sky-loft",
    name: "Sky Loft",
    view: "Sky",
    description: "Two floors under a tall window",
    image: `${RESORT}-appartment-02.webp`,
    alt: "Two level loft with a floating staircase",
    price: 560,
    size: "118 m²",
    maxGuests: 5,
  },
  {
    id: "garden-room",
    name: "Garden Room",
    view: "Garden",
    description: "Morning light and green all around",
    image: `${RESORT}-appartment-01.webp`,
    alt: "Bright room with wide windows facing greenery",
    price: 240,
    size: "46 m²",
    maxGuests: 2,
  },
  {
    id: "family-house",
    name: "Family House",
    view: "Courtyard",
    description: "Two bedrooms and an open kitchen",
    image: `${RESORT}-appartment-03.webp`,
    alt: "Apartment with an open kitchen and wooden floor",
    price: 330,
    size: "78 m²",
    maxGuests: 4,
  },
  {
    id: "horizon-suite",
    name: "Horizon Suite",
    view: "Pool",
    description: "A terrace that steps down to the water",
    image: `${ASSETS}/gallery/gallery-3-img-2.webp`,
    alt: "White suite with a long terrace beside a pool",
    price: 480,
    size: "96 m²",
    maxGuests: 3,
  },
  {
    id: "island-studio",
    name: "Island Studio",
    view: "Island",
    description: "The highest room, made for stargazing",
    image: `${ASSETS}/gallery/gallery-3-img-3.webp`,
    alt: "Tall studio building with balconies against the sky",
    price: 290,
    size: "52 m²",
    maxGuests: 2,
  },
];

const Hero04Page = () => {
  return <Hero04 navData={navData} moments={moments} rooms={rooms} />;
};

export default Hero04Page;
