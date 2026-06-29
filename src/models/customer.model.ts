import { Document, model, Schema, Types } from "mongoose";

interface wishlist {
  _id: Types.ObjectId;
  name: string;
}
interface address {
  city: string;
  instructions: string;
}
export interface Customer extends Document {
  name: string;
  email: string;
  phoneNumber: number;
  password: string;
  profileImage: string;
  customerAddresses: [address];
  wishList: Types.ObjectId;
}

const customerSchema = new Schema<Customer>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phoneNumber: { type: Number, required: true, min: 10000000, max: 99999999 },
    password: { type: String, required: true },
    profileImage: { type: String, required: true },
    customerAddresses: [
      {
        city: { type: String, required: true, trim: true },
        instructions: { type: String, required: true, trim: true },
      },
    ],
    wishList: [
      {
        itemId: { type: String, required: true, unique: true, trim: true },
      },
    ],
  },
  { timestamps: true },
);
export default model<Customer>("Customer", customerSchema);
