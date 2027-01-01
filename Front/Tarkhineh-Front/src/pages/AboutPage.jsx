// src/pages/AboutPage.jsx
import { Link } from "react-router-dom";
import banner2 from "../assets/Images/banner2.jpg";

const featureIcons = {
  chart: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <polyline points="3 17 9 11 13 15 21 7" />
      <polyline points="14 7 21 7 21 14" />
    </svg>
  ),
  user: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
    </svg>
  ),
  menu: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <line x1="8" y1="8" x2="16" y2="8" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="8" y1="16" x2="13" y2="16" />
    </svg>
  ),
  home: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
};

const features = [
  { label: "کیفیت بالای غذاها", icon: "chart" },
  { label: "پرسنل مجرب و حرفه‌ای", icon: "user" },
  { label: "منوی متنوع", icon: "menu" },
  { label: "محیط دلنشین و آرام", icon: "home" },
];

const storyParagraphs = [
  "مهمان‌نوازی یکی از مهم‌ترین مشخصه‌های ایرانیان است و باعث افتخار ماست که بیش از ۲۰ سال است که خدمت‌گزار مردم شریف ایران هستیم.",
  "ما در رستوران‌های زنجیره‌ای ترخینه همواره تلاش کرده‌ایم تا در محیطی اصیل، بر پایه معماری و طراحی مدرن در کنار طبیعت، غذایی سالم و دلنشین به عزیزانمان ارائه دهیم.",
  "امروز با شعب متعدد و امکان سفارش آنلاین، تحویل درب منزل و دریافت حضوری، در کنار شما هستیم تا طعم اصیل غذاهای ایرانی را هر زمان که بخواهید تجربه کنید.",
];

function AboutPage() {
  return (
    <div>
      <section
        className="relative h-[220px] overflow-hidden bg-cover bg-center md:h-[300px]"
        style={{ backgroundImage: `url(${banner2})` }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-bold text-white md:text-3xl">درباره ترخینه</h1>
          <p className="mt-2 max-w-xl text-sm text-white/90 md:text-base">
            رستوران‌های زنجیره‌ای ترخینه — غذای سالم و سنتی ایرانی
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-container px-4">
        <section className="border-b border-line py-12 md:py-14">
          <h2 className="mb-6 text-center text-xl font-bold text-ink">داستان ترخینه</h2>
          <div className="mx-auto max-w-3xl space-y-4 text-sm leading-8 text-ink-muted md:text-[15px]">
            {storyParagraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4">
          {features.map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-3 px-2 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-primary">
                {featureIcons[f.icon]}
              </span>
              <span className="text-sm font-bold text-ink">{f.label}</span>
            </div>
          ))}
        </section>

        <section className="border-t border-line py-12 text-center">
          <h2 className="mb-3 text-xl font-bold text-ink">آماده سفارش هستید؟</h2>
          <p className="mb-6 text-sm text-ink-muted">
            منوی کامل را ببینید یا نزدیک‌ترین شعبه را انتخاب کنید
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/menu/main"
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
            >
              مشاهده منو
            </Link>
            <Link
              to="/#branches"
              className="rounded-full border border-primary px-6 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary-light"
            >
              شعب ترخینه
            </Link>
            <Link
              to="/franchise"
              className="rounded-full border border-line px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-surface-soft"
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
