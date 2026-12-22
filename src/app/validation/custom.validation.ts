import { z } from "zod";

export const EMAIL_SCHEMA = z
  .string()
  .trim()
  .max(100, "Email cannot exceed 100 characters")
  .pipe(z.email("Please enter a valid email address"));

export const PASSWORD_SCHEMA = z
  .string({ error: "Password must be string" })
  .min(8, { message: "Password must be at least 8 characters long." })
  .regex(/^(?=.*[A-Z])/, {
    message: "Password must contain at least 1 uppercase letter.",
  })
  .regex(/^(?=.*[!@#$%^&*])/, {
    message: "Password must contain at least 1 special character.",
  })
  .regex(/^(?=.*\d)/, {
    message: "Password must contain at least 1 number.",
  });

export const NAME_SCHEMA = z
  .string({ error: "Name must be string" })
  .trim()
  .min(2, { message: "Name must be at least 2 characters." })
  .max(50, { message: "Name is too long." });


export const SUBJECT_SCHEMA = z
  .string({ error: "Subject must be string" })
  .trim()
  .min(3, { message:  "Subject must be at least 3 characters." })
  .max(150, { message: "Subject cannot exceed 150 characters." });


export const MESSAGE_SCHEMA = z
  .string({ error: "MESSAGE_SCHEMA must be string" })
  .trim()
  .min(10, { message: "MESSAGE_SCHEMA must be at least 10 characters." })
  .max(2000, { message: "MESSAGE_SCHEMA cannot exceed 2000 characters." });

export const PHONE_SCHEMA = z
  .string({ error: "Phone must be string" })
  .trim()
  .min(10, { message: "Please enter a valid phone number." })
  .max(20, { message: "Phone number is too long." });