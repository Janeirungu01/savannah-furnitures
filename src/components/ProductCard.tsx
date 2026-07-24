import type { Product } from "../types";
import { categoryMap } from "../data/categories";
import { formatKES } from "../utils/format";
import ProductMedia from "./ProductMedia";

interface Props {
  product: Product;
  onView: (product: Product) => void;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onView, onAdd }: Props) {
  const category = categoryMap[product.category];
  const unitPrice = product.onSale && product.salePrice ? product.salePrice : product.price;

  return (
    <div className="flex flex-col overflow-hidden rounded-card border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-card">
      <div className="relative">
        <ProductMedia product={product} />
        {product.onSale && (
          <div className="absolute left-[-32px] top-3 -rotate-[40deg] bg-brick px-9 py-1 font-mono text-[11px] font-semibold tracking-wide text-white shadow-ribbon">
            Sale
          </div>
        )}
        {product.stock <= 3 && (
          <div className="absolute right-2.5 top-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-medium text-linen">
            Only {product.stock} left
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">{category.label}</div>
        <div className="font-display text-[17px] font-semibold leading-tight">{product.name}</div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className={`font-mono text-[15px] font-semibold ${product.onSale ? "text-brick" : "text-ink"}`}>
            {formatKES(unitPrice)}
          </span>
          {product.onSale && (
            <span className="font-mono text-xs text-ink-soft line-through">{formatKES(product.price)}</span>
          )}
        </div>
        <div className="mt-3 flex gap-2">
          <button
            className="flex-1 rounded-full border border-ink px-4 py-2 text-center text-[13px] font-semibold transition-colors hover:bg-ink hover:text-linen"
            onClick={() => onView(product)}
          >
            View
          </button>
          <button
            className="flex-1 rounded-full bg-ink px-4 py-2 text-center text-[13px] font-semibold text-linen transition-colors hover:bg-walnut-dark"
            onClick={() => onAdd(product)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
