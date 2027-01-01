// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="mb-1 text-6xl font-bold text-primary md:text-7xl">۴۰۴</p>
      <h1 className="mb-2 text-xl font-bold text-ink md:text-2xl">صفحه پیدا نشد</h1>
      <p className="mb-8 max-w-md text-sm leading-7 text-ink-muted">
        آدرسی که وارد کرده‌اید وجود ندارد یا منتقل شده است. می‌توانید به صفحه اصلی
        برگردید یا منوی رستوران را ببینید.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
        >
          صفحه اصلی
        </Link>
        <Link
          to="/menu/main"
          className="rounded-full border border-primary px-6 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary-light"
        >
          مشاهده منو
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
