export type CategoryId = "sofas" | "beds" | "dining" | "office" | "storage";

export interface Category {
  id: CategoryId;
  label: string;
  swatch: string; // hex color used for the swatch chip / placeholder art
}

export interface Product {
  id: number;
  name: string;
  category: CategoryId;
  price: number; // regular price, in KES
  onSale: boolean;
  salePrice?: number; // only meaningful when onSale is true
  stock: number;
  description: string;
  image: string | null; // data URL or remote URL; null falls back to placeholder art
}

/** Shape used by the admin "add / edit product" form before it's saved. */
export interface ProductDraft {
  name: string;
  category: CategoryId;
  price: string;
  onSale: boolean;
  salePrice: string;
  stock: string;
  description: string;
  image: string | null;
}

export interface CartLine {
  productId: number;
  qty: number;
}
