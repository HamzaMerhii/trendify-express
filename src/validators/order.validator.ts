import z from "zod";

export const createOrderSchema = z.object({
  date: z.string(),
  status: z.number().int().min(1).max(5),
  customer: z.object({
    _id: z.string(),
    name: z.string().min(1, "Customer name is required"),
    address: z.object({
      city: z.string().min(1, "City is required"),
      instructions: z.string().min(1, "Instrution is required"),
    }),
  }),
  items: z.array(
    z.object({
      _id: z.string(),
      name: z.string().min(1, "Brand is required"),
      cost: z.number().positive("Cost must be greater than 0"),
      price: z.number().positive("Price must be greater than 0"),
      qty: z.number().int().positive("qty must be greater than 0"),
    }),
  ),
});
