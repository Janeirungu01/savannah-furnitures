import type { Product } from "../types";
import { categoryMap } from "../data/categories";
import { categoryIcons } from "./Icons";

interface Props {
  product: Product;
  variant?: "card" | "thumb" | "modal";
}

export default function ProductMedia({ product, variant = "card" }: Props) {
  const category = categoryMap[product.category];
  const Icon = categoryIcons[product.category];
  const className = variant === "thumb" ? "admin-thumb" : variant === "modal" ? "modal-media" : "card-media";

  if (product.image) {
    return (
      <div className={className}>
        <img src={product.image} alt={product.name} />
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{ background: `linear-gradient(150deg, ${category.swatch} 0%, #221C16 130%)` }}
    >
      <Icon />
    </div>
  );
}
