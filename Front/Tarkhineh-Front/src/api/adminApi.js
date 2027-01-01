import { apiFetch } from "./client";

export const fetchAdminDashboard = () => apiFetch("/admin/dashboard");
export const fetchAdminOrders = (status) =>
  apiFetch(`/admin/orders${status ? `?status=${status}` : ""}`);
export const updateOrderStatus = (id, status) =>
  apiFetch(`/admin/orders/${id}/status`, { method: "PATCH", body: { status } });
export const fetchAdminReviews = () => apiFetch("/admin/reviews");
export const deleteAdminReview = (id) =>
  apiFetch(`/admin/reviews/${id}`, { method: "DELETE" });
export const fetchAdminMessages = () => apiFetch("/admin/messages");
export const markMessageRead = (id) =>
  apiFetch(`/admin/messages/${id}/read`, { method: "POST" });
export const deleteAdminMessage = (id) =>
  apiFetch(`/admin/messages/${id}`, { method: "DELETE" });
export const fetchFranchiseRequests = () => apiFetch("/admin/franchise-requests");
export const markFranchiseRead = (id) =>
  apiFetch(`/admin/franchise-requests/${id}/read`, { method: "POST" });
export const submitContact = (body) =>
  apiFetch("/contact", { method: "POST", body });
export const submitFranchise = (body) =>
  apiFetch("/franchise", { method: "POST", body });
