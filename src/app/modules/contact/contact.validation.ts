import { z } from "zod";
import {
  EMAIL_SCHEMA,
  NAME_SCHEMA,
  PHONE_SCHEMA,
  SUBJECT_SCHEMA,
  MESSAGE_SCHEMA
} from "../../validation/custom.validation";

export const createContactZodSchema = z.object({
  name: NAME_SCHEMA,

  email: EMAIL_SCHEMA,

  phone: PHONE_SCHEMA,

  subject: SUBJECT_SCHEMA,

  message: MESSAGE_SCHEMA,
});