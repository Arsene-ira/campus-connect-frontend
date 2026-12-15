import api from "../api/api";

export const getAllKiosks = () => api.get("/kiosks/all");
export const getFreeKiosks = () => api.get("/kiosks/free");
export const createKiosk = (data) => api.post("/kiosks/save", data);
export const updateKiosk = (id, data) => api.put(`/kiosks/update/${id}`, data);
export const deleteKiosk = (id) => api.delete(`/kiosks/delete/${id}`);
