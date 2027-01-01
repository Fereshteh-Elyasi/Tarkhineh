import { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "tarkhineh_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { items: [], branchSlug: null };
  } catch {
    return { items: [], branchSlug: null };
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addItem = useCallback((item, branchSlug) => {
    setCart((prev) => {
      let items = prev.items;
      if (prev.branchSlug && prev.branchSlug !== branchSlug) {
        items = [];
      }
      const idx = items.findIndex((i) => i.id === item.id);
      if (idx >= 0) {
        items = items.map((i, n) =>
          n === idx ? { ...i, qty: i.qty + (item.qty || 1) } : i,
        );
      } else {
        items = [...items, { ...item, qty: item.qty || 1 }];
      }
      return { items, branchSlug };
    });
  }, []);

  const updateQty = useCallback((id, qty) => {
    setCart((prev) => ({
      ...prev,
      items:
        qty <= 0
          ? prev.items.filter((i) => i.id !== id)
          : prev.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    }));
  }, []);

  const removeItem = useCallback((id) => {
    setCart((prev) => ({ ...prev, items: prev.items.filter((i) => i.id !== id) }));
  }, []);

  const clearCart = useCallback(() => {
    setCart({ items: [], branchSlug: null });
  }, []);

  const totalItems = useMemo(
    () => cart.items.reduce((s, i) => s + i.qty, 0),
    [cart.items],
  );

  const totalPrice = useMemo(
    () => cart.items.reduce((s, i) => s + i.price * i.qty, 0),
    [cart.items],
  );

  const value = useMemo(
    () => ({
      items: cart.items,
      branchSlug: cart.branchSlug,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      totalItems,
      totalPrice,
    }),
    [cart, addItem, updateQty, removeItem, clearCart, totalItems, totalPrice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
