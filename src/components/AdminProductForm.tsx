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

const inputClass =
  "w-full rounded-[3px] border border-line bg-linen px-3 py-2.5 font-sans text-sm text-ink focus:border-walnut focus:outline-none";
const labelClass = "mb-1.5 block text-xs uppercase tracking-[0.06em] text-ink-soft";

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
    <div className="fixed inset-0 z-[70] flex justify-end bg-ink/45" onClick={onCancel}>
      <div className="h-full w-full max-w-[480px] overflow-y-auto bg-linen p-7" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-xl">{editing ? "Edit product" : "Add product"}</h3>
          <button
            className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-line bg-white"
            onClick={onCancel}
          >
            <IconClose />
          </button>
        </div>

        <div className="mb-4">
          <label className={labelClass}>Product name</label>
          <input
            type="text"
            className={inputClass}
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            placeholder="e.g. Amani 3-Seater Sofa"
          />
        </div>

        <div className="mb-4">
          <label className={labelClass}>Category</label>
          <select
            className={inputClass}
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

        <div className="mb-4 flex gap-3.5">
          <div className="flex-1">
            <label className={labelClass}>Price (KES)</label>
            <input
              type="number"
              className={inputClass}
              value={draft.price}
              onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))}
              placeholder="128000"
            />
          </div>
          <div className="flex-1">
            <label className={labelClass}>Stock quantity</label>
            <input
              type="number"
              className={inputClass}
              value={draft.stock}
              onChange={(e) => setDraft((d) => ({ ...d, stock: e.target.value }))}
              placeholder="6"
            />
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2.5">
          <button
            className={`toggle-switch ${draft.onSale ? "on" : ""}`}
            onClick={() => setDraft((d) => ({ ...d, onSale: !d.onSale }))}
          />
          <span className="text-sm">Mark as on sale</span>
        </div>
        {draft.onSale && (
          <div className="mb-4">
            <label className={labelClass}>Sale price (KES)</label>
            <input
              type="number"
              className={inputClass}
              value={draft.salePrice}
              onChange={(e) => setDraft((d) => ({ ...d, salePrice: e.target.value }))}
              placeholder="97500"
            />
          </div>
        )}

        <div className="mb-4">
          <label className={labelClass}>Description</label>
          <textarea
            className={`${inputClass} min-h-[80px] resize-y`}
            value={draft.description}
            onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
            placeholder="Materials, finish, dimensions, what makes it worth buying..."
          />
        </div>

        <div className="mb-4">
          <label className={labelClass}>Product image</label>
          <div
            className="cursor-pointer rounded-[4px] border-[1.5px] border-dashed border-line bg-linen p-[18px] text-center text-[13px] text-ink-soft"
            onClick={() => fileRef.current?.click()}
          >
            Click to upload a photo (JPG/PNG)
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </div>
          {draft.image && (
            <div className="mt-2.5 aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-linen-deep">
              <img src={draft.image} alt="preview" className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            className="flex-1 rounded-full border border-ink py-3 text-center text-sm font-semibold transition-colors hover:bg-ink hover:text-linen"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="flex-1 rounded-full bg-ink py-3 text-center text-sm font-semibold text-linen transition-colors hover:bg-walnut-dark disabled:cursor-not-allowed disabled:opacity-50"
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
