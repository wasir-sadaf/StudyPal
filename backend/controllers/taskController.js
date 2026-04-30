import { body } from "express-validator";
import { Task } from "../models/Task.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const taskValidation = [
  body("title").trim().notEmpty().withMessage("Title is required."),
  body("priority").optional().isIn(["low", "medium", "high"]),
  body("completed").optional().isBoolean()
];

export const getTasks = asyncHandler(async (req, res) => {
  const filter = { userId: req.user._id };
  if (req.query.completed === "true") filter.completed = true;
  if (req.query.completed === "false") filter.completed = false;
  if (req.query.category) filter.category = req.query.category;

  const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
  res.json({ success: true, data: tasks });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({ ...req.body, userId: req.user._id });
  res.status(201).json({ success: true, message: "Task created.", data: task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, {
    new: true,
    runValidators: true
  });

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  res.json({ success: true, message: "Task updated.", data: task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  res.json({ success: true, message: "Task deleted." });
});
