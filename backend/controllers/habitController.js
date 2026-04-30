import { body } from "express-validator";
import { Habit } from "../models/Habit.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const calculateStreak = (habits) => {
  let streak = 0;
  const sorted = [...habits].sort((a, b) => new Date(b.date) - new Date(a.date));
  let cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  for (const habit of sorted) {
    const habitDate = new Date(habit.date);
    habitDate.setHours(0, 0, 0, 0);
    const diffDays = Math.round((cursor - habitDate) / (1000 * 60 * 60 * 24));

    if (diffDays === 0 || diffDays === 1) {
      streak += 1;
      cursor = habitDate;
    } else {
      break;
    }
  }

  return streak;
};

export const habitValidation = [
  body("date").optional().isISO8601(),
  body("waterIntake").optional().isFloat({ min: 0 }),
  body("sleepHours").optional().isFloat({ min: 0 }),
  body("studyHours").optional().isFloat({ min: 0 }),
  body("workout").optional().isBoolean()
];

export const getHabits = asyncHandler(async (req, res) => {
  const habits = await Habit.find({ userId: req.user._id }).sort({ date: -1 }).limit(14);
  res.json({ success: true, data: habits });
});

export const upsertHabit = asyncHandler(async (req, res) => {
  const date = req.body.date ? new Date(req.body.date) : new Date();
  date.setHours(0, 0, 0, 0);

  const habit = await Habit.findOneAndUpdate(
    { userId: req.user._id, date },
    { ...req.body, userId: req.user._id, date },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );

  const habits = await Habit.find({ userId: req.user._id }).sort({ date: -1 }).limit(30);
  const streak = calculateStreak(habits);
  habit.streak = streak;
  await habit.save();

  res.json({
    success: true,
    message: "Habit entry saved.",
    data: habit
  });
});

export const getHabitAnalytics = asyncHandler(async (req, res) => {
  const habits = await Habit.find({ userId: req.user._id }).sort({ date: 1 }).limit(30);
  const streak = calculateStreak(habits);

  res.json({
    success: true,
    data: {
      streak,
      weeklyProgress: habits.slice(-7)
    }
  });
});
