import { body } from "express-validator";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateToken } from "../utils/jwt.js";

export const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Valid email is required."),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters.")
];

export const loginValidation = [
  body("email").isEmail().withMessage("Valid email is required."),
  body("password").notEmpty().withMessage("Password is required.")
];

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "Email is already registered.");
  }

  const user = await User.create({ name, email, password });
  const token = generateToken({ userId: user._id });

  res.status(201).json({
    success: true,
    message: "Account created successfully.",
    data: {
      token,
      user: user.toSafeObject()
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = generateToken({ userId: user._id });

  res.json({
    success: true,
    message: "Login successful.",
    data: {
      token,
      user: user.toSafeObject()
    }
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: req.user.toSafeObject()
  });
});

export const updatePreferencesValidation = [
  body("theme").optional().isIn(["light", "dark", "system"]),
  body("studyGoalHours").optional().isFloat({ min: 0 }),
  body("monthlyBudget").optional().isFloat({ min: 0 })
];

export const updatePreferences = asyncHandler(async (req, res) => {
  req.user.preferences = {
    ...req.user.preferences,
    ...req.body
  };
  await req.user.save();

  res.json({
    success: true,
    message: "Preferences updated.",
    data: req.user.toSafeObject()
  });
});
