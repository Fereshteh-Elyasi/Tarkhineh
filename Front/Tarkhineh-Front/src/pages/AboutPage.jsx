// src/pages/AboutPage.jsx
import { Link } from "react-router-dom";

const values = [
  {
    title: "کیفیت مواد اولیه",
    desc: "از بهترین و تازه‌ترین مواد اولیه ایرانی استفاده می‌کنیم تا طعم اصیل غذاهای سنتی حفظ شود.",
  },
  {
    title: "تنوع منو",
    desc: "غذای اصلی، پیش‌غذا، دسر و نوشیدنی با طیف گسترده‌ای از انتخاب‌ها برای هر سلیقه.",
  },
  {
    title: "تحویل سریع",
    desc: "با شعب متعدد در تهران و شمال، سفارش شما در کوتاه‌ترین زمان به دستتان می‌رسد.",
  },
  {
    title: "پشتیبانی مشتریان",
    desc: "تیم پشتیبانی ما آماده پاسخگویی و پیگیری سفارش‌ها در تمام ساعات کاری است.",
  },
];

const stats = [
  { value: "۴+", label: "شعبه فعال" },
  { value: "۱۰۰+", label: "غذای متنوع" },
  { value: "۱۰ک+", label: "مشتری راضی" },
  { value: "۲۴/۷", label: "پشتیبانی آنلاین" },
];

function AboutPage() {
  return (
    <div className="bg-surface-soft">
      <section className="relative overflow-hidden bg-primary py-16 text-white md:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white" />
          <div className="absolute -bottom-10 right-10 h-40 w-40 rounded-full bg-white" />
        </div>
        <div className="relative mx-auto max-w-container px-4 text-center">
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">درباره ترخینه</h1>
          <p className="mx-auto max-w-2xl text-sm text-white/90 md:text-base">
            رستوران‌های زنجیره‌ای ترخینه؛ تجربه‌ای از غذای سالم و اصیل ایرانی با
            امکان سفارش آنلاین از شعب مختلف
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-container px-4 py-12 md:py-16">
        <section className="mb-14 grid gap-8 md:grid-cols-2 md:items-center section-animate">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-ink">داستان ما</h2>
            <p className="mb-3 leading-7 text-ink-muted">
              ترخینه با هدف احیای طعم‌های سنتی ایرانی و ارائه غذایی سالم و باکیفیت
              شکل گرفت. ما باور داریم که غذا فقط یک وعده نیست؛ بلکه بخشی از فرهنگ
              و خاطره خانواده‌هاست.
            </p>
            <p className="leading-7 text-ink-muted">
              امروز با چند شعبه در نقاط مختلف، امکان سفارش آنلاین، تحویل درب منزل
              و دریافت حضوری را فراهم کرده‌ایم تا هر زمان که بخواهید، طعم ترخینه را
              تجربه کنید.
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 text-center">
            <p className="mb-2 text-5xl font-bold text-primary">ترخینه</p>
            <p className="text-sm text-ink-muted">غذای سالم و سنتی ایرانی</p>
          </div>
        </section>

        <section className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-4 section-animate section-animate-delay-1">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-line bg-white p-5 text-center shadow-sm card-hover"
            >
              <p className="text-2xl font-bold text-primary md:text-3xl">{s.value}</p>
              <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
            </div>
          ))}
        </section>

        <section className="section-animate section-animate-delay-2">
          <h2 className="mb-6 text-center text-2xl font-bold text-ink">ارزش‌های ما</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-line bg-white p-5 shadow-sm card-hover"
              >
                <h3 className="mb-2 font-bold text-ink">{v.title}</h3>
                <p className="text-sm leading-6 text-ink-muted">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-primary px-6 py-10 text-center text-white section-animate section-animate-delay-3">
          <h2 className="mb-2 text-xl font-bold md:text-2xl">آماده سفارش هستید؟</h2>
          <p className="mb-5 text-sm text-white/90">
            منوی کامل را ببینید یا نزدیک‌ترین شعبه را انتخاب کنید
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/menu/main"
              className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-primary transition hover:bg-white/90"
            >
              مشاهده منو
            </Link>
            <Link
              to="/franchise"
              className="rounded-full border border-white/60 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              اعطای نمایندگی
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;
