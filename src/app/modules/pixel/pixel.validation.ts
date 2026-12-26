import { z } from "zod";

export const upsertPixelConfigurationZodSchema = z.object({
  pixelId: z
    .string()
    .trim()
    .regex(/^\d{15,16}$/, "Pixel ID must contain 15 to 16 digits."),
  active: z.boolean().optional(),
});

export const updatePixelStatusZodSchema = z.object({
  active: z.boolean(),
});
