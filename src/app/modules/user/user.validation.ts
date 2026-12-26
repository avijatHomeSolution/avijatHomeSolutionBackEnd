import { z } from "zod";
import {
  EMAIL_SCHEMA,
  NAME_SCHEMA,
  PASSWORD_SCHEMA,
} from "../../validation/custom.validation";
import { UserRole, UserStatus } from "./user.interface";

export const createUserZodSchema = z.object({
  name: NAME_SCHEMA,

  email: EMAIL_SCHEMA,

  password: PASSWORD_SCHEMA,
});

export const updateUserZodSchema = z.object({
  name: NAME_SCHEMA.optional(),
  email: EMAIL_SCHEMA.optional(),
  role: z.nativeEnum(UserRole).optional(),
});

export const updateUserStatusZodSchema = z.object({
  status: z.nativeEnum(UserStatus),
});
