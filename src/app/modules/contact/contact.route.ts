import { Router } from "express";
import { checkAuth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { UserRole } from "../user/user.interface";
import { ContactController } from "./contact.controller";
import { createContactZodSchema } from "./contact.validation";

const router = Router();

// Public: Submit contact message
router.post(
  "/",
  validateRequest(createContactZodSchema),
  ContactController.createContactMessage,
);

// Admin: Get all contact messages
router.get(
  "/",
  checkAuth(UserRole.ADMIN),
  ContactController.getAllContactMessages,
);

router.delete(
  "/:id",
  checkAuth(UserRole.ADMIN),
  ContactController.deleteContactMessage,
);

export const ContactRoutes = router;
