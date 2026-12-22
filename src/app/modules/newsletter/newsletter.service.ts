import { StatusCodes } from "http-status-codes";
import { AppError } from "../../errorHelpers/AppError";
import { INewsletter } from "./newsletter.interface";
import { Newsletter } from "./newsletter.model";
import { QueryBuilder } from "../../utils/queryBuilder";
import { newsletterSearchableFields } from "./newsletter.constants";

export const NewsletterService = {
  subscribeNewsletter: async (payload: INewsletter) => {
    const email = payload.email.toLowerCase().trim();

    const existingSubscriber = await Newsletter.findOne({ email });

    if (existingSubscriber) {
      throw new AppError(
        StatusCodes.CONFLICT,
        "This email is already subscribed to our newsletter."
      );
    }

    const subscriber = await Newsletter.create({ email });

    return subscriber;
  },

  getAllSubscribers: async (query: Record<string, string>) => {
     const newsletterQueryBuilder = new QueryBuilder(
      Newsletter.find(),
      query
    )
      .search(newsletterSearchableFields)
      .filter()
      .sort()
      .paginate()
      .fields();

    const [data, meta] = await Promise.all([
      newsletterQueryBuilder
        .build()
        .select("-password -auths -isPasswordResetTokenUsed"),
      newsletterQueryBuilder.getMeta(),
    ]);

    return {
      data,
      meta,
    }; 
  },

  getNewsletterStats: async () => {
    const now = new Date();

    // Current month boundaries
    const currentMonthStart = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
    );

    const nextMonthStart = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)
    );

    // Previous month boundaries
    const previousMonthStart = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)
    );

    const [totalSubscribers, thisMonth, previousMonth] =
      await Promise.all([
        Newsletter.countDocuments(),

        Newsletter.countDocuments({
          createdAt: {
            $gte: currentMonthStart,
            $lt: nextMonthStart,
          },
        }),

        Newsletter.countDocuments({
          createdAt: {
            $gte: previousMonthStart,
            $lt: currentMonthStart,
          },
        }),
      ]);

    // Calculate monthly growth rate
    const growthRate =
      previousMonth === 0
        ? 0
        : Number(
            (((thisMonth - previousMonth) / previousMonth) * 100).toFixed(1)
          );

    return {
      totalSubscribers,
      thisMonth,
      growthRate,
    };
  },

  deleteNewsletter: async (id:  string) => {
    const deletedSubscriber = await Newsletter.findByIdAndDelete(id);

    if (!deletedSubscriber) {
      throw new AppError(
        StatusCodes.NOT_FOUND,
        "Subscriber not found. Unable to delete."
      );
    }
  } 
};