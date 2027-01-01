// src/pages/PrivacyPage.jsx
import { Link } from "react-router-dom";

const DiamondBullet = () => (
  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] border-2 border-primary" />
);

const items = [
  {
    title: "اطلاعاتی که جمع‌آوری می‌کنیم",
    body: "شماره موبایل برای ورود، نام و مشخصات پروفایل (در صورت تکمیل)، آدرس‌های تحویل، تاریخچه سفارش و علاقه‌مندی‌ها.",
  },
  {
    title: "نحوه استفاده",
    body: "برای پردازش سفارش، احراز هویت، بهبود خدمات، پشتیبانی و اطلاع‌رسانی مربوط به سفارش از این اطلاعات استفاده می‌شود.",
  },
  {
    title: "اشتراک‌گذاری",
    body: "اطلاعات شما فروخته نمی‌شود. تنها در حد لازم برای تحویل سفارش یا الزامات قانونی ممکن است با شرکای عملیاتی به اشتراک گذاشته شود.",
  },
  {
    title: "امنیت",
    body: "از روش‌های متعارف برای حفاظت داده‌ها استفاده می‌کنیم؛ با این حال هیچ انتقال اینترنتی کاملاً بدون ریسک نیست.",
  },
  {
    title: "ذخیره‌سازی در مرورگر",
    body: "برای حفظ نشست ورود، سبد خرید و تنظیمات، از localStorage و فناوری‌های مشابه استفاده می‌شود.",
  },
  {
    title: "حقوق شما",
    body: "می‌توانید پروفایل، آدرس‌ها و علاقه‌مندی‌ها را ویرایش یا حذف کنید. برای درخواست‌های بیشتر با پشتیبانی تماس بگیرید.",
  },
];

function PrivacyPage() {
  return (
    <div>
      <section className="border-b border-line bg-surface-soft py-12 md:py-14">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="text-2xl font-bold text-ink md:text-3xl">حریم خصوصی</h1>
          <p className="mt-2 text-sm text-ink-muted">
            نحوه جمع‌آوری و استفاده از اطلاعات کاربران ترخینه
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="space-y-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-lg2 border border-line bg-surface p-5 shadow-sm2"
            >
              <div className="mb-2 flex items-start gap-2">
                <DiamondBullet />
                <h2 className="font-bold text-ink">{item.title}</h2>
              </div>
              <p className="pr-5 text-sm leading-7 text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-muted">
          سوال دارید؟ به{" "}
          <Link to="/contact" className="font-bold text-primary hover:underline">
            تماس با ما
          </Link>{" "}
          مراجعه کنید.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPage;
