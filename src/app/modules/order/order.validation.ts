import { z } from "zod";

export const createOrderZodSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(2).max(100),
    phone: z
      .string()
      .trim()
      .regex(/^(?:\+?880|0)1[3-9]\d{8}$/),
    address: z.string().trim().min(10).max(500),
  }),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        name: z.string().min(1),
        sku: z.string().min(1),
        optionSummary: z.string(),
        unitPrice: z.number().finite().nonnegative(),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1),
  deliveryLabel: z.string().trim().min(1),
  subtotal: z.number().finite().nonnegative(),
  deliveryCharge: z.number().finite().nonnegative(),
  total: z.number().finite().nonnegative(),
  paymentMethod: z.literal("cod"),
});
