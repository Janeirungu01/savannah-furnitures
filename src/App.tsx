import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";
import Storefront from "./pages/Storefront";
import AdminDashboard from "./pages/AdminDashboard";
import { useProducts } from "./context/ProductContext";

export default function App() {
  const { products } = useProducts();

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      <footer>
        <div className="container">
          <span>© {new Date().getFullYear()} MSITU Furniture</span>
          <span>Nairobi, Kenya · Prices in KES</span>
        </div>
      </footer>
      <CartDrawer products={products} />
    </div>
  );
}
