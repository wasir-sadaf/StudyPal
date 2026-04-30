import { Router } from "express";
import { getHabitAnalytics, getHabits, habitValidation, upsertHabit } from "../controllers/habitController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getHabits);
router.get("/analytics", getHabitAnalytics);
router.post("/", habitValidation, validateRequest, upsertHabit);

export default router;
