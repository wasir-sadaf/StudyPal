import api from "./api";

export const tasksService = {
  list(params) {
    return api.get("/tasks", { params });
  },
  create(payload) {
    return api.post("/tasks", payload);
  },
  update(id, payload) {
    return api.put(`/tasks/${id}`, payload);
  },
  remove(id) {
    return api.delete(`/tasks/${id}`);
  }
};
