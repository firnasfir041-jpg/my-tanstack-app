import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { products, type Product } from "./products";

type CartItem = { product: Product; qty: number };
type Ctx = {
  items: CartItem[];
  count: number;
  total: number;
  add: (id: string) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("veloura-cart");
      if (raw) {
        const ids: { id: string; qty: number }[] = JSON.parse(raw);
        setItems(ids.flatMap(({ id, qty }) => {
          const p = products.find((x) => x.id === id);
          return p ? [{ product: p, qty }] : [];
        }));
      }
    } catch {}
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("veloura-cart", JSON.stringify(items.map((i) => ({ id: i.product.id, qty: i.qty }))));
  }, [items]);

  const add = (id: string) => setItems((prev) => {
    const ex = prev.find((i) => i.product.id === id);
    if (ex) return prev.map((i) => i.product.id === id ? { ...i, qty: i.qty + 1 } : i);
    const p = products.find((x) => x.id === id);
    return p ? [...prev, { product: p, qty: 1 }] : prev;
  });
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.product.id !== id));
  const setQty = (id: string, qty: number) => setItems((prev) => qty <= 0 ? prev.filter(i => i.product.id !== id) : prev.map((i) => i.product.id === id ? { ...i, qty } : i));

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);
  return <CartCtx.Provider value={{ items, count, total, add, remove, setQty }}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside provider");
  return c;
}

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
