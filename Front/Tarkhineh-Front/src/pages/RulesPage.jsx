// src/pages/RulesPage.jsx
import { Link } from "react-router-dom";

const sections = [
  {
    title: "۱. پذیرش قوانین",
    body: "با استفاده از وب‌سایت و خدمات سفارش آنلاین ترخینه، شما این قوانین را می‌پذیرید. در صورت عدم موافقت، لطفاً از خدمات استفاده نکنید.",
  },
  {
    title: "۲. ثبت سفارش",
    body: "سفارش پس از تأیید نهایی و پرداخت (یا انتخاب پرداخت در محل در صورت فعال بودن) ثبت می‌شود. مسئولیت صحت آدرس، شماره تماس و جزئیات سفارش بر عهده کاربر است.",
  },
  {
    title: "۳. قیمت و موجودی",
    body: "قیمت‌ها و موجودی غذاها ممکن است بر اساس شعبه و زمان تغییر کند. مبلغ نهایی در مرحله پرداخت نمایش داده می‌شود.",
  },
  {
    title: "۴. لغو و تغییر سفارش",
    body: "لغو سفارش تا قبل از شروع آماده‌سازی از طریق پروفایل امکان‌پذیر است. پس از آن، لغو منوط به هماهنگی با شعبه و شرایط کاری است.",
  },
  {
    title: "۵. تحویل",
    body: "زمان تقریبی تحویل اعلام می‌شود و ممکن است به‌دلیل ترافیک یا حجم سفارش تغییر کند. در صورت تأخیر غیرعادی با پشتیبانی تماس بگیرید.",
  },
  {
    title: "۶. حساب کاربری",
    body: "ورود با شماره موبایل و کد یکبارمصرف انجام می‌شود. حفظ امنیت دستگاه و عدم اشتراک‌گذاری کد OTP بر عهده کاربر است.",
  },
  {
    title: "۷. محتوای سایت",
    body: "تصاویر و توضیحات غذاها جنبه اطلاع‌رسانی دارند. طعم و ظاهر واقعی ممکن است اندکی متفاوت باشد.",
  },
  {
    title: "۸. تغییرات قوانین",
    body: "ترخینه می‌تواند این قوانین را به‌روزرسانی کند. نسخه به‌روز در همین صفحه منتشر می‌شود.",
  },
];

function RulesPage() {
  return (
    <div className="bg-surface-soft">
      <section className="bg-primary py-14 text-white md:py-16">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">قوانین ترخینه</h1>
          <p className="text-sm text-white/90">شرایط استفاده از خدمات سفارش آنلاین</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <div className="space-y-4 section-animate">
          {sections.map((s) => (
            <article
              key={s.title}
              className="rounded-xl border border-line bg-white p-5 shadow-sm"
            >
              <h2 className="mb-2 font-bold text-ink">{s.title}</h2>
              <p className="text-sm leading-7 text-ink-muted">{s.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-muted">
          برای جزئیات حریم خصوصی، صفحه{" "}
          <Link to="/privacy" className="font-medium text-primary hover:underline">
            حریم خصوصی
          </Link>{" "}
          را مطالعه کنید.
        </p>
      </div>
    </div>
  );
}

export default RulesPage;
