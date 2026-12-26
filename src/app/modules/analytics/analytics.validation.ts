import { z } from "zod";
import { AnalyticsEventType } from "./analytics.interface";

const metadataValueSchema = z.union([
  z.string().max(500),
  z.number().finite(),
  z.boolean(),
]);

export const createAnalyticsEventZodSchema = z.object({
  eventType: z.enum([
    AnalyticsEventType.PAGE_VIEW,
    AnalyticsEventType.CONTACT,
    AnalyticsEventType.FORM_SUBMIT,
    AnalyticsEventType.PURCHASE,
  ]),
  pagePath: z
    .string()
    .trim()
    .min(1)
    .max(500)
    .refine((value) => value.startsWith("/")),
  referrer: z.string().trim().max(1000).nullable().optional(),
  timestamp: z.string().datetime().optional(),
  eventId: z.string().trim().min(1).max(128).optional(),
  deduplicationKey: z.string().trim().min(1).max(128).optional(),
  metadata: z.record(z.string(), metadataValueSchema).optional(),
});

export const cleanupAnalyticsZodSchema = z.object({
  olderThanDays: z.number().int().min(1).max(3650).default(90),
});
