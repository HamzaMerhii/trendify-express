import z from "zod";

export const createCustomerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email(),
  phoneNumber: z
    .number()
    .int("Phone number invalid")
    .min(10000000, "Phone number invalid")
    .max(99999999, "Phone number invalid")
    .positive("Phone Number must be Postive"),
  password: z.string().min(8, "Password at least 8 char"),
  profileImage: z.string(),
  customerAddresses: z.array(
    z.object({
      city: z.string().min(1, "City is required"),
      instructions: z.string().min(1, "Instrution is required"),
    }),
  ),
  wishlist: z
    .array(
      z.object({
        itemId: z.string(),
      }),
    )
    .default([]),
});
