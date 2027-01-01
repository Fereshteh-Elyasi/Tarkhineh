import { createContext, useCallback, useContext, useMemo, useState } from "react";
import AlertModal from "../components/AlertModal";

const AlertContext = createContext(null);

export function AlertProvider({ children }) {
  const [alert, setAlert] = useState(null);

  const close = useCallback(() => setAlert(null), []);

  const showAlert = useCallback((opts) => {
    setAlert({
      title: opts.title || "",
      message: opts.message || "",
      code: opts.code,
      type: opts.type || "info",
      confirmLabel: opts.confirmLabel || "متوجه شدم",
      autoCloseMs: opts.autoCloseMs || 0,
    });
  }, []);

  const value = useMemo(() => ({ showAlert, closeAlert: close }), [showAlert, close]);

  return (
    <AlertContext.Provider value={value}>
      {children}
      <AlertModal
        open={!!alert}
        title={alert?.title}
        message={alert?.message}
        code={alert?.code}
        type={alert?.type}
        confirmLabel={alert?.confirmLabel}
        autoCloseMs={alert?.autoCloseMs}
        onClose={close}
      />
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    return {
      showAlert: (opts) => {
        if (opts?.code) {
          window.alert(`${opts.title || ""}\n${opts.message || ""}\nکد: ${opts.code}`);
        } else {
          window.alert(opts?.message || opts?.title || "");
        }
      },
      closeAlert: () => {},
    };
  }
  return ctx;
}
