import api from "./api";

export const financeService = {
  list() {
    return api.get("/finance");
  },
  analytics() {
    return api.get("/finance/analytics");
  },
  create(payload) {
    return api.post("/finance", payload);
  },
  update(id, payload) {
    return api.put(`/finance/${id}`, payload);
  },
  remove(id) {
    return api.delete(`/finance/${id}`);
  }
};
