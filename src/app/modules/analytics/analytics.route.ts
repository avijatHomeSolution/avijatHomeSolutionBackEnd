import { Router } from "express";
import { checkAuth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { UserRole } from "../user/user.interface";
import { AnalyticsController } from "./analytics.controller";
import { analyticsEventRateLimit } from "./analytics.rateLimit";
import {
  cleanupAnalyticsZodSchema,
  createAnalyticsEventZodSchema,
} from "./analytics.validation";

const router = Router();

router.post(
  "/events",
  analyticsEventRateLimit,
  validateRequest(createAnalyticsEventZodSchema),
  AnalyticsController.recordEvent,
);
router.get(
  "/dashboard",
  checkAuth(UserRole.ADMIN),
  AnalyticsController.getDashboard,
);
router.delete(
  "/cleanup",
  checkAuth(UserRole.ADMIN),
  validateRequest(cleanupAnalyticsZodSchema),
  AnalyticsController.cleanupOldEvents,
);

export const AnalyticsRoutes = router;
