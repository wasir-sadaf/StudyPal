import OpenAI from "openai";
import { env } from "../config/env.js";

let client;

const getClient = () => {
  if (!env.openAiApiKey) {
    return null;
  }

  if (!client) {
    client = new OpenAI({ apiKey: env.openAiApiKey });
  }

  return client;
};

const createFallbackFlashcards = (content) =>
  content
    .split(".")
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, 5)
    .map((sentence, index) => ({
      id: `fallback-${index + 1}`,
      front: `Key idea ${index + 1}`,
      back: sentence
    }));

export const summarizeStudyContent = async (content) => {
  const openai = getClient();
  if (!openai) {
    return "OpenAI is not configured yet. Add your API key to enable AI summaries.";
  }

  const response = await openai.chat.completions.create({
    model: env.openAiModel,
    temperature: 0.4,
    messages: [
      { role: "system", content: "You are a concise academic assistant that summarizes student notes into clear study bullets." },
      { role: "user", content: `Summarize these study notes with headings and bullet points:\n\n${content}` }
    ]
  });

  return response.choices[0]?.message?.content?.trim() || "No summary returned.";
};

export const generateFlashcards = async (content) => {
  const openai = getClient();
  if (!openai) {
    return createFallbackFlashcards(content);
  }

  const response = await openai.chat.completions.create({
    model: env.openAiModel,
    temperature: 0.5,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "Return JSON with a flashcards array. Each flashcard should have front and back fields."
      },
      {
        role: "user",
        content: `Create 5 concise study flashcards from the content below.\n\n${content}`
      }
    ]
  });

  const parsed = JSON.parse(response.choices[0]?.message?.content || "{\"flashcards\":[]}");
  return (parsed.flashcards || []).map((card, index) => ({
    id: `card-${index + 1}`,
    front: card.front,
    back: card.back
  }));
};

export const runStudyAssistantChat = async (messages) => {
  const openai = getClient();
  if (!openai) {
    return "OpenAI is not configured yet. Add your API key to enable the AI assistant.";
  }

  const response = await openai.chat.completions.create({
    model: env.openAiModel,
    temperature: 0.6,
    messages: [
      {
        role: "system",
        content: "You are StudyPal, a supportive student productivity coach. Give practical, accurate, concise help."
      },
      ...messages
    ]
  });

  return response.choices[0]?.message?.content?.trim() || "No response returned.";
};
