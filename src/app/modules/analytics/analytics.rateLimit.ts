import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { redisClient } from "../../config/redis.config";

export const analyticsEventRateLimit = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const ip =
    typeof req.ip === "string" && req.ip.length > 0 ? req.ip : "unknown";
  const key = `analytics-event:${ip}`;

  try {
    if (redisClient.isOpen) {
      const count = await redisClient.incr(key);
      if (count === 1) {
        await redisClient.expire(key, 60);
      }
      if (count > 60) {
        res.status(StatusCodes.TOO_MANY_REQUESTS).json({
          success: false,
          message: "Too many analytics events. Please try again later.",
        });
        return;
      }
    }
  } catch {
    // Analytics collection remains available if Redis is temporarily unavailable.
  }

  next();
};
