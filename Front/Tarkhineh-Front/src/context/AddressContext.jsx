// src/context/AddressContext.jsx
import { createContext, useContext, useState, useMemo, useCallback } from "react";

const AddressContext = createContext(null);

export function AddressProvider({ children }) {
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [deliveryType, setDeliveryType] = useState("delivery"); // delivery | pickup

  const selectAddress = useCallback((id) => {
    setSelectedAddressId(id);
  }, []);

  const value = useMemo(
    () => ({
      selectedAddressId,
      setSelectedAddressId: selectAddress,
      deliveryType,
      setDeliveryType,
    }),
    [selectedAddressId, selectAddress, deliveryType],
  );

  return (
    <AddressContext.Provider value={value}>{children}</AddressContext.Provider>
  );
}

export function useAddress() {
  const ctx = useContext(AddressContext);
  if (!ctx) throw new Error("useAddress must be used within AddressProvider");
  return ctx;
}
