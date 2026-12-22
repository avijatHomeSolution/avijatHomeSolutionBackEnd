import { z } from "zod";
import { EMAIL_SCHEMA } from "../../validation/custom.validation";

export const createNewsletterZodSchema = z.object({
  email: EMAIL_SCHEMA,
});