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

  return (
    <div className="card">
      <div style={{ position: "relative" }}>
        <ProductMedia product={product} />
        {product.onSale && <div className="ribbon">Sale</div>}
        {product.stock <= 3 && <div className="stock-flag">Only {product.stock} left</div>}
      </div>
      <div className="card-body">
        <div className="card-cat">{category.label}</div>
        <div className="card-name">{product.name}</div>
        <div className="card-prices">
          <span className={"price-now" + (!product.onSale ? " no-sale" : "")}>
            {formatKES(product.onSale && product.salePrice ? product.salePrice : product.price)}
          </span>
          {product.onSale && <span className="price-was">{formatKES(product.price)}</span>}
        </div>
        <div className="card-actions">
          <button className="btn btn-outline btn-sm" onClick={() => onView(product)}>
            View
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => onAdd(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
