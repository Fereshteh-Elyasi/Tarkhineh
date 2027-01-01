// src/pages/ContactPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAlert } from "../context/AlertContext";

const contactInfo = [
  {
    title: "پشتیبانی تلفنی",
    value: "۰۲۱-۱۲۳۴۵۶۷۸",
    desc: "شنبه تا پنج‌شنبه · ۹ تا ۲۱",
  },
  {
    title: "ایمیل",
    value: "info@tarkhineh.com",
    desc: "پاسخ حداکثر تا ۲۴ ساعت",
  },
  {
    title: "آدرس دفتر مرکزی",
    value: "تهران، خیابان ولیعصر",
    desc: "نزدیک میدان ونک",
  },
];

function ContactPage() {
  const { showAlert } = useAlert();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      showAlert({ title: "خطا", message: "لطفاً نام، شماره تماس و پیام را پر کنید.", type: "error" });
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", phone: "", email: "", message: "" });
      showAlert({ title: "ثبت شد", message: "پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.", type: "success" });
    }, 800);
  };

  return (
    <div className="bg-surface-soft">
      <section className="bg-primary py-14 text-white md:py-16">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">تماس با ما</h1>
          <p className="text-sm text-white/90">
            سوال، پیشنهاد یا انتقاد دارید؟ خوشحال می‌شویم بشنویم
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-container px-4 py-12 md:py-16">
        <div className="mb-10 grid gap-4 sm:grid-cols-3 section-animate">
          {contactInfo.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-line bg-white p-5 text-center shadow-sm card-hover"
            >
              <h3 className="mb-1 font-bold text-ink">{c.title}</h3>
              <p className="text-primary font-medium">{c.value}</p>
              <p className="mt-1 text-xs text-ink-muted">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2 section-animate section-animate-delay-1">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-white p-6 shadow-sm md:p-8"
          >
            <h2 className="mb-5 text-xl font-bold text-ink">ارسال پیام</h2>
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-ink">
                نام و نام خانوادگی
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-line px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="نام شما"
              />
            </div>
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-ink">
                شماره تماس
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-line px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="۰۹۱۲xxxxxxx"
                dir="ltr"
              />
            </div>
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-ink">
                ایمیل (اختیاری)
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-line px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="email@example.com"
                dir="ltr"
              />
            </div>
            <div className="mb-5">
              <label className="mb-1 block text-sm font-medium text-ink">پیام</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                maxLength={500}
                className="w-full rounded-lg border border-line px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="متن پیام شما..."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-full bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
            >
              {sending ? "در حال ارسال..." : "ارسال پیام"}
            </button>
          </form>

          <div className="flex flex-col justify-center rounded-2xl border border-line bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-3 text-xl font-bold text-ink">شعب ترخینه</h2>
            <p className="mb-5 text-sm leading-7 text-ink-muted">
              برای سفارش حضوری یا دریافت اطلاعات هر شعبه، می‌توانید از صفحه شعب
              استفاده کنید یا از منوی بالای سایت شعبه مورد نظر را انتخاب نمایید.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/branch/ekbatan"
                className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary-light"
              >
                شعبه اکباتان
              </Link>
              <Link
                to="/branch/chaloos"
                className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary-light"
              >
                شعبه چالوس
              </Link>
              <Link
                to="/branch/aqdasie"
                className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary-light"
              >
                شعبه اقدسیه
              </Link>
              <Link
                to="/branch/vanak"
                className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary-light"
              >
                شعبه ونک
              </Link>
            </div>
            <p className="mt-6 text-sm text-ink-muted">
              سوالات پرتکرار را در صفحه{" "}
              <Link to="/faq" className="font-medium text-primary hover:underline">
                پرسش‌های متداول
              </Link>{" "}
              ببینید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
