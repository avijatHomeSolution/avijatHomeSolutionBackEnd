import { Router } from "express";
import { checkAuth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { UserRole } from "../user/user.interface";
import { PixelController } from "./pixel.controller";
import {
  updatePixelStatusZodSchema,
  upsertPixelConfigurationZodSchema,
} from "./pixel.validation";

const router = Router();

router.get("/public", PixelController.getPublicConfiguration);
router.get("/", checkAuth(UserRole.ADMIN), PixelController.getConfiguration);
router.put(
  "/",
  checkAuth(UserRole.ADMIN),
  validateRequest(upsertPixelConfigurationZodSchema),
  PixelController.upsertConfiguration,
);
router.patch(
  "/status",
  checkAuth(UserRole.ADMIN),
  validateRequest(updatePixelStatusZodSchema),
  PixelController.updateStatus,
);
router.delete("/", checkAuth(UserRole.ADMIN), PixelController.deleteConfiguration);

export const PixelRoutes = router;
