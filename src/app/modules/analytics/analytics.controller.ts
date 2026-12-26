import { StatusCodes } from "http-status-codes";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import {
  AnalyticsService,
  CreateAnalyticsEventPayload,
} from "./analytics.service";

export const AnalyticsController = {
  recordEvent: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body as CreateAnalyticsEventPayload;
    const event = await AnalyticsService.recordEvent(payload);

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Analytics event recorded successfully.",
      data: event,
    });
  }),

  getDashboard: catchAsync(async (_req: TRequest, res: TResponse) => {
    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Analytics dashboard retrieved successfully.",
      data: await AnalyticsService.getDashboard(),
    });
  }),

  cleanupOldEvents: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body as { olderThanDays: number };
    const result = await AnalyticsService.cleanupOldEvents(
      payload.olderThanDays,
    );

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Old analytics records cleaned up successfully.",
      data: result,
    });
  }),
};
