import z from "zod";

export const createUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email(),
  phoneNumber: z
    .number()
    .int("Phone number invalid")
    .min(10000000, "Phone number invalid")
    .max(99999999, "Phone number invalid")
    .positive("Phone Number must be Postive"),
  password: z.string().min(8, "Password at least 8 char"),
  userAddress: z.string().min(1, "Address is required"),
  permissions: z
    .array(
      z.object({
        _id: z.string(),
        permission: z.string(),
      }),
    )
    .default([]),
});