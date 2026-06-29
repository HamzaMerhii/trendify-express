import { Document, model, Schema } from "mongoose";

export interface Permission extends Document {
  title: string;
  name: string;
  url: string;
}

const permissionSchema = new Schema<Permission>(
  {
    title: { type: String, required: true, trim: true },
    name: { type: String, required: true, unique: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);
export default model<Permission>("Permission", permissionSchema);
