import api from "./api";

export const notesService = {
  list(search = "") {
    return api.get("/notes", { params: { search } });
  },
  create(payload) {
    return api.post("/notes", payload);
  },
  update(id, payload) {
    return api.put(`/notes/${id}`, payload);
  },
  remove(id) {
    return api.delete(`/notes/${id}`);
  },
  previewMarkdown(content) {
    return api.post("/notes/preview-markdown", { content });
  }
};
