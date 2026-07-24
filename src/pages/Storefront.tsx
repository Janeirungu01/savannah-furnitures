import { useMemo, useState } from "react";
import type { CategoryId, Product } from "../types";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { categoryMap } from "../data/categories";
import { formatKES } from "../utils/format";
import ProductMedia from "../components/ProductMedia";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import SwatchRail from "../components/SwatchRail";
import Contact from "../components/Contact";

export default function Storefront() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [activeCat, setActiveCat] = useState<CategoryId | "all">("all");
  const [saleOnly, setSaleOnly] = useState(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  const filtered = useMemo(
    () => products.filter((p) => (activeCat === "all" || p.category === activeCat) && (!saleOnly || p.onSale)),
    [products, activeCat, saleOnly]
  );

  const featured = products.find((p) => p.onSale) ?? products[0];

  return (
    <>
      <section className="container mx-auto grid grid-cols-1 items-start gap-10 px-6 py-9 sm:px-4 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-7">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brick before:h-px before:w-5 before:bg-brick">
            Mid-year sale · Ends soon
          </div>
          <h1 className="mt-4 text-[38px] leading-[1.02] sm:text-[48px] lg:text-[64px]">
            Furniture that <em className="text-walnut">settles in</em>, not just sits there.
          </h1>
          <p className="mb-7 mt-5 max-w-[460px] text-base leading-relaxed text-ink-soft">
            Solid-wood frames, hand-finished joinery, and fabrics chosen to age well. Browse new arrivals or shop
            pieces marked down for the season.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              className="rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-walnut-dark"
              onClick={() => setSaleOnly(true)}
            >
              Shop the sale
            </button>
            <button
              className="rounded-full border border-ink px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-linen"
              onClick={() => {
                setSaleOnly(false);
                setActiveCat("all");
              }}
            >
              Browse all
            </button>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-card bg-gradient-to-br from-walnut via-[#8a5a36] to-brass">
          {featured && (
            <>
              <ProductMedia product={featured} variant="card" />
              <div className="absolute bottom-5 left-5 rounded-sm bg-linen px-4 py-3 shadow-card">
                <div className="font-display text-[15px] font-semibold">{featured.name}</div>
                <div className="mt-0.5 font-mono text-[13px] text-brick">
                  {formatKES(featured.onSale && featured.salePrice ? featured.salePrice : featured.price)}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <SwatchRail active={activeCat} onChange={setActiveCat} />

      <section className="container mx-auto px-6 pb-[70px] sm:px-4">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2.5">
          <h2 className="text-[26px]">
            {saleOnly ? "On sale now" : activeCat === "all" ? "New arrivals" : categoryMap[activeCat].label}
          </h2>
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            <button className={`toggle-switch ${saleOnly ? "on" : ""}`} onClick={() => setSaleOnly((s) => !s)} />
            Sale items only
          </label>
        </div>
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-ink-soft">No pieces match this filter yet — try another category.</div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onView={setModalProduct} onAdd={(prod) => addToCart(prod)} />
            ))}
          </div>
        )}
      </section>

      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} onAdd={addToCart} />
      <Contact />
    </>
  );
}
