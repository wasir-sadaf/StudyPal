import { body } from "express-validator";
import { Expense } from "../models/Expense.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { groupTotalByMonth } from "../utils/stats.js";

export const expenseValidation = [
  body("amount").isFloat({ min: 0 }).withMessage("Amount must be a positive number."),
  body("category").trim().notEmpty().withMessage("Category is required."),
  body("date").optional().isISO8601()
];

export const getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1 });
  res.json({ success: true, data: expenses });
});

export const createExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.create({ ...req.body, userId: req.user._id });
  res.status(201).json({ success: true, message: "Expense created.", data: expense });
});

export const updateExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, {
    new: true,
    runValidators: true
  });

  if (!expense) {
    throw new ApiError(404, "Expense not found.");
  }

  res.json({ success: true, message: "Expense updated.", data: expense });
});

export const deleteExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!expense) {
    throw new ApiError(404, "Expense not found.");
  }

  res.json({ success: true, message: "Expense deleted." });
});

export const getFinanceAnalytics = asyncHandler(async (req, res) => {
  const expenses = await Expense.find({ userId: req.user._id }).sort({ date: 1 });
  const monthlySpend = groupTotalByMonth(expenses, "amount");
  const totalSpend = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budget = req.user.preferences.monthlyBudget || 0;

  res.json({
    success: true,
    data: {
      totalSpend,
      budget,
      savings: Math.max(budget - totalSpend, 0),
      monthlySpend
    }
  });
});
