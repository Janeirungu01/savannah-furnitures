import type { Product } from "../types";
import { useCart } from "../context/CartContext";
import { formatKES } from "../utils/format";
import ProductMedia from "./ProductMedia";
import { IconClose } from "./Icons";

interface Props {
  products: Product[];
}

export default function CartDrawer({ products }: Props) {
  const { lines, isOpen, closeCart, removeFromCart, setQty } = useCart();

  if (!isOpen) return null;

  const resolved = lines
    .map((line) => ({ ...line, product: products.find((p) => p.id === line.productId) }))
    .filter((l): l is typeof l & { product: Product } => !!l.product);

  const total = resolved.reduce(
    (sum, l) => sum + (l.product.onSale && l.product.salePrice ? l.product.salePrice : l.product.price) * l.qty,
    0
  );

  return (
    <>
      <div className="drawer-overlay" onClick={closeCart} />
      <div className="drawer">
        <div className="drawer-head">
          <h3 style={{ fontSize: 19 }}>Your cart</h3>
          <button className="icon-sm" onClick={closeCart}>
            <IconClose />
          </button>
        </div>
        <div className="drawer-items">
          {resolved.length === 0 && (
            <div className="empty-state">
              Your cart is empty.
              <br />
              Browse new arrivals to add something you love.
            </div>
          )}
          {resolved.map((l) => (
            <div className="drawer-item" key={l.productId}>
              <div className="drawer-thumb">
                <ProductMedia product={l.product} variant="thumb" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{l.product.name}</div>
                <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>
                  {formatKES(l.product.onSale && l.product.salePrice ? l.product.salePrice : l.product.price)} × {l.qty}
                </div>
              </div>
              <div className="qty-control">
                <button onClick={() => setQty(l.productId, Math.max(1, l.qty - 1))}>–</button>
                <span>{l.qty}</span>
                <button onClick={() => setQty(l.productId, l.qty + 1)}>+</button>
              </div>
              <button className="icon-sm" onClick={() => removeFromCart(l.productId)}>
                <IconClose />
              </button>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="drawer-total">
            <span>Total</span>
            <span>{formatKES(total)}</span>
          </div>
          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} disabled={resolved.length === 0}>
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
