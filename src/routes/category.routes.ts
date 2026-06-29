import { Router } from "express";
import { validate } from "../middlewares/validate.middleware";
import { createCategorySchema } from "../validators/category.validator";
import {
  createCategory,
  deleteCategory,
  getCategory,
  getCategoryById,
  updateCategory,
} from "../controllers/category.controller";

const router = Router();
router.post("/", validate(createCategorySchema), createCategory);
router.get("/", getCategory);
router.get("/:id", getCategoryById);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);
export default router;
