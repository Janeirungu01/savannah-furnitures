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
      <section className="container hero">
        <div>
          <div className="hero-eyebrow">Mid-year sale · Ends soon</div>
          <h1>
            Furniture that <em>settles in</em>, not just sits there.
          </h1>
          <p>
            Solid-wood frames, hand-finished joinery, and fabrics chosen to age well. Browse new arrivals or shop
            pieces marked down for the season.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={() => setSaleOnly(true)}>
              Shop the sale
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSaleOnly(false);
                setActiveCat("all");
              }}
            >
              Browse all
            </button>
          </div>
        </div>
        <div className="hero-visual">
          {featured && (
            <>
              <ProductMedia product={featured} variant="card" />
              <div className="hero-tag">
                <div className="name">{featured.name}</div>
                <div className="price">
                  {formatKES(featured.onSale && featured.salePrice ? featured.salePrice : featured.price)}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <SwatchRail active={activeCat} onChange={setActiveCat} />

      <section className="container">
        <div className="section-heading">
          <h2 style={{ fontSize: 26 }}>
            {saleOnly ? "On sale now" : activeCat === "all" ? "New arrivals" : categoryMap[activeCat].label}
          </h2>
          <label style={{ fontSize: 13, color: "var(--ink-soft)", display: "flex", alignItems: "center", gap: 8 }}>
            <button className={"switch" + (saleOnly ? " on" : "")} onClick={() => setSaleOnly((s) => !s)} />
            Sale items only
          </label>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">No pieces match this filter yet — try another category.</div>
        ) : (
          <div className="grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onView={setModalProduct} onAdd={(prod) => addToCart(prod)} />
            ))}
          </div>
        )}
      </section>

      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} onAdd={addToCart} />
    </>
  );
}
