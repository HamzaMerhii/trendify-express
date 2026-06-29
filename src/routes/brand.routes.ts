import { Router } from "express";
import { validate } from "../middlewares/validate.middleware";
import { createBrandSchema } from "../validators/brand.validator";
import {
  createBrand,
  deleteBrand,
  getBrand,
  getBrandById,
  updateBrand,
} from "../controllers/brand.controller";

const router = Router();
router.post("/", validate(createBrandSchema), createBrand);
router.get("/", getBrand);
router.get("/:id", getBrandById);
router.put("/:id", updateBrand);
router.delete("/:id", deleteBrand);
export default router;
