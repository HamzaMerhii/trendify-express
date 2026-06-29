import { Router } from "express";
import { validate } from "../middlewares/validate.middleware";
import { createItemSchema } from "../validators/item.validator";
import {
  createItem,
  deleteItem,
  getItem,
  getItemById,
  paginateItems,
  updateItem,
} from "../controllers/item.controller";

const router = Router();
router.post("/", validate(createItemSchema), createItem);
router.get("/", getItem);
router.get("/paginate", paginateItems);
router.get("/:id", getItemById);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);
export default router;
