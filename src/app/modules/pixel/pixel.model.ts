import { model, Schema } from "mongoose";
import { IPixelConfiguration } from "./pixel.interface";

const pixelConfigurationSchema = new Schema<IPixelConfiguration>(
  {
    pixelId: {
      type: String,
      required: true,
      trim: true,
      match: /^\d{15,16}$/,
    },
    active: {
      type: Boolean,
      required: true,
      default: true,
    },
    ownerEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

pixelConfigurationSchema.index({ ownerEmail: 1 }, { unique: true });

export const PixelConfiguration = model<IPixelConfiguration>(
  "PixelConfiguration",
  pixelConfigurationSchema,
);
