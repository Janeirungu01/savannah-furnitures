import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { IconCart, IconMenu } from "./Icons";

export default function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }: { isActive: boolean }) => "nav-btn" + (isActive ? " active" : "");

  return (
    <header className="site-header">
      <div className="container header-row">
        <div className="logo">
          <div className="logo-mark" />
          <div>
            <div className="logo-text">MSITU</div>
            <div className="logo-sub">Furniture, grounded</div>
          </div>
        </div>
        <nav className="nav-links">
          <NavLink to="/" end className={navClass}>
            Shop
          </NavLink>
          <NavLink to="/admin" className={navClass}>
            Admin dashboard
          </NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={openCart}>
            <IconCart />
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
          <button className="icon-btn hamburger" onClick={() => setMenuOpen((m) => !m)}>
            <IconMenu />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="container" style={{ display: "flex", gap: 8, paddingBottom: 14 }}>
          <NavLink to="/" end className={navClass} onClick={() => setMenuOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/admin" className={navClass} onClick={() => setMenuOpen(false)}>
            Admin dashboard
          </NavLink>
        </div>
      )}
    </header>
  );
}
