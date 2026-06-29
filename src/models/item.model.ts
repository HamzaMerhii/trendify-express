import { Document, model, Schema, Types } from "mongoose";

interface NestedDocument {
  _id: Types.ObjectId;
  name: string;
}
export interface Item extends Document {
  name: string;
  description: string;
  cost: number;
  price: number;
  stock: number;
  images: [];
  category: NestedDocument;
  brand: NestedDocument;
}

const itemSchema = new Schema<Item>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    cost: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    images: { type: [String], required: true, trim: true },
    category: {
      _id: { type: Schema.Types.ObjectId, required: true, ref: "Category" },
      name: { type: String, required: true, trim: true },
    },
    brand: {
      _id: { type: Schema.Types.ObjectId, required: true, ref: "Brand" },
      name: { type: String, required: true, trim: true },
    },
  },
  { timestamps: true },
);
export default model<Item>("Item", itemSchema);
