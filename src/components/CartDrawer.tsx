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
      <div className="fixed inset-0 z-[70] bg-ink/45" onClick={closeCart} />
      <div className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-[420px] flex-col bg-linen shadow-drawer">
        <div className="flex items-center justify-between border-b border-line px-5 pb-4 pt-5">
          <h3 className="text-[19px]">Your cart</h3>
          <button
            className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-line bg-white"
            onClick={closeCart}
          >
            <IconClose />
          </button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {resolved.length === 0 && (
            <div className="px-2 py-16 text-center text-ink-soft">
              Your cart is empty.
              <br />
              Browse new arrivals to add something you love.
            </div>
          )}
          {resolved.map((l) => (
            <div className="flex items-center gap-3" key={l.productId}>
              <div className="h-14 w-14 flex-shrink-0 rounded-card bg-linen-deep">
                <ProductMedia product={l.product} variant="thumb" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{l.product.name}</div>
                <div className="font-mono text-xs text-ink-soft">
                  {formatKES(l.product.onSale && l.product.salePrice ? l.product.salePrice : l.product.price)} × {l.qty}
                </div>
              </div>
              <div className="flex items-center rounded-full border border-line">
                <button className="h-[34px] w-[34px]" onClick={() => setQty(l.productId, Math.max(1, l.qty - 1))}>
                  –
                </button>
                <span className="w-7 text-center font-mono">{l.qty}</span>
                <button className="h-[34px] w-[34px]" onClick={() => setQty(l.productId, l.qty + 1)}>
                  +
                </button>
              </div>
              <button
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-line bg-white"
                onClick={() => removeFromCart(l.productId)}
              >
                <IconClose />
              </button>
            </div>
          ))}
        </div>
        <div className="border-t border-line px-5 pb-6 pt-5">
          <div className="mb-3.5 flex justify-between font-mono text-[15px] font-semibold">
            <span>Total</span>
            <span>{formatKES(total)}</span>
          </div>
          <button
            className="w-full rounded-full bg-ink py-3.5 text-center text-sm font-semibold text-linen transition-colors hover:bg-walnut-dark disabled:cursor-not-allowed disabled:opacity-50"
            disabled={resolved.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
