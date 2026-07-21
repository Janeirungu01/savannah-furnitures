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
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <IconClose />
        </button>
        <ProductMedia product={product} variant="modal" />
        <div className="modal-body">
          <div className="card-cat">{category.label}</div>
          <h2 style={{ fontSize: 26, marginTop: 6 }}>{product.name}</h2>
          <div className="card-prices" style={{ marginTop: 10 }}>
            <span className={"price-now" + (!product.onSale ? " no-sale" : "")} style={{ fontSize: 20 }}>
              {formatKES(unitPrice)}
            </span>
            {product.onSale && <span className="price-was">{formatKES(product.price)}</span>}
          </div>
          <p style={{ color: "var(--ink-soft)", lineHeight: 1.6, marginTop: 16, fontSize: 14 }}>
            {product.description}
          </p>
          <div className="qty-row">
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>–</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>+</button>
            </div>
            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>{product.stock} in stock</span>
          </div>
          <button
            className="btn btn-primary"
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
