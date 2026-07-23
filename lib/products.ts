export interface Product {
  name: string;
  price: number;
  icon: string; // emoji
  desc: string;
}

// Curtain packages shown in the Shop section.
export const products: Product[] = [
  {
    name: "Standard Cotton Set",
    price: 45,
    icon: "🏠",
    desc: "Budget Cotton fabric, single window, basic folds. Ideal for bedrooms and small spaces.",
  },
  {
    name: "Blackout Bedroom Package",
    price: 120,
    icon: "🌛",
    desc: "Premium blackout fabric with full installation. Perfect for complete darkness and privacy.",
  },
  {
    name: "Luxury Velvet Suite",
    price: 280,
    icon: "🌞",
    desc: "Premium velvet fabric, full room, professional installation and hardware included.",
  },
  {
    name: "Sheer Voile Living Room",
    price: 95,
    icon: "🌌",
    desc: "Elegant sheer voile for living and dining areas. Lets in light while maintaining privacy.",
  },
  {
    name: "Pure Silk Executive",
    price: 420,
    icon: "🌟",
    desc: "Top-of-the-range pure silk curtains for executive offices and luxury homes.",
  },
  {
    name: "Linen Office Package",
    price: 160,
    icon: "🌲",
    desc: "Premium linen curtains with hardware and installation. Designed for office environments.",
  },
];

// Material options for the price calculator (price per metre).
export const materials: { value: number; label: string }[] = [
  { value: 3, label: "$3 - Budget Cotton" },
  { value: 4, label: "$4 - Poly-Cotton Blend" },
  { value: 5, label: "$5 - Standard Linen" },
  { value: 6, label: "$6 - Premium Linen" },
  { value: 7, label: "$7 - Sheer Voile" },
  { value: 8, label: "$8 - Blackout Fabric" },
  { value: 9, label: "$9 - Velvet Light" },
  { value: 10, label: "$10 - Premium Velvet" },
  { value: 11, label: "$11 - Silk Blend" },
  { value: 12, label: "$12 - Pure Silk" },
];
