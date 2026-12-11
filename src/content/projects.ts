export type Project = {
  id: string;
  title: string;
  room: string;
  place: string;
  finish: string;
  weeks: number;
  image: string;
  alt: string;
  summary: string;
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "ceiling-tv-wall",
    title: "A ceiling that glows",
    room: "Villa living room",
    place: "Sheikh Zayed",
    finish: "Super lux",
    weeks: 6,
    image: "/images/villa.jpg",
    alt: "Bright villa living room with a low cream sofa, built-in wall niches and a bronze pendant light",
    summary: "A double-height living room got a gypsum cove with hidden light and a TV wall with lit display niches.",
    scope: ["Gypsum cove, hidden LED", "TV wall with niches", "Porcelain slabs"],
  },
  {
    id: "open-kitchen",
    title: "The kitchen, opened up",
    room: "Apartment kitchen",
    place: "Beverly Hills, Sheikh Zayed",
    finish: "Lux",
    weeks: 5,
    image: "/images/kitchen.jpg",
    alt: "Open kitchen with a marble backsplash, grey island and two bar stools",
    summary: "We took down a wall, moved the plumbing and built an island so the kitchen faces the living room.",
    scope: ["Wall removed, pipes rerouted", "Quartz island", "Track lighting"],
  },
  {
    id: "walnut-suite",
    title: "Walnut and warm light",
    room: "Primary bedroom",
    place: "Allegria, Sheikh Zayed",
    finish: "Super lux",
    weeks: 4,
    image: "/images/bedroom.jpg",
    alt: "Bedroom with walnut panelling, a built-in wardrobe with glass doors and warm hidden lighting",
    summary: "Walnut panelling, a glass-front wardrobe with lit shelves and acoustic insulation to the floor above.",
    scope: ["Walnut panelling", "Lit glass wardrobe", "Acoustic insulation"],
  },
  {
    id: "marble-baths",
    title: "Book-matched marble",
    room: "Three bathrooms",
    place: "New Giza",
    finish: "Ultra lux",
    weeks: 7,
    image: "/images/bath.jpg",
    alt: "Marble bathroom with a white vessel basin, round brass-framed mirror and brass tap",
    summary: "Stripped to the slab, new pipes to the riser, then marble walls and brushed brass fixtures.",
    scope: ["Full strip-out", "Book-matched marble", "Brushed brass"],
  },
  {
    id: "clinic",
    title: "A calmer waiting room",
    room: "Dental clinic",
    place: "6th of October",
    finish: "Lux",
    weeks: 9,
    image: "/images/clinic.jpg",
    alt: "Clinic reception with a marble desk, wood slat wall and cube pendant lights",
    summary: "A marble reception desk, a wood slat wall and washable antibacterial finishes in four treatment rooms.",
    scope: ["Marble reception", "Wood slat wall", "Medical-grade finishes"],
  },
];
