import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";
import Storefront from "./pages/Storefront";
import AdminDashboard from "./pages/AdminDashboard";
import { useProducts } from "./context/ProductContext";

export default function App() {
  const { products } = useProducts();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      <footer className="mt-auto border-t border-line py-8">
        <div className="container mx-auto flex flex-wrap justify-between gap-2.5 px-6 text-[13px] text-ink-soft sm:px-4">
          <span>© {new Date().getFullYear()} MSITU Furniture</span>
          <span>Nairobi, Kenya · Prices in KES</span>
        </div>
      </footer>
      <CartDrawer products={products} />
    </div>
  );
}
