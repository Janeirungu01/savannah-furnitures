import { useRef } from "react";
import type { ProductDraft } from "../types";
import { CATEGORIES } from "../data/categories";
import { IconClose } from "./Icons";

interface Props {
  draft: ProductDraft;
  setDraft: React.Dispatch<React.SetStateAction<ProductDraft>>;
  editing: boolean;
  onCancel: () => void;
  onSave: () => void;
}

export default function AdminProductForm({ draft, setDraft, editing, onCancel, onSave }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setDraft((d) => ({ ...d, image: reader.result as string }));
    reader.readAsDataURL(file);
  };

  return (
    <div className="slideover-overlay" onClick={onCancel}>
      <div className="slideover" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontSize: 20 }}>{editing ? "Edit product" : "Add product"}</h3>
          <button className="icon-sm" onClick={onCancel}>
            <IconClose />
          </button>
        </div>

        <div className="field">
          <label>Product name</label>
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            placeholder="e.g. Amani 3-Seater Sofa"
          />
        </div>

        <div className="field">
          <label>Category</label>
          <select
            value={draft.category}
            onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value as ProductDraft["category"] }))}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Price (KES)</label>
            <input
              type="number"
              value={draft.price}
              onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))}
              placeholder="128000"
            />
          </div>
          <div className="field">
            <label>Stock quantity</label>
            <input
              type="number"
              value={draft.stock}
              onChange={(e) => setDraft((d) => ({ ...d, stock: e.target.value }))}
              placeholder="6"
            />
          </div>
        </div>

        <div className="toggle-row">
          <button
            className={"switch" + (draft.onSale ? " on" : "")}
            onClick={() => setDraft((d) => ({ ...d, onSale: !d.onSale }))}
          />
          <span style={{ fontSize: 14 }}>Mark as on sale</span>
        </div>
        {draft.onSale && (
          <div className="field">
            <label>Sale price (KES)</label>
            <input
              type="number"
              value={draft.salePrice}
              onChange={(e) => setDraft((d) => ({ ...d, salePrice: e.target.value }))}
              placeholder="97500"
            />
          </div>
        )}

        <div className="field">
          <label>Description</label>
          <textarea
            value={draft.description}
            onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
            placeholder="Materials, finish, dimensions, what makes it worth buying..."
          />
        </div>

        <div className="field">
          <label>Product image</label>
          <div className="upload-box" onClick={() => fileRef.current?.click()}>
            Click to upload a photo (JPG/PNG)
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
          </div>
          {draft.image && (
            <div className="upload-preview">
              <img src={draft.image} alt="preview" />
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button className="btn btn-outline" style={{ flex: 1, justifyContent: "center" }} onClick={onCancel}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            style={{ flex: 1, justifyContent: "center" }}
            onClick={onSave}
            disabled={!draft.name || !draft.price}
          >
            {editing ? "Save changes" : "Add product"}
          </button>
        </div>
      </div>
    </div>
  );
}
