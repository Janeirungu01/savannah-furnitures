import type { Product } from "../types";
import { categoryMap } from "../data/categories";
import { categoryIcons } from "./Icons";

interface Props {
  product: Product;
  variant?: "card" | "thumb" | "modal";
}

const sizeClasses: Record<NonNullable<Props["variant"]>, string> = {
  card: "relative flex aspect-square items-center justify-center overflow-hidden [&>svg]:h-[46%] [&>svg]:w-[46%] [&>img]:h-full [&>img]:w-full [&>img]:object-cover",
  thumb:
    "flex h-11 w-11 items-center justify-center overflow-hidden rounded-card [&>svg]:h-3/5 [&>svg]:w-3/5 [&>img]:h-full [&>img]:w-full [&>img]:object-cover",
  modal:
    "flex min-h-[260px] items-center justify-center overflow-hidden [&>svg]:h-1/2 [&>svg]:w-1/2 [&>img]:h-full [&>img]:w-full [&>img]:object-cover",
};

export default function ProductMedia({ product, variant = "card" }: Props) {
  const category = categoryMap[product.category];
  const Icon = categoryIcons[product.category];
  const className = sizeClasses[variant];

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
