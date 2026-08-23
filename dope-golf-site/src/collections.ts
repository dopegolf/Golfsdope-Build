export interface Collection {
  name: string;
  locale: string;
  blurb: string;
  /** Lifestyle image path (public/assets). */
  image: string;
  /** CSS custom accent for the card's color story. */
  accent: string;
  accent2: string;
}

export const collections: Collection[] = [
  {
    name: "Tour Black Label",
    locale: "The Flagship",
    blurb:
      "Blacked-out with gold accents. A flagship visual direction rooted in the Dope Golf movement.",
    image: "/assets/col-tour-black.jpg",
    accent: "#c9a227",
    accent2: "#5a4a12",
  },
  {
    name: "Desert Classic",
    locale: "Scottsdale, AZ",
    blurb:
      "Sun-baked ember tones inspired by Scottsdale and the Sonoran Desert. A concept color story still in development.",
    image: "/assets/col-desert-classic.jpg",
    accent: "#c8702a",
    accent2: "#5a2a0e",
  },
  {
    name: "Pinseeker",
    locale: "Palm City",
    blurb:
      "Coastal calm meets a dialed-in color story. A clean concept inspired by the course and the 19th hole.",
    image: "/assets/col-pinseeker.jpg",
    accent: "#2f9e8f",
    accent2: "#123f39",
  },
  {
    name: "Players Rope",
    locale: "Augusta",
    blurb:
      "Classic rope-brim inspiration in gold and black. A heritage-led concept still in development.",
    image: "/assets/col-players-rope.jpg",
    accent: "#3f7d3a",
    accent2: "#173a15",
  },
  {
    name: "Miami Vice",
    locale: "South Beach",
    blurb:
      "Neon-dusk energy with grown-up restraint. A concept color story designed to be noticed.",
    image: "/assets/col-miami-vice.jpg",
    accent: "#d6478f",
    accent2: "#4a1533",
  },
];
