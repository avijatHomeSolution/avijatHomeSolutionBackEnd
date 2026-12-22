import { StatusCodes } from "http-status-codes";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { NewsletterService } from "./newsletter.service";

export const NewsletterController = {
  subscribeNewsletter: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const subscriber = await NewsletterService.subscribeNewsletter(payload);

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Successfully subscribed to our newsletter.",
      data: subscriber,
    });
  }),

  getAllSubscribers: catchAsync(async (req: TRequest, res: TResponse) => {
    const query = req.query;
    const subscriber = await NewsletterService.getAllSubscribers(
      query as Record<string, string>,
    );

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Successfully retrieved all subscribers.",
      data: subscriber.data,
      meta: subscriber.meta,
    });
  }),

  getNewsletterStats: catchAsync(async (req: TRequest, res: TResponse) => {
    const stats = await NewsletterService.getNewsletterStats();

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Newsletter statistics retrieved successfully",
      data: stats,
    });
  }),

  deleteSubscriber: catchAsync(async (req: TRequest, res: TResponse) => {
    const { id } = req.params;

    await NewsletterService.deleteNewsletter(id);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Subscriber deleted successfully.",
      data: null,
    });
  }),
};
