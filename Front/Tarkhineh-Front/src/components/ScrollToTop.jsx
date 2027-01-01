import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** با هر تغییر مسیر، صفحه از بالا شروع می‌شود */
export default function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname, search]);

  return null;
}
