import api from "./api";

export const calendarService = {
  list() {
    return api.get("/calendar");
  },
  create(payload) {
    return api.post("/calendar", payload);
  },
  update(id, payload) {
    return api.put(`/calendar/${id}`, payload);
  },
  remove(id) {
    return api.delete(`/calendar/${id}`);
  }
};
