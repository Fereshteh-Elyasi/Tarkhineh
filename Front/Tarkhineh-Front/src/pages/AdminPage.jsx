// src/pages/AdminPage.jsx
import { useCallback, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useAlert } from "../context/AlertContext";
import {
  fetchAdminDashboard,
  fetchAdminOrders,
  updateOrderStatus,
  fetchAdminReviews,
  deleteAdminReview,
  fetchAdminMessages,
  markMessageRead,
  deleteAdminMessage,
  fetchFranchiseRequests,
  markFranchiseRead,
} from "../api/adminApi";
import { toPersianDigits } from "../utils/format";

const TABS = [
  { id: "dashboard", label: "خلاصه" },
  { id: "orders", label: "سفارش‌ها" },
  { id: "reviews", label: "نظرات" },
  { id: "messages", label: "پیام‌ها" },
  { id: "franchise", label: "نمایندگی" },
];

const STATUS_FA = {
  active: "جاری",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
};

function StatCard({ label, value, tone = "primary" }) {
  const tones = {
    primary: "text-primary",
    warn: "text-amber-600",
    ok: "text-green-600",
    muted: "text-ink-muted",
  };
  return (
    <div className="rounded-lg2 border border-line bg-surface p-4 shadow-sm2">
      <p className="text-xs text-ink-muted">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${tones[tone]}`}>
        {toPersianDigits(value ?? 0)}
      </p>
    </div>
  );
}

function AdminPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const { showAlert } = useAlert();
  const [tab, setTab] = useState("dashboard");
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [orderFilter, setOrderFilter] = useState("");
  const [reviews, setReviews] = useState([]);
  const [messages, setMessages] = useState([]);
  const [franchise, setFranchise] = useState([]);
  const [busy, setBusy] = useState(false);

  const loadDashboard = useCallback(async () => {
    const data = await fetchAdminDashboard();
    setStats(data.stats);
  }, []);

  const loadOrders = useCallback(async () => {
    const data = await fetchAdminOrders(orderFilter || undefined);
    setOrders(data.orders || []);
  }, [orderFilter]);

  const loadReviews = useCallback(async () => {
    const data = await fetchAdminReviews();
    setReviews(data.reviews || []);
  }, []);

  const loadMessages = useCallback(async () => {
    const data = await fetchAdminMessages();
    setMessages(data.messages || []);
  }, []);

  const loadFranchise = useCallback(async () => {
    const data = await fetchFranchiseRequests();
    setFranchise(data.requests || []);
  }, []);

  useEffect(() => {
    if (!user?.isAdmin) return;
    setBusy(true);
    const run = async () => {
      try {
        if (tab === "dashboard") await loadDashboard();
        if (tab === "orders") await loadOrders();
        if (tab === "reviews") await loadReviews();
        if (tab === "messages") await loadMessages();
        if (tab === "franchise") await loadFranchise();
      } catch (e) {
        showAlert({ type: "error", title: "خطا", message: e.message || "بارگذاری ناموفق" });
      } finally {
        setBusy(false);
      }
    };
    run();
  }, [tab, user, loadDashboard, loadOrders, loadReviews, loadMessages, loadFranchise, showAlert]);

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-sm text-ink-muted">
        در حال بررسی دسترسی...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!user?.isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="mb-2 text-xl font-bold text-ink">دسترسی غیرمجاز</h1>
        <p className="mb-6 text-sm text-ink-muted">این بخش فقط برای مدیر سایت است.</p>
        <Link to="/" className="rounded-full bg-primary px-6 py-2 text-sm font-bold text-white">
          بازگشت به سایت
        </Link>
      </div>
    );
  }

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      showAlert({ type: "success", title: "انجام شد", message: "وضعیت سفارش به‌روز شد." });
      await loadOrders();
      await loadDashboard();
    } catch (e) {
      showAlert({ type: "error", title: "خطا", message: e.message });
    }
  };

  return (
    <div className="min-h-screen bg-surface-soft">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-ink">پنل مدیریت ترخینه</h1>
            <p className="text-xs text-ink-muted" dir="ltr">
              {user.phone} · {user.fullName || user.displayName || "مدیر"}
            </p>
          </div>
          <Link to="/" className="text-sm font-medium text-primary hover:underline">
            مشاهده سایت
          </Link>
        </div>
        <div className="mx-auto flex max-w-container gap-1 overflow-x-auto px-4 pb-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                tab === t.id ? "bg-primary text-white" : "bg-surface-soft text-ink hover:bg-primary-light"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-container px-4 py-6">
        {busy && <p className="mb-4 text-center text-sm text-ink-muted">در حال بارگذاری...</p>}

        {tab === "dashboard" && stats && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="کل سفارش‌ها" value={stats.ordersTotal} />
            <StatCard label="سفارش جاری" value={stats.ordersActive} tone="warn" />
            <StatCard label="تحویل‌شده" value={stats.ordersDelivered} tone="ok" />
            <StatCard label="نظرات" value={stats.reviews} />
            <StatCard label="پیام‌ها" value={stats.messages} />
            <StatCard label="پیام خوانده‌نشده" value={stats.messagesUnread} tone="warn" />
            <StatCard label="درخواست نمایندگی" value={stats.franchise} />
            <StatCard label="کاربران" value={stats.users} tone="muted" />
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {[
                { v: "", l: "همه" },
                { v: "active", l: "جاری" },
                { v: "delivered", l: "تحویل شده" },
                { v: "cancelled", l: "لغو شده" },
              ].map((f) => (
                <button
                  key={f.v || "all"}
                  type="button"
                  onClick={() => setOrderFilter(f.v)}
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    orderFilter === f.v ? "bg-primary text-white" : "border border-line bg-surface"
                  }`}
                >
                  {f.l}
                </button>
              ))}
            </div>
            {orders.length === 0 ? (
              <p className="text-sm text-ink-muted">سفارشی نیست.</p>
            ) : (
              orders.map((o) => (
                <article key={o.id} className="rounded-lg2 border border-line bg-surface p-4 shadow-sm2">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-ink">سفارش #{toPersianDigits(o.id)}</span>
                    <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs font-bold text-primary">
                      {STATUS_FA[o.status] || o.status}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    {o.user?.fullName || "کاربر"} · <span dir="ltr">{o.user?.phone}</span>
                    {o.branch ? ` · ${o.branch.name}` : ""}
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    مبلغ: {toPersianDigits(o.total?.toLocaleString?.() || o.total)} تومان
                  </p>
                  <ul className="mt-2 text-xs text-ink-muted">
                    {(o.items || []).map((it, i) => (
                      <li key={i}>
                        {it.name} × {toPersianDigits(it.qty)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {o.status !== "delivered" && (
                      <button type="button" onClick={() => handleStatus(o.id, "delivered")} className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
                        تحویل شد
                      </button>
                    )}
                    {o.status !== "cancelled" && (
                      <button type="button" onClick={() => handleStatus(o.id, "cancelled")} className="rounded-full border border-red-300 px-3 py-1 text-xs font-bold text-red-500">
                        لغو
                      </button>
                    )}
                    {o.status !== "active" && (
                      <button type="button" onClick={() => handleStatus(o.id, "active")} className="rounded-full border border-line px-3 py-1 text-xs font-bold text-ink">
                        جاری
                      </button>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === "reviews" && (
          <div className="space-y-3">
            {reviews.length === 0 ? (
              <p className="text-sm text-ink-muted">نظری ثبت نشده.</p>
            ) : (
              reviews.map((r) => (
                <article key={r.id} className="rounded-lg2 border border-line bg-surface p-4 shadow-sm2">
                  <div className="mb-1 flex justify-between gap-2">
                    <span className="font-bold text-ink">{r.name}</span>
                    <span className="text-xs text-amber-600">{toPersianDigits(r.rating)} ★</span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    {r.branch?.name} · {r.reviewDate}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-ink-muted">{r.text}</p>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await deleteAdminReview(r.id);
                        setReviews((prev) => prev.filter((x) => x.id !== r.id));
                        showAlert({ type: "success", title: "حذف شد", message: "نظر حذف شد." });
                      } catch (e) {
                        showAlert({ type: "error", title: "خطا", message: e.message });
                      }
                    }}
                    className="mt-2 text-xs font-bold text-red-500 hover:underline"
                  >
                    حذف نظر
                  </button>
                </article>
              ))
            )}
          </div>
        )}

        {tab === "messages" && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <p className="text-sm text-ink-muted">پیامی نیست.</p>
            ) : (
              messages.map((m) => (
                <article
                  key={m.id}
                  className={`rounded-lg2 border p-4 shadow-sm2 ${
                    m.isRead ? "border-line bg-surface" : "border-primary/40 bg-primary-light/30"
                  }`}
                >
                  <div className="mb-1 flex flex-wrap justify-between gap-2">
                    <span className="font-bold text-ink">{m.name}</span>
                    {!m.isRead && <span className="text-xs font-bold text-primary">جدید</span>}
                  </div>
                  <p className="text-xs text-ink-muted" dir="ltr">
                    {m.phone} {m.email ? `· ${m.email}` : ""}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-ink">{m.message}</p>
                  <div className="mt-2 flex gap-3">
                    {!m.isRead && (
                      <button
                        type="button"
                        onClick={async () => {
                          await markMessageRead(m.id);
                          setMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, isRead: true } : x)));
                        }}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        علامت خوانده‌شده
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteAdminMessage(m.id);
                        setMessages((prev) => prev.filter((x) => x.id !== m.id));
                      }}
                      className="text-xs font-bold text-red-500 hover:underline"
                    >
                      حذف
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === "franchise" && (
          <div className="space-y-3">
            {franchise.length === 0 ? (
              <p className="text-sm text-ink-muted">درخواستی نیست.</p>
            ) : (
              franchise.map((f) => (
                <article
                  key={f.id}
                  className={`rounded-lg2 border p-4 shadow-sm2 ${
                    f.isRead ? "border-line bg-surface" : "border-primary/40 bg-primary-light/30"
                  }`}
                >
                  <div className="mb-1 flex justify-between">
                    <span className="font-bold text-ink">{f.fullName}</span>
                    <span className="text-xs text-ink-muted">{f.type === "consult" ? "مشاوره" : "نمایندگی"}</span>
                  </div>
                  <p className="text-xs text-ink-muted" dir="ltr">{f.phone}</p>
                  {(f.province || f.city) && (
                    <p className="mt-1 text-sm text-ink-muted">{[f.province, f.city].filter(Boolean).join(" · ")}</p>
                  )}
                  {f.address && <p className="mt-1 text-sm text-ink-muted">{f.address}</p>}
                  {!f.isRead && (
                    <button
                      type="button"
                      onClick={async () => {
                        await markFranchiseRead(f.id);
                        setFranchise((prev) => prev.map((x) => (x.id === f.id ? { ...x, isRead: true } : x)));
                      }}
                      className="mt-2 text-xs font-bold text-primary hover:underline"
                    >
                      علامت خوانده‌شده
                    </button>
                  )}
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
