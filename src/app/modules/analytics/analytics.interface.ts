export enum AnalyticsEventType {
  PAGE_VIEW = "PageView",
  CONTACT = "Contact",
  FORM_SUBMIT = "FormSubmit",
  PURCHASE = "Purchase",
}

export interface IAnalyticsEvent {
  eventType: AnalyticsEventType;
  pagePath: string;
  referrer: string | null;
  trafficSource: string;
  timestamp: Date;
  eventId: string;
  deduplicationKey: string;
  metadata: Record<string, string | number | boolean>;
  createdAt?: Date;
  updatedAt?: Date;
}

