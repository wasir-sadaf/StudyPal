import api from "./api";

export const habitService = {
  list() {
    return api.get("/habits");
  },
  analytics() {
    return api.get("/habits/analytics");
  },
  save(payload) {
    return api.post("/habits", payload);
  }
};
