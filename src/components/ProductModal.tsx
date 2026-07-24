import { useState } from "react";
import type { Product } from "../types";
import { categoryMap } from "../data/categories";
import { formatKES } from "../utils/format";
import ProductMedia from "./ProductMedia";
import { IconClose } from "./Icons";

interface Props {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, qty: number) => void;
}

export default function ProductModal({ product, onClose, onAdd }: Props) {
  const [qty, setQty] = useState(1);

  if (!product) return null;
  const category = categoryMap[product.category];
  const unitPrice = product.onSale && product.salePrice ? product.salePrice : product.price;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 p-5"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[88vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-card bg-white sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute right-4 top-4 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-line bg-white"
          onClick={onClose}
        >
          <IconClose />
        </button>
        <div className="bg-linen-deep">
          <ProductMedia product={product} variant="modal" />
        </div>
        <div className="flex flex-col p-7">
          <div className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">{category.label}</div>
          <h2 className="mt-1.5 text-[26px]">{product.name}</h2>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className={`text-xl font-mono font-semibold ${product.onSale ? "text-brick" : "text-ink"}`}>
              {formatKES(unitPrice)}
            </span>
            {product.onSale && (
              <span className="font-mono text-xs text-ink-soft line-through">{formatKES(product.price)}</span>
            )}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">{product.description}</p>
          <div className="my-5 flex items-center gap-3.5">
            <div className="flex items-center rounded-full border border-line">
              <button className="h-[34px] w-[34px] text-base" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                –
              </button>
              <span className="w-7 text-center font-mono">{qty}</span>
              <button
                className="h-[34px] w-[34px] text-base"
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              >
                +
              </button>
            </div>
            <span className="text-xs text-ink-soft">{product.stock} in stock</span>
          </div>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-walnut-dark"
            onClick={() => {
              onAdd(product, qty);
              onClose();
            }}
          >
            Add to cart — {formatKES(unitPrice * qty)}
          </button>
        </div>
      </div>
    </div>
  );
}
