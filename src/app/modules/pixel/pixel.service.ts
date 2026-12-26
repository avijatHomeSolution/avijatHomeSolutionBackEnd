import { PixelConfiguration } from "./pixel.model";

export const PixelService = {
  getConfiguration: async () =>
    PixelConfiguration.findOne().sort({ updatedAt: -1 }).lean(),

  getPublicConfiguration: async () => {
    const configuration = await PixelConfiguration.findOne({
      active: true,
    })
      .select("pixelId active updatedAt")
      .lean();

    if (!configuration) {
      return null;
    }

    return {
      pixelId: configuration.pixelId,
      active: configuration.active,
      updatedAt: configuration.updatedAt,
    };
  },

  upsertConfiguration: async (
    ownerEmail: string,
    payload: { pixelId: string; active?: boolean },
  ) =>
    PixelConfiguration.findOneAndUpdate(
      {},
      {
        $set: {
          pixelId: payload.pixelId,
          active: payload.active ?? true,
          ownerEmail,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    ).lean(),

  updateStatus: async (active: boolean) =>
    PixelConfiguration.findOneAndUpdate(
      {},
      { $set: { active } },
      { new: true, runValidators: true },
    ).lean(),

  deleteConfiguration: async () =>
    PixelConfiguration.findOneAndDelete({}).lean(),
};
