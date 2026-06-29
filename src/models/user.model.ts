import { Document, model, Schema, Types } from "mongoose";

interface permission {
  _id: Types.ObjectId;
  permission: string;
}

export interface User extends Document {
  name: string;
  email: string;
  phoneNumber: number;
  password: string;
  userAddress: string;
  permissions: [permission];
}

const userSchema = new Schema<User>(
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
    userAddress: { type: String, required: true },
    permissions: [
      {
        _id: { type: String, required: true, unique: true, trim: true },
        permission: { type: String, required: true, unique: true },
      },
    ],
  },
  { timestamps: true },
);
export default model<User>("User", userSchema);
