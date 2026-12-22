import { Router } from "express";
import { checkAuth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { UserRole } from "../user/user.interface";
import { NewsletterController } from "./newsletter.controller";
import { createNewsletterZodSchema } from "./newsletter.validation";

const router = Router();


router.post(
  "/",
  validateRequest(createNewsletterZodSchema),
  NewsletterController.subscribeNewsletter
);


router.get(
  "/",
  checkAuth(UserRole.ADMIN),
  NewsletterController.getAllSubscribers
);

router.get(
  "/stats",
  checkAuth(UserRole.ADMIN),
  NewsletterController.getNewsletterStats
);

router.delete(
  "/:id",
  checkAuth(UserRole.ADMIN),
  NewsletterController.deleteSubscriber
);

export const NewsletterRoutes = router;