// src/pages/FaqPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "چطور سفارش ثبت کنم؟",
    a: "شعبه مورد نظر را انتخاب کنید، غذاها را به سبد اضافه کنید، وارد تکمیل اطلاعات شوید، آدرس یا دریافت حضوری را مشخص کنید و پرداخت را انجام دهید.",
  },
  {
    q: "آیا امکان لغو سفارش وجود دارد؟",
    a: "تا قبل از شروع آماده‌سازی می‌توانید از بخش پیگیری سفارش در پروفایل، سفارش جاری را لغو کنید. پس از آماده‌سازی، لغو منوط به هماهنگی با شعبه است.",
  },
  {
    q: "هزینه ارسال چگونه محاسبه می‌شود؟",
    a: "هزینه ارسال بر اساس شعبه و فاصله آدرس شما محاسبه می‌شود و در سبد خرید و مرحله پرداخت نمایش داده می‌شود.",
  },
  {
    q: "چطور از کد تخفیف استفاده کنم؟",
    a: "در صفحه سبد خرید یا پرداخت، کد را وارد و دکمه اعمال را بزنید. در صورت معتبر بودن، مبلغ تخفیف از جمع کل کسر می‌شود.",
  },
  {
    q: "روش‌های پرداخت چیست؟",
    a: "پرداخت آنلاین از طریق درگاه بانکی و در صورت فعال بودن شعبه، پرداخت در محل پشتیبانی می‌شود.",
  },
  {
    q: "چطور شعبه را تغییر دهم؟",
    a: "از منوی «شعبه» در هدر، شعبه دیگری را انتخاب کنید. ممکن است با تغییر شعبه، محتویات سبد به‌روز یا پاک شود.",
  },
  {
    q: "ثبت‌نام و ورود چگونه است؟",
    a: "با شماره موبایل و دریافت کد یکبارمصرف (OTP) وارد می‌شوید؛ نیازی به رمز عبور ثابت نیست.",
  },
  {
    q: "علاقه‌مندی‌ها کجا دیده می‌شود؟",
    a: "پس از ورود، غذاهایی که با آیکون قلب علامت زده‌اید در بخش علاقه‌مندی‌های پروفایل قابل مشاهده‌اند.",
  },
];

function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      <section className="border-b border-line bg-surface-soft py-12 md:py-14">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="text-2xl font-bold text-ink md:text-3xl">پرسش‌های متداول</h1>
          <p className="mt-2 text-sm text-ink-muted">
            پاسخ سوالات رایج درباره سفارش، پرداخت و حساب کاربری
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="overflow-hidden rounded-lg2 border border-line bg-surface shadow-sm2">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-right md:px-5"
                >
                  <span className="text-sm font-bold text-ink md:text-[15px]">{item.q}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm transition-colors ${
                      open
                        ? "border-primary bg-primary text-white"
                        : "border-line text-ink-muted"
                    }`}
                  >
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open && (
                  <p className="px-4 pb-4 text-sm leading-7 text-ink-muted animate-fadeIn md:px-5">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-ink-muted">
          پاسخ خود را پیدا نکردید؟{" "}
          <Link to="/contact" className="font-bold text-primary hover:underline">
            با ما تماس بگیرید
          </Link>
        </p>
      </div>
    </div>
  );
}

export default FaqPage;
