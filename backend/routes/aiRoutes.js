import { Router } from "express";
import {
  chatValidation,
  chatWithAssistant,
  generateNoteFlashcards,
  getProductivitySuggestions,
  summarizeNote,
  summaryValidation
} from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";

const router = Router();

router.use(protect);
router.get("/suggestions", getProductivitySuggestions);
router.post("/summarize", summaryValidation, validateRequest, summarizeNote);
router.post("/flashcards", summaryValidation, validateRequest, generateNoteFlashcards);
router.post("/chat", chatValidation, validateRequest, chatWithAssistant);

export default router;
