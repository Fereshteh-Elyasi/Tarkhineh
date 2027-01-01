// src/pages/ContactPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAlert } from "../context/AlertContext";
import { branches } from "../data/branches";

function ContactPage() {
  const { showAlert } = useAlert();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      showAlert({
        title: "اطلاعات ناقص",
        message: "لطفاً نام، شماره تماس و متن پیام را کامل کنید.",
        type: "error",
      });
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", phone: "", email: "", message: "" });
      showAlert({
        title: "پیام ثبت شد",
        message: "پیام شما با موفقیت ثبت شد. کارشناسان ترخینه به‌زودی با شما تماس می‌گیرند.",
        type: "success",
      });
    }, 700);
  };

  return (
    <div>
      <section className="border-b border-line bg-surface-soft py-12 md:py-14">
        <div className="mx-auto max-w-container px-4 text-center">
          <h1 className="text-2xl font-bold text-ink md:text-3xl">تماس با ما</h1>
          <p className="mt-2 text-sm text-ink-muted">
            سوال، پیشنهاد یا انتقاد دارید؟ خوشحال می‌شویم بشنویم
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-container px-4 py-10 md:py-14">
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg2 border border-line bg-surface p-5 text-center shadow-sm2">
            <p className="mb-1 text-sm font-bold text-ink">پشتیبانی تلفنی</p>
            <p className="font-medium text-primary" dir="ltr">
              ۰۲۱-۳۳۵۳۴۳۵۴
            </p>
            <p className="mt-1 text-xs text-ink-muted">شنبه تا پنج‌شنبه · ۹ تا ۲۱</p>
          </div>
          <div className="rounded-lg2 border border-line bg-surface p-5 text-center shadow-sm2">
            <p className="mb-1 text-sm font-bold text-ink">ایمیل</p>
            <p className="font-medium text-primary" dir="ltr">
              info@tarkhineh.com
            </p>
            <p className="mt-1 text-xs text-ink-muted">پاسخ حداکثر تا ۲۴ ساعت</p>
          </div>
          <div className="rounded-lg2 border border-line bg-surface p-5 text-center shadow-sm2">
            <p className="mb-1 text-sm font-bold text-ink">دفتر مرکزی</p>
            <p className="text-sm text-ink">تهران، میدان ونک</p>
            <p className="mt-1 text-xs text-ink-muted">خیابان ولیعصر</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg2 border border-line bg-surface p-5 shadow-sm2 md:p-8"
          >
            <h2 className="mb-5 text-lg font-bold text-ink">ارسال پیام</h2>
            <div className="mb-3">
              <label className="mb-1 block text-sm text-ink">نام و نام خانوادگی</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-md2 border border-line px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="نام شما"
              />
            </div>
            <div className="mb-3">
              <label className="mb-1 block text-sm text-ink">شماره تماس</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                dir="ltr"
                className="w-full rounded-md2 border border-line px-3 py-2.5 text-right text-sm focus:border-primary focus:outline-none"
                placeholder="۰۹۱۲xxxxxxx"
              />
            </div>
            <div className="mb-3">
              <label className="mb-1 block text-sm text-ink">ایمیل (اختیاری)</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                dir="ltr"
                className="w-full rounded-md2 border border-line px-3 py-2.5 text-right text-sm focus:border-primary focus:outline-none"
                placeholder="email@example.com"
              />
            </div>
            <div className="mb-5">
              <label className="mb-1 block text-sm text-ink">پیام</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                maxLength={500}
                className="w-full rounded-md2 border border-line px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="متن پیام شما..."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-full bg-primary py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-70"
            >
              {sending ? "در حال ارسال..." : "ارسال پیام"}
            </button>
          </form>

          <div className="rounded-lg2 border border-line bg-surface p-5 shadow-sm2 md:p-8">
            <h2 className="mb-2 text-lg font-bold text-ink">شعب ترخینه</h2>
            <p className="mb-5 text-sm leading-7 text-ink-muted">
              برای مشاهده منو و جزئیات هر شعبه، روی نام شعبه کلیک کنید.
            </p>
            <ul className="space-y-3">
              {branches.map((b) => (
                <li key={b.slug}>
                  <Link
                    to={`/branch/${b.slug}`}
                    className="flex flex-col rounded-md2 border border-line px-4 py-3 transition-colors hover:border-primary hover:bg-primary-light/40"
                  >
                    <span className="text-sm font-bold text-ink">{b.name}</span>
                    <span className="mt-0.5 text-xs text-ink-muted">{b.address}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-muted">
              سوال پرتکرار دارید؟ صفحه{" "}
              <Link to="/faq" className="font-bold text-primary hover:underline">
                پرسش‌های متداول
              </Link>{" "}
              را ببینید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
