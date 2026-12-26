import { StatusCodes } from "http-status-codes";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { PixelService } from "./pixel.service";
import { JwtPayload } from "jsonwebtoken";

export const PixelController = {
  getConfiguration: catchAsync(async (_req: TRequest, res: TResponse) => {
    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Pixel configuration retrieved successfully.",
      data: await PixelService.getConfiguration(),
    });
  }),

  getPublicConfiguration: catchAsync(async (_req: TRequest, res: TResponse) => {
    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Active pixel configuration retrieved successfully.",
      data: await PixelService.getPublicConfiguration(),
    });
  }),

  upsertConfiguration: catchAsync(async (req: TRequest, res: TResponse) => {
    const ownerEmail = (req.user as JwtPayload | undefined)?.email as
      | string
      | undefined;
    if (!ownerEmail) {
      throw new Error("Authenticated owner email is missing.");
    }

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Pixel configuration saved successfully.",
      data: await PixelService.upsertConfiguration(ownerEmail, req.body),
    });
  }),

  updateStatus: catchAsync(async (req: TRequest, res: TResponse) => {
    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Pixel status updated successfully.",
      data: await PixelService.updateStatus(req.body.active),
    });
  }),

  deleteConfiguration: catchAsync(async (_req: TRequest, res: TResponse) => {
    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Pixel configuration deleted successfully.",
      data: await PixelService.deleteConfiguration(),
    });
  }),
};
