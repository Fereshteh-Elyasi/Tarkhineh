// src/context/OrdersContext.jsx
import { createContext, useContext, useState, useMemo, useCallback } from "react";

const OrdersContext = createContext(null);

export function OrdersProvider({ children }) {
  const [pendingOrder, setPendingOrder] = useState(null);

  const savePendingOrder = useCallback((order) => {
    setPendingOrder(order);
  }, []);

  const clearPendingOrder = useCallback(() => {
    setPendingOrder(null);
  }, []);

  const value = useMemo(
    () => ({
      pendingOrder,
      savePendingOrder,
      clearPendingOrder,
    }),
    [pendingOrder, savePendingOrder, clearPendingOrder],
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
}
