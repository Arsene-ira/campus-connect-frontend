import api from "../api/api";

export const getAllServiceOrders = () => api.get("/service-orders/all");
export const getServiceOrderById = (id) => api.get(`/service-orders/${id}`);
export const getServiceOrdersByStatus = (status) =>
  api.get("/service-orders/by-status", { params: { status } });
export const getServiceOrdersBetween = (start, end) =>
  api.get("/service-orders/between", { params: { start, end } });
export const createServiceOrder = (data) =>
  api.post("/service-orders/save", data);
export const changeServiceOrderStatus = (id, status) =>
  api.patch(`/service-orders/${id}/status`, null, { params: { status } });
export const deleteServiceOrder = (id) =>
  api.delete(`/service-orders/delete/${id}`);
export const getStatsByStatus = () =>
  api.get("/service-orders/stats/by-status");
