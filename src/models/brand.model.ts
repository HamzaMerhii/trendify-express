import { Document, model, Schema } from "mongoose";

export interface Brand extends Document {
  name: string;
  image: string;
}

const brandSchema = new Schema<Brand>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    image: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);
export default model<Brand>("Brand", brandSchema);
