import { Router } from "express";
import { validate } from "../middlewares/validate.middleware";
import { createCustomerSchema } from "../validators/customer.validator";
import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  getCustomerById,
  updateCustomer,
} from "../controllers/customer.controller";

const router = Router();
router.post("/", validate(createCustomerSchema), createCustomer);
router.get("/", getCustomer);
router.get("/:id", getCustomerById);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);
export default router;
