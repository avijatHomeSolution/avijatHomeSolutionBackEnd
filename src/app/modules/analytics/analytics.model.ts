import { model, Schema } from "mongoose";
import {
  AnalyticsEventType,
  IAnalyticsEvent,
} from "./analytics.interface";

const analyticsEventSchema = new Schema<IAnalyticsEvent>(
  {
    eventType: {
      type: String,
      enum: Object.values(AnalyticsEventType),
      required: true,
      index: true,
    },
    pagePath: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    referrer: {
      type: String,
      default: null,
      maxlength: 1000,
    },
    trafficSource: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    timestamp: {
      type: Date,
      required: true,
      index: true,
    },
    eventId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 128,
    },
    deduplicationKey: {
      type: String,
      required: true,
      trim: true,
      maxlength: 128,
      unique: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
      required: true,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

analyticsEventSchema.index({ eventType: 1, timestamp: -1 });
analyticsEventSchema.index({ pagePath: 1, timestamp: -1 });
analyticsEventSchema.index({ trafficSource: 1, timestamp: -1 });

export const AnalyticsEvent = model<IAnalyticsEvent>(
  "AnalyticsEvent",
  analyticsEventSchema,
);
