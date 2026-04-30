import { Router } from "express";
import { createTask, deleteTask, getTasks, taskValidation, updateTask } from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/errorMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getTasks);
router.post("/", taskValidation, validateRequest, createTask);
router.put("/:id", taskValidation, validateRequest, updateTask);
router.delete("/:id", deleteTask);

export default router;
