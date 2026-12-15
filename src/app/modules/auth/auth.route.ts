import { Router } from "express";
import { validateRequest } from "../../middleware/validateRequest";
import { createUserZodSchema } from "../user/user.validation";
import { AuthController } from "./auth.controller";

const router = Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  AuthController.createUser,
);


router.post("/login", AuthController.credentialLogin);
router.post("/verify-email", AuthController.verifyUser);
router.post("/resend-verification-code", AuthController.resendVerificationOtp);
router.post("/forgot-password", AuthController.forgotPassword);
router.post("/reset-password", AuthController.resetPassword);
router.post("/logout", AuthController.logout);

export const AuthRoutes = router;
