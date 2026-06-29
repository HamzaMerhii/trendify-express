import { Router } from "express";
import {
  createPermission,
  getPermission,
  getPermissionById,
  updatePermission,
  deletePermission,
} from "../controllers/permission.controller";
import { validate } from "../middlewares/validate.middleware";
import { createPermissionSchema } from "../validators/permission.validator";
const router = Router();

router.post("/", validate(createPermissionSchema), createPermission);
router.get("/", getPermission);
router.get("/:id", getPermissionById);
router.put("/:id", updatePermission);
router.delete("/:id", deletePermission);

export default router;
