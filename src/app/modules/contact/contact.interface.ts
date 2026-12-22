import { Model } from "mongoose";

export interface IContact {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ContactModel = Model<IContact>;