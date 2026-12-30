export const menuCategories = [
  {
    id: "signature-bowls",
    label: "Signature Bowls",
    image: "/marketing/menu/menu-signature-2026.webp",
    width: 1672,
    height: 941,
    alt: "Signature Bowls — Cherries Earthquake, Volcano Eruption, Twister Flavor, Tsunami Mango, Swirl Açaí, Strawberry Storm, North Pole y Snow Coconut. SM $8.99, LG $10.99.",
  },
  {
    id: "premium-bowls",
    label: "Premium Bowls",
    image: "/marketing/menu/menu-premium-2026.webp",
    width: 1672,
    height: 941,
    alt: "Premium Bowls — Tropical Summer, Nutella Flood, Pistachio Cyclone y Lotus. SM $10.50, LG $11.99.",
  },
  {
    id: "coco-mango",
    label: "Coco & Mango Luxury",
    image: "/marketing/menu/menu-coco-mango-2026.webp",
    width: 1672,
    height: 941,
    alt: "Coco & Mango Luxury — Sunny, Mango Galaxis, Mango Eclipse e Iceberg. SM $8.99, LG $10.99.",
  },
  {
    id: "baby-chia",
    label: "Baby & Chia",
    image: "/marketing/menu/menu-baby-chia-2026.webp",
    width: 1672,
    height: 941,
    alt: "Baby Açaí Bowls a $5.00 cada uno y Chia Puddings a $4.25 cada uno.",
  },
  {
    id: "drinks",
    label: "Pumping the Shake",
    image: "/marketing/menu/menu-pumping-the-shake-2026.webp",
    width: 1671,
    height: 941,
    alt: "Pumping the Shake — 18 sabores de shakes por $7.50 cada uno y cuatro Fruit Blends Smoothies: Açaí, Pitaya, Mango y Strawberry Banana.",
  },
] as const;

export type MenuCategoryId = (typeof menuCategories)[number]["id"];
