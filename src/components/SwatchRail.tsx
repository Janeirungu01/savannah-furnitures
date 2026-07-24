import type { CategoryId } from "../types";
import { CATEGORIES } from "../data/categories";

interface Props {
  active: CategoryId | "all";
  onChange: (id: CategoryId | "all") => void;
}

export default function SwatchRail({ active, onChange }: Props) {
  return (
    <section className="container mx-auto px-6 pb-6 sm:px-4">
      <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
        Shop by material &amp; room
      </div>
      <div className="flex gap-3.5 overflow-x-auto pb-1.5">
        <button
          className={`flex flex-shrink-0 flex-col items-center gap-2 p-1 transition-opacity ${
            active === "all" ? "opacity-100" : "opacity-55 hover:opacity-100"
          }`}
          onClick={() => onChange("all")}
        >
          <div
            className={`relative flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 bg-ink after:absolute after:inset-1.5 after:rounded-full after:shadow-[inset_0_3px_6px_rgba(0,0,0,0.25)] ${
              active === "all" ? "border-ink" : "border-transparent"
            }`}
          />
          <span className="text-xs font-medium">All</span>
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`flex flex-shrink-0 flex-col items-center gap-2 p-1 transition-opacity ${
              active === c.id ? "opacity-100" : "opacity-55 hover:opacity-100"
            }`}
            onClick={() => onChange(c.id)}
          >
            <div
              className={`relative flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 after:absolute after:inset-1.5 after:rounded-full after:shadow-[inset_0_3px_6px_rgba(0,0,0,0.25)] ${
                active === c.id ? "border-ink" : "border-transparent"
              }`}
              style={{ background: c.swatch }}
            />
            <span className="text-xs font-medium">{c.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
