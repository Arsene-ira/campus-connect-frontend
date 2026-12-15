import api from "../api/api";

export const getAllVendors = () => api.get("/vendors/all");
export const getVendorById = (id) => api.get(`/vendors/${id}`);
export const createVendor = (data) => api.post("/vendors/save", data);
export const updateVendor = (id, data) =>
  api.put(`/vendors/update/${id}`, data);
export const deleteVendor = (id) => api.delete(`/vendors/delete/${id}`);
export const addServiceTypeToVendor = (vendorId, serviceTypeId) =>
  api.put(`/vendors/${vendorId}/service-types/${serviceTypeId}`);
export const changeVendorKiosk = (vendorId, kioskNumber) =>
  api.patch(`/vendors/${vendorId}/kiosk`, null, { params: { kioskNumber } });
