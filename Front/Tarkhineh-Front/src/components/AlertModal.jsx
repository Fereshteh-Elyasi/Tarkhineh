import { useEffect } from "react";

/**
 * مودال هشدار/پیام در بالای صفحه (جایگزین alert مرورگر)
 * type: "success" | "error" | "info" | "otp"
 */
export default function AlertModal({
  open,
  title,
  message,
  code,
  type = "info",
  onClose,
  confirmLabel = "متوجه شدم",
  autoCloseMs = 0,
}) {
  useEffect(() => {
    if (!open || !autoCloseMs) return;
    const t = setTimeout(onClose, autoCloseMs);
    return () => clearTimeout(t);
  }, [open, autoCloseMs, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const accent =
    type === "success"
      ? "border-primary bg-primary/5 text-primary"
      : type === "error"
        ? "border-red-400 bg-red-50 text-red-600"
        : type === "otp"
          ? "border-primary bg-primary/5 text-ink"
          : "border-line bg-surface text-ink";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 p-4 pt-16 sm:pt-24 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-sm rounded-2xl border-2 bg-white p-6 shadow-xl animate-slideDown ${accent}`}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <h3 className="mb-2 text-center text-lg font-bold text-ink">{title}</h3>
        )}
        {message && (
          <p className="mb-3 text-center text-sm leading-7 text-ink-muted">{message}</p>
        )}
        {code != null && code !== "" && (
          <div className="mb-4 rounded-xl bg-primary/10 px-4 py-3 text-center">
            <p className="mb-1 text-xs text-ink-muted">کد ورود شما</p>
            <p
              dir="ltr"
              className="text-2xl font-extrabold tracking-[0.35em] text-primary"
            >
              {String(code)}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
