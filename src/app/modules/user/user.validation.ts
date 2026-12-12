import { z } from "zod";
import { UserRole, UserStatus } from "./user.interface";

export const createUserZodSchema = z.object({
  name: z
    .string({ error: "Name must be a string" })
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(50, { message: "Name cannot exceed 50 characters" }),

  email: z
    .string({ error: "Email must be a string" })
    .email({ message: "Invalid email address" }),

  password: z
    .string({ error: "Password must be a string" })
    .min(8, { message: "Password must be at least 8 characters long" }),
});

export const updateUserZodSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  role: z.nativeEnum(UserRole).optional(),
  status: z.nativeEnum(UserStatus).optional(),
});
