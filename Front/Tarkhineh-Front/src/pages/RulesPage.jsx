// src/pages/RulesPage.jsx
import { Link } from "react-router-dom";

const DiamondBullet = () => (
  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] border-2 border-primary" />
);

const sections = [
  {
    title: "پذیرش قوانین",
    body: "با استفاده از وب‌سایت و خدمات سفارش آنلاین ترخینه، این قوانین را می‌پذیرید. در صورت عدم موافقت، لطفاً از خدمات استفاده نکنید.",
  },
  {
    title: "ثبت سفارش",
    body: "سفارش پس از تأیید نهایی و پرداخت (یا انتخاب پرداخت در محل در صورت فعال بودن) ثبت می‌شود. صحت آدرس، شماره تماس و جزئیات سفارش بر عهده کاربر است.",
  },
  {
    title: "قیمت و موجودی",
    body: "قیمت‌ها و موجودی ممکن است بر اساس شعبه و زمان تغییر کند. مبلغ نهایی در مرحله پرداخت نمایش داده می‌شود.",
  },
  {
    title: "لغو و تغییر سفارش",
    body: "لغو تا قبل از شروع آماده‌سازی از طریق پروفایل امکان‌پذیر است. پس از آن، لغو منوط به هماهنگی با شعبه است.",
  },
  {
    title: "تحویل",
    body: "زمان تقریبی تحویل اعلام می‌شود و ممکن است به‌دلیل ترافیک یا حجم سفارش تغییر کند. در تأخیر غیرعادی با پشتیبانی تماس بگیرید.",
  },
  {
    title: "حساب کاربری",
    body: "ورود با شماره موبایل و کد یکبارمصرف انجام می‌شود. حفظ امنیت دستگاه و عدم اشتراک‌گذاری کد OTP بر عهده کاربر است.",
  },
  {
    title: "محتوای سایت",
    body: "تصاویر و توضیحات غذاها جنبه اطلاع‌رسانی دارند و ممکن است طعم و ظاهر واقعی اندکی متفاوت باشد.",
  },
  {
    title: "تغییرات قوانین",
    body: "ترخینه می‌تواند این قوانین را به‌روزرسانی کند. نسخه به‌روز در همین صفحه منتشر می‌شود.",
  },
];

function RulesPage() {
  return (
    <div>
      <section className="border-b border-line bg-surface-soft py-12 md:py-14">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="text-2xl font-bold text-ink md:text-3xl">قوانین ترخینه</h1>
          <p className="mt-2 text-sm text-ink-muted">شرایط استفاده از خدمات سفارش آنلاین</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="space-y-3">
          {sections.map((s, i) => (
            <article
              key={s.title}
              className="rounded-lg2 border border-line bg-surface p-5 shadow-sm2"
            >
              <div className="mb-2 flex items-start gap-2">
                <DiamondBullet />
                <h2 className="font-bold text-ink">
                  {i + 1}. {s.title}
                </h2>
              </div>
              <p className="pr-5 text-sm leading-7 text-ink-muted">{s.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-muted">
          جزئیات بیشتر درباره داده‌ها را در{" "}
          <Link to="/privacy" className="font-bold text-primary hover:underline">
            حریم خصوصی
          </Link>{" "}
          بخوانید.
        </p>
      </div>
    </div>
  );
}

export default RulesPage;
