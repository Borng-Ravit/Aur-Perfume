export type Perfume = {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  notes: { top: string[]; middle: string[]; base: string[] };
  longevity: number; // 1-5
  moods: string[];
  occasions: string[];
  gender: "Unisex" | "Feminine" | "Masculine";
  sizes: number[];
  story: string;
  rating: number;
  reviews: number;
  badge?: string;
};

export const perfumes: Perfume[] = [
  {
    id: "noir-vetiver",
    name: "Noir Vétiver",
    brand: "Maison Auré",
    price: 142,
    image:
      "https://images.unsplash.com/photo-1598634222670-87c5f558119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Bergamot", "Pink Pepper"],
      middle: ["Iris", "Smoked Tea"],
      base: ["Vetiver", "Cedar", "Amber"],
    },
    longevity: 5,
    moods: ["Sexy & Bold", "Date Night"],
    occasions: ["Evening", "Winter"],
    gender: "Unisex",
    sizes: [5, 10, 30],
    story:
      "A smoked confession whispered after midnight. Vetiver carved from rain-soaked roots, drifting through warm amber and tea-stained air.",
    rating: 4.9,
    reviews: 318,
    badge: "Editor's Pick",
  },
  {
    id: "blanc-fleur",
    name: "Blanc Fleur",
    brand: "Côte d'Ivoire",
    price: 98,
    image:
      "https://images.unsplash.com/photo-1615160460366-2c9a41771b51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Lemon", "Mandarin"],
      middle: ["Jasmine", "Neroli"],
      base: ["White Musk", "Cotton"],
    },
    longevity: 3,
    moods: ["Fresh & Clean", "Office Signature"],
    occasions: ["Morning", "Spring"],
    gender: "Feminine",
    sizes: [5, 10, 30],
    story:
      "Linen left to dry in citrus groves. Bright, weightless, and utterly clean — the scent of a quiet Sunday.",
    rating: 4.7,
    reviews: 204,
  },
  {
    id: "ombre-rouge",
    name: "Ombre Rouge",
    brand: "Studio Lune",
    price: 168,
    image:
      "https://images.unsplash.com/photo-1608721279136-cd41b752fa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Saffron", "Rose Petal"],
      middle: ["Oud", "Leather"],
      base: ["Patchouli", "Vanilla"],
    },
    longevity: 5,
    moods: ["Sexy & Bold", "Luxury Everyday"],
    occasions: ["Evening", "Autumn"],
    gender: "Feminine",
    sizes: [10, 30],
    story:
      "A red shadow stretched across velvet. Saffron blooms over leather, the kind of scent that lingers in the doorway long after you've left.",
    rating: 4.8,
    reviews: 421,
    badge: "Limited",
  },
  {
    id: "verte-monsoon",
    name: "Verte Monsoon",
    brand: "Maison Auré",
    price: 124,
    image:
      "https://images.unsplash.com/photo-1553699357-fdefb876c402?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Green Mango", "Mint"],
      middle: ["Fig Leaf", "Vetiver"],
      base: ["Moss", "Sandalwood"],
    },
    longevity: 4,
    moods: ["Fresh & Clean", "Office Signature"],
    occasions: ["Day", "Summer"],
    gender: "Unisex",
    sizes: [5, 10, 30],
    story:
      "Rain on hot stone. The garden in Phnom Penh after the monsoon arrives — green, alive, gently humming.",
    rating: 4.6,
    reviews: 156,
  },
  {
    id: "doux-ambre",
    name: "Doux Ambre",
    brand: "Côte d'Ivoire",
    price: 156,
    image:
      "https://images.unsplash.com/photo-1705936118918-870095881e61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Honey", "Cardamom"],
      middle: ["Tonka", "Iris"],
      base: ["Amber", "Benzoin", "Musk"],
    },
    longevity: 5,
    moods: ["Luxury Everyday", "Date Night"],
    occasions: ["Evening", "Winter"],
    gender: "Unisex",
    sizes: [10, 30],
    story:
      "A slow afternoon, golden hour suspended in resin. Honeyed warmth that softens every edge.",
    rating: 4.9,
    reviews: 287,
    badge: "Bestseller",
  },
  {
    id: "bleu-azur",
    name: "Bleu Azur",
    brand: "Studio Lune",
    price: 112,
    image:
      "https://images.unsplash.com/photo-1732828912093-a776288edfed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Sea Salt", "Grapefruit"],
      middle: ["Lavender", "Geranium"],
      base: ["Driftwood", "Ambergris"],
    },
    longevity: 4,
    moods: ["Office Signature", "Fresh & Clean"],
    occasions: ["Day", "Summer"],
    gender: "Masculine",
    sizes: [5, 10, 30],
    story:
      "Salt drying on skin after the ocean. A clean, mineral pulse that feels like exhaling.",
    rating: 4.7,
    reviews: 342,
  },
  {
    id: "rose-nuit",
    name: "Rose de Nuit",
    brand: "Maison Auré",
    price: 184,
    image:
      "https://images.unsplash.com/photo-1640975972263-1f73398e943b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Black Pepper", "Raspberry"],
      middle: ["Bulgarian Rose", "Violet"],
      base: ["Oud", "Vanilla", "Musk"],
    },
    longevity: 5,
    moods: ["Date Night", "Sexy & Bold"],
    occasions: ["Evening", "Autumn"],
    gender: "Feminine",
    sizes: [10, 30],
    story:
      "Roses cut at midnight. Dark, jammy, narcotic — a perfume that arrives before you do.",
    rating: 4.9,
    reviews: 512,
    badge: "Trending",
  },
  {
    id: "lin-blanc",
    name: "Lin Blanc",
    brand: "Atelier Sud",
    price: 86,
    image:
      "https://images.unsplash.com/photo-1647507653704-bde7f2d6dbf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    notes: {
      top: ["Bergamot", "Rice"],
      middle: ["White Tea", "Mimosa"],
      base: ["White Musk", "Soft Wood"],
    },
    longevity: 3,
    moods: ["Fresh & Clean", "Office Signature"],
    occasions: ["Morning", "All Year"],
    gender: "Unisex",
    sizes: [5, 10, 30],
    story:
      "Soft, soaped skin. The first scent of a freshly-made bed in early light.",
    rating: 4.5,
    reviews: 188,
  },
];

export const moods = [
  { label: "Fresh & Clean", emoji: "❄︎", tone: "from-sky-200/10 to-emerald-100/10" },
  { label: "Date Night", emoji: "❧", tone: "from-rose-300/15 to-amber-200/10" },
  { label: "Office Signature", emoji: "✦", tone: "from-stone-200/10 to-zinc-300/10" },
  { label: "Sexy & Bold", emoji: "✺", tone: "from-red-400/15 to-amber-500/10" },
  { label: "Luxury Everyday", emoji: "❖", tone: "from-amber-300/15 to-stone-200/10" },
];

export const heroImage =
  "https://images.unsplash.com/photo-1743915834333-2d8ccf047ffc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600";

export const discoveryImage =
  "https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200";
