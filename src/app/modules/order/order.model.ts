import { Schema, model } from "mongoose";

export interface IOrder {
  orderNumber: string;
  customer: {
    fullName: string;
    phone: string;
    address: string;
  };
  items: Array<{
    productId: string;
    name: string;
    sku: string;
    optionSummary: string;
    unitPrice: number;
    quantity: number;
  }>;
  deliveryLabel: string;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: "cod";
  status: "pending";
}

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
    },
    items: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        sku: { type: String, required: true },
        optionSummary: { type: String, required: true },
        unitPrice: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    deliveryLabel: { type: String, required: true },
    subtotal: { type: Number, required: true, min: 0 },
    deliveryCharge: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, enum: ["cod"], default: "cod" },
    status: { type: String, enum: ["pending"], default: "pending" },
  },
  { timestamps: true, versionKey: false },
);

export const Order = model<IOrder>("Order", orderSchema);
