export type Project = {
  id: string;
  title: string;
  place: string;
  unit: string;
  area: string;
  finish: string;
  weeks: number;
  image: string;
  alt: string;
  summary: string;
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "garden-villa",
    title: "Garden villa",
    place: "Sheikh Zayed",
    unit: "Villa, from bare concrete",
    area: "420 m²",
    finish: "Super lux",
    weeks: 22,
    image: "/images/villa.jpg",
    alt: "Bright villa living room with a low cream sofa, built-in wall niches and a bronze pendant light",
    summary:
      "A family of five bought this villa as a concrete shell. They wanted it calm, bright and easy to keep clean with three children.",
    scope: [
      "Plaster, screed and waterproofing for all three floors",
      "Gypsum ceilings with hidden linear lighting",
      "Porcelain floors, marble stairs and entrance",
      "Built-in TV wall with display niches",
    ],
  },
  {
    id: "family-kitchen",
    title: "Family kitchen",
    place: "New Cairo",
    unit: "Apartment, semi-finished",
    area: "165 m²",
    finish: "Lux",
    weeks: 14,
    image: "/images/kitchen.jpg",
    alt: "Open kitchen with a marble backsplash, grey island and two bar stools",
    summary:
      "The developer delivered plaster and pipes. We redesigned the plan to open the kitchen onto the living room and finished the whole apartment around it.",
    scope: [
      "Moved the kitchen wall and rerouted plumbing",
      "Island with quartz top and integrated appliances",
      "Marble-look porcelain backsplash",
      "Lighting plan with dimmable track lights",
    ],
  },
  {
    id: "primary-suite",
    title: "Primary suite",
    place: "Mostakbal City",
    unit: "Duplex, from bare concrete",
    area: "240 m²",
    finish: "Super lux",
    weeks: 16,
    image: "/images/bedroom.jpg",
    alt: "Bedroom with walnut panelling, a built-in wardrobe with glass doors and warm hidden lighting",
    summary:
      "The upper floor of a duplex turned into a hotel-style suite: bedroom, walk-in wardrobe and bathroom behind one door.",
    scope: [
      "Walnut wall panelling and headboard",
      "Glass-front wardrobe with lit shelves",
      "Acoustic insulation between floors",
      "Smart lighting scenes on one switch",
    ],
  },
  {
    id: "marble-baths",
    title: "Marble bathrooms",
    place: "Zamalek",
    unit: "Apartment, renovation",
    area: "3 bathrooms",
    finish: "Ultra lux",
    weeks: 7,
    image: "/images/bath.jpg",
    alt: "Marble bathroom with a white vessel basin, round brass-framed mirror and brass tap",
    summary:
      "A 1960s apartment kept its high ceilings and lost its leaking pipes. Every bathroom was stripped to the slab and rebuilt.",
    scope: [
      "Full strip-out and new plumbing to the riser",
      "Book-matched marble walls",
      "Brushed brass fixtures",
      "Underfloor heating in the main bathroom",
    ],
  },
  {
    id: "clinic",
    title: "Dental clinic",
    place: "Heliopolis",
    unit: "Clinic, from bare concrete",
    area: "180 m²",
    finish: "Lux",
    weeks: 9,
    image: "/images/clinic.jpg",
    alt: "Clinic reception with a marble desk, wood slat wall and cube pendant lights",
    summary:
      "A reception, four treatment rooms and a sterilisation room, built to Ministry of Health requirements and finished in nine weeks.",
    scope: [
      "Medical gas and dedicated electrical lines",
      "Washable antibacterial wall finishes",
      "Marble reception desk and wood slat wall",
      "Handed over with all permits",
    ],
  },
];
