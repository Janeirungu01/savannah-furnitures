import type { Product } from "../types";

export const seedProducts: Product[] = [
  {
    id: 1,
    name: "Amani 3-Seater Sofa",
    category: "sofas",
    price: 128000,
    onSale: true,
    salePrice: 97500,
    stock: 6,
    image: null,
    description:
      "A deep-seated fabric sofa built on a solid hardwood frame, upholstered in a warm bouclé that softens with use. Loose back cushions, tapered walnut-stained legs.",
  },
  {
    id: 2,
    name: "Nyota Corner Sofa",
    category: "sofas",
    price: 184000,
    onSale: false,
    stock: 3,
    image: null,
    description:
      "An L-shaped corner sofa designed for slow evenings — generous depth, high armrests, and a chaise long enough to stretch out on.",
  },
  {
    id: 3,
    name: "Zaidi Platform Bed",
    category: "beds",
    price: 96000,
    onSale: true,
    salePrice: 79000,
    stock: 8,
    image: null,
    description:
      "Low-profile platform bed in solid oak with a book-matched headboard. No box spring required.",
  },
  {
    id: 4,
    name: "Kito Upholstered Bed",
    category: "beds",
    price: 112000,
    onSale: false,
    stock: 4,
    image: null,
    description:
      "A channel-tufted headboard in bouclé fabric pairs with a sturdy slatted oak base.",
  },
  {
    id: 5,
    name: "Meza Dining Table — 6 Seater",
    category: "dining",
    price: 145000,
    onSale: true,
    salePrice: 118000,
    stock: 5,
    image: null,
    description:
      "Solid mahogany dining table with a hand-rubbed oil finish that deepens beautifully over years of family meals.",
  },
  {
    id: 6,
    name: "Duara Round Dining Set",
    category: "dining",
    price: 132000,
    onSale: false,
    stock: 2,
    image: null,
    description:
      "A round table with four matching chairs in ash, sized for compact dining rooms without feeling cramped.",
  },
  {
    id: 7,
    name: "Kazi Executive Desk",
    category: "office",
    price: 78000,
    onSale: true,
    salePrice: 61000,
    stock: 9,
    image: null,
    description:
      "A clean-lined executive desk with a cable-managed cavity and a single soft-close drawer.",
  },
  {
    id: 8,
    name: "Rudi Ergonomic Chair",
    category: "office",
    price: 34000,
    onSale: false,
    stock: 14,
    image: null,
    description:
      "Mesh-back task chair with adjustable lumbar support, armrests, and a five-year mechanism warranty.",
  },
  {
    id: 9,
    name: "Hazina Storage Cabinet",
    category: "storage",
    price: 64000,
    onSale: true,
    salePrice: 52000,
    stock: 7,
    image: null,
    description:
      "A tall storage cabinet in golden sandalwood veneer with adjustable interior shelving and soft-close doors.",
  },
  {
    id: 10,
    name: "Akiba Shoe Cabinet",
    category: "storage",
    price: 41000,
    onSale: false,
    stock: 11,
    image: null,
    description:
      "Slim-profile shoe cabinet that holds up to eighteen pairs behind a flip-down door front.",
  },
];
