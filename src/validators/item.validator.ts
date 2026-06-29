import z from "zod";

export const createItemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  cost: z.number().positive("Cost must be greater than 0"),
  price: z.number().positive("Price must be greater than 0"),
  stock: z.number().int().nonnegative("Stock must be 0 or postive number"),
  images: z.array(z.string().min(1)).min(1, "Add at least one image"),
  category: z.object({
    _id: z.string(),
    name: z.string().min(1, "Category is required"),
  }),
  brand: z.object({
    _id: z.string(),
    name: z.string().min(1, "Brand is required"),
  }),
});
