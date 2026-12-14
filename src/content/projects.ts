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
    id: "soft-living",
    title: "A living room in soft light",
    room: "Villa living room",
    place: "Sheikh Zayed",
    finish: "Super lux",
    weeks: 6,
    image: "/images/work/living.jpg",
    alt: "Cream living room with curved white sofas, a sculptural brass chandelier and a hidden light line along the ceiling",
    summary: "A gypsum ceiling with a hidden light line, warm white walls and a brass chandelier hung on its own reinforced point.",
    scope: ["Gypsum ceiling, hidden LED", "Chandelier point", "Porcelain floor"],
  },
  {
    id: "tv-wall",
    title: "The TV wall, built in",
    room: "Apartment living room",
    place: "Beverly Hills, Sheikh Zayed",
    finish: "Super lux",
    weeks: 5,
    image: "/images/work/tv-wall.jpg",
    alt: "White TV wall with oak side panels and lit open shelves, under a floating brass light sculpture",
    summary: "A panelled TV wall with oak sides and lit shelves, with every cable and socket hidden behind it.",
    scope: ["Panelled TV wall", "Lit oak shelves", "Concealed wiring"],
  },
  {
    id: "dining",
    title: "Dinner under brass",
    room: "Dining room",
    place: "Allegria, Sheikh Zayed",
    finish: "Ultra super lux",
    weeks: 6,
    image: "/images/work/dining.jpg",
    alt: "Dining room with a stone table, curved grey chairs and a long brass chandelier over it",
    summary: "A dining room with a recessed ceiling line, a long brass chandelier and a stone-topped sideboard wall.",
    scope: ["Recessed ceiling line", "Stone-topped sideboard", "Feature lighting"],
  },
  {
    id: "bedroom",
    title: "Dark glass, warm oak",
    room: "Primary bedroom",
    place: "New Giza",
    finish: "Super lux",
    weeks: 4,
    image: "/images/work/bedroom.jpg",
    alt: "Bedroom with a smoked-glass wardrobe wall, oak panelling, track lights and a soft white bed",
    summary: "A full-height smoked-glass wardrobe, oak wall panels, magnetic track lights and a soft upholstered headboard wall.",
    scope: ["Smoked-glass wardrobe", "Oak panelling", "Track lighting"],
  },
  {
    id: "bath",
    title: "Grey marble, one long niche",
    room: "Guest bathroom",
    place: "Sheikh Zayed",
    finish: "Super lux",
    weeks: 3,
    image: "/images/work/bath.jpg",
    alt: "Grey marble bathroom with a lit wall niche, wall-hung toilet, floating vanity and round mirror",
    summary: "Marble-look porcelain floor to ceiling, a lit niche along the shower wall and a floating oak vanity.",
    scope: ["Waterproofed walk-in shower", "Lit niche", "Wall-hung fixtures"],
  },
  {
    id: "handover",
    title: "Handed over, ready to live in",
    room: "Two-bedroom apartment",
    place: "6th of October",
    finish: "Lux",
    weeks: 8,
    image: "/images/work/handover-living.jpg",
    alt: "Finished apartment living room with light lines in the ceiling, a wood slat wall and polished porcelain floor",
    summary: "A whole apartment from bare concrete to keys: light-line ceilings, a wood slat wall, polished porcelain and new kitchen and baths.",
    scope: ["Full apartment", "Light-line ceilings", "Kitchen and two baths"],
  },
  {
    id: "kitchen",
    title: "Walnut and black",
    room: "Apartment kitchen",
    place: "Beverly Hills, Sheikh Zayed",
    finish: "Lux",
    weeks: 4,
    image: "/images/work/kitchen.jpg",
    alt: "Kitchen with walnut upper cabinets, light grey lower units, black handles and a lit backsplash",
    summary: "Walnut uppers with a glass cabinet, matte grey lowers and a light strip under every wall unit.",
    scope: ["Workshop-built units", "Under-cabinet light", "Rerouted plumbing"],
  },
];
