import { StatusCodes } from "http-status-codes";
import { randomBytes } from "crypto";
import { TRequest, TResponse } from "../../types/global";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { Order } from "./order.model";
import { AnalyticsService } from "../analytics/analytics.service";
import { AnalyticsEventType } from "../analytics/analytics.interface";

export const OrderController = {
  createOrder: catchAsync(async (req: TRequest, res: TResponse) => {
    const payload = req.body;
    const subtotal = payload.items.reduce(
      (sum: number, item: { unitPrice: number; quantity: number }) =>
        sum + item.unitPrice * item.quantity,
      0,
    );

    if (subtotal !== payload.subtotal || subtotal + payload.deliveryCharge !== payload.total) {
      return sendResponse(res, {
        statusCode: StatusCodes.BAD_REQUEST,
        success: false,
        message: "The order totals do not match the submitted items.",
        data: null,
      });
    }

    const orderNumber = `AVH-${randomBytes(4).toString("hex").toUpperCase()}`;
    const order = await Order.create({
      ...payload,
      orderNumber,
      status: "pending",
    });

    const orderId = order._id.toString();
    void AnalyticsService.recordEvent({
      eventType: AnalyticsEventType.PURCHASE,
      pagePath: "/cart",
      timestamp: new Date().toISOString(),
      eventId: orderId,
      deduplicationKey: orderId,
      metadata: {
        orderNumber: order.orderNumber,
        total: order.total,
      },
    }).catch((error: unknown) => {
      const details =
        error instanceof Error ? error.message : "Unknown analytics error";
      process.stderr.write(
        `Supplementary analytics event failed for order ${orderId}: ${details}\n`,
      );
    });

    sendResponse(res, {
      statusCode: StatusCodes.CREATED,
      success: true,
      message: "Order placed successfully.",
      data: {
        orderNumber: order.orderNumber,
        total: order.total,
      },
    });
  }),
};
