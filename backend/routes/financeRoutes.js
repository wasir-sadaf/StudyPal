import { Router } from "express";
import {
  createExpense,
  deleteExpense,
  expenseValidation,
  getExpenses,
  getFinanceAnalytics,
  updateExpense
} from "../controllers/financeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getExpenses);
router.get("/analytics", getFinanceAnalytics);
router.post("/", expenseValidation, validateRequest, createExpense);
router.put("/:id", expenseValidation, validateRequest, updateExpense);
router.delete("/:id", deleteExpense);

export default router;
