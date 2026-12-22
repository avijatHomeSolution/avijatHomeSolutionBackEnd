import { StatusCodes } from "http-status-codes";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { ContactService } from "./contact.service";

export const ContactController = {
  createContactMessage: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;

    const contactMessage = await ContactService.createContactMessage(payload);

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Your message has been sent successfully.",
      data: contactMessage,
    });
  }),

  getAllContactMessages: catchAsync(async (req: TRequest, res: TResponse) => {
    const query = req.query;

    const messages = await ContactService.getAllContactMessages(
      query as Record<string, string>,
    );

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Contact messages retrieved successfully.",
      data: messages.data,
      meta: messages.meta,
    });
  }),

  deleteContactMessage: catchAsync(async (req: TRequest, res: TResponse) => {
    const { id } = req.params;

    const contactMessage = await ContactService.deleteContactMessage(id);

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Contact message deleted successfully.",
      data: contactMessage,
    });
  }),
};
