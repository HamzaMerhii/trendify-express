import { Document, model, Schema, Types } from "mongoose";

interface customer {
  _id: Types.ObjectId;
  name: string;
  address: { city: string; instructions: string };
}
interface item {
  _id: Types.ObjectId;
  name: string;
  cost: number;
  price: number;
  qtys: number;
}
export interface Order extends Document {
  date: String;
  status: number;
  customer: customer;
  items: [item];
}

const orderSchema = new Schema<Order>(
  {
    date: { type: String, required: true },
    status: { type: Number, required: true },

    customer: {
      _id: { type: Types.ObjectId, required: true },
      name: { type: String, required: true, trim: true },
      address: {
        city: { type: String, required: true, trim: true },
        instructions: { type: String, required: true, trim: true },
      },
    },
    items: [
      {
        _id: { type: Types.ObjectId, required: true },
        name: { type: String, required: true, trim: true },
        cost: { type: Number, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true },
      },
    ],
  },
  { timestamps: true },
);
export default model<Order>("Order", orderSchema);
