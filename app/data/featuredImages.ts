/*
  Featured property photos, shared by the home page carousel and the gallery.
  Files live in /public/assets/imgs/gallery/featured (WebP, max 1600px wide).
  The array order is the order the home carousel plays them in.
*/

export type FeaturedCategory =
  | "Exterior"
  | "Rooms"
  | "Pool"
  | "Murals"
  | "Bathrooms";

export interface FeaturedImage {
  slug: string;
  src: string;
  /* 640px-wide version for thumbnails and grid cards */
  thumb: string;
  title: string;
  caption: string;
  category: FeaturedCategory;
  /* Portrait / near-square shots are shown uncropped over a blurred backdrop in the carousel */
  portrait: boolean;
}

const BASE = "/assets/imgs/gallery/featured";

const RAW: Omit<FeaturedImage, "src" | "thumb">[] = [
  {
    slug: "indoor-swimming-pool",
    title: "Indoor Swimming Pool",
    caption: "Twin cascade fountains, warm lighting and terracotta jaali screens.",
    category: "Pool",
    portrait: true,
  },
  {
    slug: "exterior-kangaroo-mural",
    title: "The Outback Façade",
    caption: "Hand-painted kangaroos and golden desert across every floor.",
    category: "Exterior",
    portrait: true,
  },
  {
    slug: "room-coastal-balcony",
    title: "Balcony Deluxe Room",
    caption: "Sliding glass doors open onto a leafy private balcony.",
    category: "Rooms",
    portrait: false,
  },
  {
    slug: "melbourne-mural-lounge",
    title: "Melbourne Mural Lounge",
    caption: "Flinders Street Station, painted wall-to-wall. G'day mate!",
    category: "Murals",
    portrait: false,
  },
  {
    slug: "exterior-front-signage",
    title: "Welcome to The Aussie House",
    caption: "Rooms & swimming pool, under the Southern Cross.",
    category: "Exterior",
    portrait: true,
  },
  {
    slug: "room-emerald-suite",
    title: "Emerald Suite",
    caption: "Fluted green frames, gold leaf accents and a glowing egg mirror.",
    category: "Rooms",
    portrait: false,
  },
  {
    slug: "bathroom-black-gold",
    title: "Black & Gold Bath",
    caption: "Gold-veined onyx walls with a backlit niche.",
    category: "Bathrooms",
    portrait: true,
  },
  {
    slug: "exterior-koala-tower",
    title: "Koala Tower",
    caption: "A billabong mural with koalas, kookaburras and roos.",
    category: "Exterior",
    portrait: true,
  },
  {
    slug: "room-coke-mirror",
    title: "Retro Teal Room",
    caption: "Velvet teal headboard and a vintage cola-sign mirror.",
    category: "Rooms",
    portrait: false,
  },
  {
    slug: "kitchenette-blossom-mural",
    title: "Blossom Kitchenette",
    caption: "Cherry-blossom mural, fridge and a sunny breakfast table.",
    category: "Murals",
    portrait: true,
  },
  {
    slug: "room-plum-retreat",
    title: "Plum Retreat",
    caption: "Soft plum drapes, a work desk and plush white linen.",
    category: "Rooms",
    portrait: false,
  },
  {
    slug: "bathroom-sapphire-marble",
    title: "Sapphire Marble Bath",
    caption: "Blue and gold marble with warm wood flooring.",
    category: "Bathrooms",
    portrait: true,
  },
  {
    slug: "room-bottle-mirror",
    title: "Bottle Mirror Room",
    caption: "Playful backlit mirror, marble floors and swan towel art.",
    category: "Rooms",
    portrait: true,
  },
  {
    slug: "kangaroo-door-balcony",
    title: "Kangaroo Door",
    caption: "A beach-side kangaroo guards the way to the balcony.",
    category: "Murals",
    portrait: false,
  },
  {
    slug: "room-emerald-window",
    title: "Garden View Room",
    caption: "Arched windows looking out over the treetops.",
    category: "Rooms",
    portrait: false,
  },
  {
    slug: "gday-mate-archway",
    title: "G'Day Mate Archway",
    caption: "A cheeky kangaroo greets you at every doorway.",
    category: "Murals",
    portrait: true,
  },
  {
    slug: "room-brick-balcony",
    title: "Brick Wall Studio",
    caption: "Exposed brick, mini fridge and balcony seating.",
    category: "Rooms",
    portrait: true,
  },
  {
    slug: "bathroom-onyx-gold-marble",
    title: "Onyx Marble Bath",
    caption: "Black, white and gold marble with a palm-leaf door.",
    category: "Bathrooms",
    portrait: true,
  },
];

export const FEATURED_IMAGES: FeaturedImage[] = RAW.map((img) => ({
  ...img,
  src: `${BASE}/${img.slug}.webp`,
  thumb: `${BASE}/thumbs/${img.slug}.webp`,
}));
