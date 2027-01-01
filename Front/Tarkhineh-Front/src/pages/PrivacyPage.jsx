// src/pages/PrivacyPage.jsx
import { Link } from "react-router-dom";

const items = [
  {
    title: "اطلاعاتی که جمع‌آوری می‌کنیم",
    body: "شماره موبایل برای ورود، نام و مشخصات پروفایل در صورت تکمیل، آدرس‌های تحویل، تاریخچه سفارش و علاقه‌مندی‌ها.",
  },
  {
    title: "نحوه استفاده",
    body: "از اطلاعات برای پردازش سفارش، احراز هویت، بهبود خدمات، پشتیبانی و اطلاع‌رسانی مربوط به سفارش استفاده می‌شود.",
  },
  {
    title: "اشتراک‌گذاری",
    body: "اطلاعات شما به اشخاص ثالث فروخته نمی‌شود. تنها در حد لازم برای تحویل سفارش یا الزامات قانونی ممکن است با شرکای عملیاتی به اشتراک گذاشته شود.",
  },
  {
    title: "امنیت",
    body: "از روش‌های متعارف برای حفاظت از داده‌ها استفاده می‌کنیم. با این حال هیچ انتقال اینترنتی کاملاً بدون ریسک نیست.",
  },
  {
    title: "کوکی و ذخیره‌سازی محلی",
    body: "برای حفظ نشست ورود، سبد خرید و تنظیمات، از localStorage و فناوری‌های مشابه در مرورگر شما استفاده می‌شود.",
  },
  {
    title: "حقوق شما",
    body: "می‌توانید پروفایل، آدرس‌ها و علاقه‌مندی‌ها را ویرایش یا حذف کنید. برای درخواست‌های بیشتر با پشتیبانی تماس بگیرید.",
  },
];

function PrivacyPage() {
  return (
    <div className="bg-surface-soft">
      <section className="bg-primary py-14 text-white md:py-16">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">حریم خصوصی</h1>
          <p className="text-sm text-white/90">
            نحوه جمع‌آوری و استفاده از اطلاعات کاربران ترخینه
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <div className="space-y-4 section-animate">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-line bg-white p-5 shadow-sm"
            >
              <h2 className="mb-2 font-bold text-ink">{item.title}</h2>
              <p className="text-sm leading-7 text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-muted">
          سوال دارید؟ به{" "}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            تماس با ما
          </Link>{" "}
          مراجعه کنید.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPage;
