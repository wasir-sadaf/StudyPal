import api from "./api";

export const aiService = {
  summarize(content) {
    return api.post("/ai/summarize", { content });
  },
  flashcards(content) {
    return api.post("/ai/flashcards", { content });
  },
  chat(messages) {
    return api.post("/ai/chat", { messages });
  },
  suggestions() {
    return api.get("/ai/suggestions");
  }
};
