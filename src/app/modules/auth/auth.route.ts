import { Router } from "express";
import { validateRequest } from "../../middleware/validateRequest";
import { createUserZodSchema } from "../user/user.validation";
import { AuthController } from "./auth.controller";




const router = Router();


router.post("/register", validateRequest(createUserZodSchema), AuthController.createUser);



export const  AuthRoutes = router;