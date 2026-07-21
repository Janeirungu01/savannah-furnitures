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
    <div className="admin-shell">
      <div className="admin-sidebar">
        <button className="admin-nav-btn active">Products</button>
      </div>
      <div className="admin-main">
        <div className="stat-row">
          <div className="stat-card">
            <div className="stat-num">{totalProducts}</div>
            <div className="stat-label">Total products</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{onSaleCount}</div>
            <div className="stat-label">On sale</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{lowStock}</div>
            <div className="stat-label">Low stock (≤3)</div>
          </div>
        </div>

        <div className="section-heading">
          <h2 style={{ fontSize: 22 }}>Catalog</h2>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <IconPlus /> Add product
          </button>
        </div>

        <div className="admin-table-wrap">
          <div className="admin-row head">
            <span />
            <span>Name</span>
            <span className="col-cat">Category</span>
            <span>Price</span>
            <span className="col-stock">Stock</span>
            <span />
          </div>
          {products.map((p) => (
            <div className="admin-row" key={p.id}>
              <div className="admin-thumb">
                <ProductMedia product={p} variant="thumb" />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                {p.onSale && <div style={{ fontSize: 11, color: "var(--brick)" }}>On sale</div>}
              </div>
              <div className="col-cat" style={{ fontSize: 13, color: "var(--ink-soft)" }}>
                {categoryMap[p.category].label}
              </div>
              <div className="mono" style={{ fontSize: 13 }}>
                {formatKES(p.onSale && p.salePrice ? p.salePrice : p.price)}
                {p.onSale && (
                  <div style={{ fontSize: 11, textDecoration: "line-through", color: "var(--ink-soft)" }}>
                    {formatKES(p.price)}
                  </div>
                )}
              </div>
              <div className="col-stock mono" style={{ fontSize: 13 }}>
                {p.stock}
              </div>
              <div className="row-actions">
                <button className="icon-sm" onClick={() => openEdit(p)}>
                  <IconEdit />
                </button>
                <button className="icon-sm" onClick={() => remove(p.id)}>
                  <IconTrash />
                </button>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <div className="empty-state">No products yet. Add your first piece to the catalog.</div>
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
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
