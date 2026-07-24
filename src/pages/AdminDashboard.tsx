import { useState } from "react";
import type { Product, ProductDraft } from "../types";
import { useProducts } from "../context/ProductContext";
import { categoryMap } from "../data/categories";
import { formatKES } from "../utils/format";
import ProductMedia from "../components/ProductMedia";
import AdminProductForm from "../components/AdminProductForm";
import { IconEdit, IconTrash, IconPlus } from "../components/Icons";

const blankDraft: ProductDraft = {
  name: "",
  category: "sofas",
  price: "",
  onSale: false,
  salePrice: "",
  stock: "",
  description: "",
  image: null,
};

function toDraft(p: Product): ProductDraft {
  return {
    name: p.name,
    category: p.category,
    price: String(p.price),
    onSale: p.onSale,
    salePrice: p.salePrice ? String(p.salePrice) : "",
    stock: String(p.stock),
    description: p.description,
    image: p.image,
  };
}

export default function AdminDashboard() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<ProductDraft>(blankDraft);
  const [toast, setToast] = useState("");

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  };

  const openAdd = () => {
    setDraft(blankDraft);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (p: Product) => {
    setDraft(toDraft(p));
    setEditingId(p.id);
    setShowForm(true);
  };

  const remove = (id: number) => {
    if (window.confirm("Remove this product from the catalog?")) {
      deleteProduct(id);
      flash("Product deleted");
    }
  };

  const save = () => {
    if (editingId) {
      updateProduct(editingId, draft);
      flash("Changes saved");
    } else {
      addProduct(draft);
      flash("Product added");
    }
    setShowForm(false);
  };

  const totalProducts = products.length;
  const onSaleCount = products.filter((p) => p.onSale).length;
  const lowStock = products.filter((p) => p.stock <= 3).length;

  return (
    <div className="flex min-h-[calc(100vh-76px)] flex-col md:flex-row">
      <div className="flex gap-1 overflow-x-auto border-b border-line p-3.5 md:w-[220px] md:flex-shrink-0 md:flex-col md:border-b-0 md:border-r md:p-7">
        <button className="whitespace-nowrap rounded-md bg-ink px-3.5 py-2.5 text-left text-sm font-medium text-linen">
          Products
        </button>
      </div>
      <div className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mb-8 grid grid-cols-1 gap-[18px] sm:grid-cols-3">
          <div className="rounded-card border border-line bg-white p-5">
            <div className="font-display text-[32px] font-bold">{totalProducts}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.08em] text-ink-soft">Total products</div>
          </div>
          <div className="rounded-card border border-line bg-white p-5">
            <div className="font-display text-[32px] font-bold">{onSaleCount}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.08em] text-ink-soft">On sale</div>
          </div>
          <div className="rounded-card border border-line bg-white p-5">
            <div className="font-display text-[32px] font-bold">{lowStock}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.08em] text-ink-soft">Low stock (≤3)</div>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2.5">
          <h2 className="text-[22px]">Catalog</h2>
          <button
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-linen transition-colors hover:bg-walnut-dark"
            onClick={openAdd}
          >
            <IconPlus /> Add product
          </button>
        </div>

        <div className="overflow-hidden rounded-card border border-line bg-white">
          <div className="grid grid-cols-[44px_1.4fr_1fr_auto] items-center gap-3.5 bg-linen-deep px-[18px] py-3.5 text-[11px] uppercase tracking-[0.08em] text-ink-soft md:grid-cols-[56px_2fr_1fr_1fr_1fr_auto]">
            <span />
            <span>Name</span>
            <span className="hidden md:block">Category</span>
            <span>Price</span>
            <span className="hidden md:block">Stock</span>
            <span />
          </div>
          {products.map((p) => (
            <div
              className="grid grid-cols-[44px_1.4fr_1fr_auto] items-center gap-3.5 border-b border-line px-[18px] py-3.5 last:border-b-0 md:grid-cols-[56px_2fr_1fr_1fr_1fr_auto]"
              key={p.id}
            >
              <div className="h-11 w-11 overflow-hidden rounded-card bg-linen-deep">
                <ProductMedia product={p} variant="thumb" />
              </div>
              <div>
                <div className="text-sm font-semibold">{p.name}</div>
                {p.onSale && <div className="text-[11px] text-brick">On sale</div>}
              </div>
              <div className="hidden text-sm text-ink-soft md:block">{categoryMap[p.category].label}</div>
              <div className="font-mono text-[13px]">
                {formatKES(p.onSale && p.salePrice ? p.salePrice : p.price)}
                {p.onSale && (
                  <div className="text-[11px] text-ink-soft line-through">{formatKES(p.price)}</div>
                )}
              </div>
              <div className="hidden font-mono text-[13px] md:block">{p.stock}</div>
              <div className="flex gap-1.5">
                <button
                  className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-line bg-white"
                  onClick={() => openEdit(p)}
                >
                  <IconEdit />
                </button>
                <button
                  className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-line bg-white"
                  onClick={() => remove(p.id)}
                >
                  <IconTrash />
                </button>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <div className="py-16 text-center text-ink-soft">No products yet. Add your first piece to the catalog.</div>
          )}
        </div>
      </div>

      {showForm && (
        <AdminProductForm
          draft={draft}
          setDraft={setDraft}
          editing={!!editingId}
          onCancel={() => setShowForm(false)}
          onSave={save}
        />
      )}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-ink px-[22px] py-3 text-[13px] text-linen shadow-card">
          {toast}
        </div>
      )}
    </div>
  );
}
