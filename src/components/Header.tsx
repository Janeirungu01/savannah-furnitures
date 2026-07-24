import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { IconCart, IconMenu } from "./Icons";

export default function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
      isActive ? "bg-ink text-linen" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-linen/90 backdrop-blur-sm">
      <div className="container mx-auto flex h-[76px] items-center justify-between px-6 sm:px-4">
        <div className="flex items-center gap-2.5">
          <div className="h-[34px] w-[34px] flex-shrink-0 rounded-full bg-[conic-gradient(from_210deg,theme(colors.walnut),theme(colors.brass),theme(colors.walnut))]" />
          <div>
            <div className="font-display text-[22px] font-bold tracking-wide leading-none">MSITU</div>
            <div className="-mt-0.5 text-[10px] uppercase tracking-[0.14em] text-ink-soft">Furniture, grounded</div>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" end className={navClass}>
            Shop
          </NavLink>
          <NavLink to="/admin" className={navClass}>
            Admin dashboard
          </NavLink>
          <a href="/#contact" className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-walnut"
            onClick={openCart}
          >
            <IconCart />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-brick text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-walnut md:hidden"
            onClick={() => setMenuOpen((m) => !m)}
          >
            <IconMenu />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="container mx-auto flex gap-2 px-6 pb-3.5 sm:px-4 md:hidden">
          <NavLink to="/" end className={navClass} onClick={() => setMenuOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/admin" className={navClass} onClick={() => setMenuOpen(false)}>
            Admin dashboard
          </NavLink>
          <a
            href="/#contact"
            className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
