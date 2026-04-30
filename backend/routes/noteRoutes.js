import { Router } from "express";
import { createNote, deleteNote, getNotes, noteValidation, previewMarkdown, updateNote } from "../controllers/notesController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getNotes);
router.post("/", noteValidation, validateRequest, createNote);
router.post("/preview-markdown", previewMarkdown);
router.put("/:id", noteValidation, validateRequest, updateNote);
router.delete("/:id", deleteNote);

export default router;
