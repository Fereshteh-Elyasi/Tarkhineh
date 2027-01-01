// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-surface-soft px-4 py-16 text-center">
      <p className="mb-2 text-7xl font-bold text-primary">۴۰۴</p>
      <h1 className="mb-2 text-2xl font-bold text-ink">صفحه پیدا نشد</h1>
      <p className="mb-8 max-w-md text-sm text-ink-muted">
        آدرسی که وارد کرده‌اید وجود ندارد یا منتقل شده است. می‌توانید به صفحه اصلی
        برگردید یا از منو استفاده کنید.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          صفحه اصلی
        </Link>
        <Link
          to="/menu/main"
          className="rounded-full border border-primary px-6 py-2.5 text-sm font-bold text-primary transition hover:bg-primary-light"
        >
          مشاهده منو
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
