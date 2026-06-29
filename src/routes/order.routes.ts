import { Router } from "express";
import { validate } from "../middlewares/validate.middleware";
import { createOrderSchema } from "../validators/order.validator";
import {
  createOrder,
  deleteOrder,
  getOrder,
  getOrderById,
  updateOrder,
} from "../controllers/order.controller";

const router = Router();
router.post("/", validate(createOrderSchema), createOrder);
router.get("/", getOrder);
router.get("/:id", getOrderById);
router.put("/:id", updateOrder);
router.delete("/:id", deleteOrder);
export default router;
