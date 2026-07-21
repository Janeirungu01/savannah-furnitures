import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { Product, ProductDraft } from "../types";
import { seedProducts } from "../data/products";

interface ProductContextValue {
  products: Product[];
  addProduct: (draft: ProductDraft) => void;
  updateProduct: (id: number, draft: ProductDraft) => void;
  deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

function draftToProduct(draft: ProductDraft): Omit<Product, "id"> {
  return {
    name: draft.name.trim(),
    category: draft.category,
    price: Number(draft.price) || 0,
    onSale: draft.onSale,
    salePrice: draft.onSale ? Number(draft.salePrice) || 0 : undefined,
    stock: Number(draft.stock) || 0,
    description: draft.description.trim(),
    image: draft.image,
  };
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(seedProducts);

  const addProduct = useCallback((draft: ProductDraft) => {
    setProducts((prev) => [{ id: Date.now(), ...draftToProduct(draft) }, ...prev]);
  }, []);

  const updateProduct = useCallback((id: number, draft: ProductDraft) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...draftToProduct(draft) } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts(): ProductContextValue {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within a ProductProvider");
  return ctx;
}
