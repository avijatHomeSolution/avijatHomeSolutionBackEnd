import { randomUUID } from "crypto";
import { Contact } from "../contact/contact.model";
import { Order } from "../order/order.model";
import {
  AnalyticsEventType,
  IAnalyticsEvent,
} from "./analytics.interface";
import { AnalyticsEvent } from "./analytics.model";

export interface CreateAnalyticsEventPayload {
  eventType: AnalyticsEventType;
  pagePath: string;
  referrer?: string | null;
  timestamp?: string;
  eventId?: string;
  deduplicationKey?: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface TrafficSourceSummary {
  source: string;
  visits: number;
}

export interface EventBreakdownSummary {
  eventType: AnalyticsEventType;
  count: number;
  percentage: number;
}

export interface TopPageSummary {
  pagePath: string;
  views: number;
}

export interface AnalyticsDashboard {
  summary: {
    totalPageViews: number;
    totalOrders: number;
    totalContacts: number;
    views24h: number;
  };
  recentActivity: {
    last7Days: number;
    last30Days: number;
  };
  eventBreakdown: EventBreakdownSummary[];
  trafficSources: TrafficSourceSummary[];
  topPages: TopPageSummary[];
}

const normalizeTrafficSource = (referrer: string | null): string => {
  if (!referrer) {
    return "Direct";
  }

  try {
    const hostname = new URL(referrer).hostname.toLowerCase();
    if (hostname.includes("google")) return "Google";
    if (hostname.includes("facebook")) return "Facebook";
    if (hostname.includes("instagram")) return "Instagram";
    if (hostname.includes("bing")) return "Bing";
    return hostname || "Other";
  } catch {
    return "Other";
  }
};

export const AnalyticsService = {
  recordEvent: async (
    payload: CreateAnalyticsEventPayload,
  ): Promise<IAnalyticsEvent | null> => {
    const eventId = payload.eventId ?? randomUUID();
    const deduplicationKey =
      payload.deduplicationKey ?? payload.eventId ?? eventId;
    const timestamp = payload.timestamp
      ? new Date(payload.timestamp)
      : new Date();
    const referrer =
      typeof payload.referrer === "string" && payload.referrer.length > 0
        ? payload.referrer
        : null;

    await AnalyticsEvent.updateOne(
      { deduplicationKey },
      {
        $setOnInsert: {
          eventType: payload.eventType,
          pagePath: payload.pagePath,
          referrer,
          trafficSource: normalizeTrafficSource(referrer),
          timestamp,
          eventId,
          deduplicationKey,
          metadata: payload.metadata ?? {},
        },
      },
      { upsert: true, runValidators: true },
    );

    return AnalyticsEvent.findOne({ deduplicationKey }).lean();
  },

  getDashboard: async (): Promise<AnalyticsDashboard> => {
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setUTCDate(sevenDaysAgo.getUTCDate() - 7);
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setUTCDate(thirtyDaysAgo.getUTCDate() - 30);
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [
      totalPageViews,
      totalOrders,
      totalContacts,
      views24h,
      last7Days,
      last30Days,
      eventCounts,
      trafficCounts,
      topPageCounts,
    ] = await Promise.all([
      AnalyticsEvent.countDocuments({
        eventType: AnalyticsEventType.PAGE_VIEW,
      }),
      Order.countDocuments(),
      Contact.countDocuments(),
      AnalyticsEvent.countDocuments({
        eventType: AnalyticsEventType.PAGE_VIEW,
        timestamp: { $gte: twentyFourHoursAgo },
      }),
      AnalyticsEvent.countDocuments({ timestamp: { $gte: sevenDaysAgo } }),
      AnalyticsEvent.countDocuments({ timestamp: { $gte: thirtyDaysAgo } }),
      AnalyticsEvent.aggregate<{
        _id: AnalyticsEventType;
        count: number;
      }>([
        { $group: { _id: "$eventType", count: { $sum: 1 } } },
      ]),
      AnalyticsEvent.aggregate<{
        _id: string;
        count: number;
      }>([
        { $group: { _id: "$trafficSource", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      AnalyticsEvent.aggregate<{
        _id: string;
        count: number;
      }>([
        { $match: { eventType: AnalyticsEventType.PAGE_VIEW } },
        { $group: { _id: "$pagePath", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
    ]);

    const totalEventCount = eventCounts.reduce(
      (sum, item) => sum + item.count,
      0,
    );

    return {
      summary: {
        totalPageViews,
        totalOrders,
        totalContacts,
        views24h,
      },
      recentActivity: {
        last7Days,
        last30Days,
      },
      eventBreakdown: eventCounts
        .map((item) => ({
          eventType: item._id,
          count: item.count,
          percentage:
            totalEventCount === 0
              ? 0
              : Math.round((item.count / totalEventCount) * 100),
        }))
        .sort((a, b) => b.count - a.count),
      trafficSources: trafficCounts.map((item) => ({
        source: item._id || "Other",
        visits: item.count,
      })),
      topPages: topPageCounts.map((item) => ({
        pagePath: item._id,
        views: item.count,
      })),
    };
  },

  cleanupOldEvents: async (olderThanDays: number) => {
    const cutoff = new Date();
    cutoff.setUTCDate(cutoff.getUTCDate() - olderThanDays);

    const result = await AnalyticsEvent.deleteMany({
      timestamp: { $lt: cutoff },
    });

    return {
      cutoff,
      deletedCount: result.deletedCount,
    };
  },
};
