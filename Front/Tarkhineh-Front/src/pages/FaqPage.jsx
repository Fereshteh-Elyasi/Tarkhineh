// src/pages/FaqPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "چطور سفارش ثبت کنم؟",
    a: "پس از انتخاب شعبه و افزودن غذاها به سبد خرید، وارد مرحله تکمیل اطلاعات شوید، آدرس یا روش تحویل را مشخص کنید و پرداخت را انجام دهید.",
  },
  {
    q: "آیا امکان لغو سفارش وجود دارد؟",
    a: "تا قبل از آماده‌سازی سفارش می‌توانید از بخش پیگیری سفارش در پروفایل، سفارش جاری را لغو کنید. پس از شروع آماده‌سازی امکان لغو محدود است.",
  },
  {
    q: "هزینه ارسال چقدر است؟",
    a: "هزینه ارسال بر اساس شعبه و فاصله آدرس شما محاسبه می‌شود و در مرحله سبد خرید و پرداخت نمایش داده می‌شود.",
  },
  {
    q: "چطور از کد تخفیف استفاده کنم؟",
    a: "در صفحه سبد خرید یا پرداخت، فیلد کد تخفیف را پر کنید و دکمه اعمال را بزنید. در صورت معتبر بودن، مبلغ تخفیف از جمع کل کسر می‌شود.",
  },
  {
    q: "روش‌های پرداخت چیست؟",
    a: "پرداخت آنلاین از طریق درگاه بانکی و پرداخت در محل (در صورت فعال بودن برای آن شعبه) پشتیبانی می‌شود.",
  },
  {
    q: "چطور شعبه را تغییر دهم؟",
    a: "از منوی «شعبه» در هدر می‌توانید شعبه دیگری انتخاب کنید. توجه کنید که سبد خرید ممکن است با تغییر شعبه پاک یا به‌روزرسانی شود.",
  },
  {
    q: "ثبت‌نام و ورود چگونه است؟",
    a: "با شماره موبایل و دریافت کد یکبارمصرف (OTP) وارد می‌شوید. نیازی به رمز عبور ثابت نیست.",
  },
  {
    q: "علاقه‌مندی‌ها کجا ذخیره می‌شود؟",
    a: "غذاهایی که با آیکون قلب علامت می‌زنید در بخش علاقه‌مندی‌های پروفایل قابل مشاهده‌اند (پس از ورود).",
  },
];

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-line last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 text-right"
      >
        <span className="font-medium text-ink">{item.q}</span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-sm transition ${
            open ? "bg-primary text-white border-primary" : "text-ink-muted"
          }`}
        >
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <p className="pb-4 text-sm leading-7 text-ink-muted animate-fadeIn">{item.a}</p>
      )}
    </div>
  );
}

function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="bg-surface-soft">
      <section className="bg-primary py-14 text-white md:py-16">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">پرسش‌های متداول</h1>
          <p className="text-sm text-white/90">
            پاسخ سوالات رایج درباره سفارش، پرداخت و حساب کاربری
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <div className="rounded-2xl border border-line bg-white p-4 shadow-sm md:p-6 section-animate">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink-muted section-animate section-animate-delay-1">
          پاسخ سوال خود را پیدا نکردید؟{" "}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            با ما تماس بگیرید
          </Link>
        </p>
      </div>
    </div>
  );
}

export default FaqPage;
