import { Router } from "express";
import { validateRequest } from "../../middleware/validateRequest";
import { OrderController } from "./order.controller";
import { createOrderZodSchema } from "./order.validation";

const router = Router();

router.post("/", validateRequest(createOrderZodSchema), OrderController.createOrder);

export const OrderRoutes = router;
