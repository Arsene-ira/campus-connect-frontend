import api from "../api/api";

export const getAllServiceTypes = () => api.get("/service-types/all");
export const createServiceType = (data) =>
  api.post("/service-types/save", data);
export const updateServiceType = (id, data) =>
  api.put(`/service-types/update/${id}`, data);
export const deleteServiceType = (id) =>
  api.delete(`/service-types/delete/${id}`);
