import { Router } from "express";
import { createEvent, deleteEvent, eventValidation, getEvents, updateEvent } from "../controllers/calendarController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getEvents);
router.post("/", eventValidation, validateRequest, createEvent);
router.put("/:id", eventValidation, validateRequest, updateEvent);
router.delete("/:id", deleteEvent);

export default router;
