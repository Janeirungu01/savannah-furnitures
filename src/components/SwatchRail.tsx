import type { CategoryId } from "../types";
import { CATEGORIES } from "../data/categories";

interface Props {
  active: CategoryId | "all";
  onChange: (id: CategoryId | "all") => void;
}

export default function SwatchRail({ active, onChange }: Props) {
  return (
    <section className="container swatch-section">
      <div className="swatch-label">Shop by material &amp; room</div>
      <div className="swatch-rail">
        <button className={"swatch" + (active === "all" ? " active" : "")} onClick={() => onChange("all")}>
          <div className="swatch-chip" style={{ background: "var(--ink)" }} />
          <span className="swatch-name">All</span>
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} className={"swatch" + (active === c.id ? " active" : "")} onClick={() => onChange(c.id)}>
            <div className="swatch-chip" style={{ background: c.swatch }} />
            <span className="swatch-name">{c.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
