import api from "../api/api";

export const createServiceReview = (serviceOrderId, data) =>
  api.post("/service-reviews/save", data, { params: { serviceOrderId } });
export const getReviewsOfStudent = (studentNumber) =>
  api.get(`/service-reviews/student/${studentNumber}`);
export const deleteServiceReview = (id) =>
  api.delete(`/service-reviews/delete/${id}`);
