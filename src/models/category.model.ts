import { Document, model, Schema } from "mongoose";

export interface Category extends Document {
  name: string;
  image: string;
}

const categorySchema = new Schema<Category>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    image: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);
export default model<Category>("Category", categorySchema);
