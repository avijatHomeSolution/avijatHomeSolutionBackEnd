import { Model } from "mongoose";

export interface INewsletter {
  _id?: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type NewsletterModel = Model<INewsletter>