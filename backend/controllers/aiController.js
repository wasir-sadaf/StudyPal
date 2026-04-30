import { body } from "express-validator";
import { Task } from "../models/Task.js";
import { Event } from "../models/Event.js";
import { Habit } from "../models/Habit.js";
import { summarizeStudyContent, generateFlashcards, runStudyAssistantChat } from "../services/openaiService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const summaryValidation = [body("content").trim().notEmpty().withMessage("Content is required.")];
export const chatValidation = [body("messages").isArray({ min: 1 }).withMessage("Messages array is required.")];

export const summarizeNote = asyncHandler(async (req, res) => {
  const summary = await summarizeStudyContent(req.body.content);
  res.json({ success: true, data: { summary } });
});

export const generateNoteFlashcards = asyncHandler(async (req, res) => {
  const flashcards = await generateFlashcards(req.body.content);
  res.json({ success: true, data: { flashcards } });
});

export const chatWithAssistant = asyncHandler(async (req, res) => {
  const reply = await runStudyAssistantChat(req.body.messages);
  res.json({ success: true, data: { reply } });
});

export const getProductivitySuggestions = asyncHandler(async (req, res) => {
  const [tasks, events, habits] = await Promise.all([
    Task.find({ userId: req.user._id, completed: false }).sort({ dueDate: 1 }).limit(5),
    Event.find({ userId: req.user._id }).sort({ date: 1 }).limit(5),
    Habit.find({ userId: req.user._id }).sort({ date: -1 }).limit(7)
  ]);

  const latestHabit = habits[0];
  const suggestions = [
    tasks.length > 0 ? `Focus first on "${tasks[0].title}" to reduce deadline pressure.` : "Your task list is clear. This is a good moment to plan the next study sprint.",
    events.length > 0 ? `You have ${events.length} upcoming calendar items. Block prep time before the next deadline.` : "Your calendar is open. Consider scheduling deep-work study sessions for the week.",
    latestHabit?.studyHours < 2 ? "Your recent study hours are low. A 25-minute Pomodoro session would help rebuild momentum." : "Your study routine is looking steady. Protect that streak with a lighter review block today."
  ];

  res.json({ success: true, data: { suggestions } });
});
