export type Product = {
  id: string;
  name: string;
  photos: string[];   // 👈 multiple photos for each
  accent?: string;
};

export const products: Product[] = [
  // 👕 CHILDREN COLLECTION
  {
    id: "child1",
    name: "Children Collection",
    photos: [
      "/images/Children/front.jpg",
      "/images/Children/side.jpg",
      "/images/Children/back.jpg",
    ],
    accent: "Stylish and playful custom-made outfits for kids — perfect for birthdays, weddings, and formal occasions.",
  },

  // 👔 MEN’S SUIT COLLECTION
  {
    id: "men1",
    name: "Men’s Suit Collection",
    photos: [
      "/images/mensuit/front.jpg",
      "/images/mensuit/side.jpg",
      "/images/mensuit/back.jpg",
    ],
    accent: "Tailored suits that redefine elegance — from corporate looks to wedding classics.",
  },

  // 🟢 TRADITIONAL COLLECTION
  {
    id: "trad1",
    name: "Traditional Collection",
    photos: [
      "/images/Traditional/front.jpg",
      "/images/Traditional/side.jpg",
      "/images/Traditional/back.jpg",
    ],
    accent: "Inspired by African heritage — handmade attire for both men and women designed to impress.",
  },
];
