import { Router } from "express";
import {
  getProfile,
  login,
  loginValidation,
  register,
  registerValidation,
  updatePreferences,
  updatePreferencesValidation
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";
import { authLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/register", authLimiter, registerValidation, validateRequest, register);
router.post("/login", authLimiter, loginValidation, validateRequest, login);
router.get("/profile", protect, getProfile);
router.patch("/preferences", protect, updatePreferencesValidation, validateRequest, updatePreferences);

export default router;
