import z from "zod";

export const createPermissionSchema = z.object({
  name: z.string().min(1, "Permission name is required"),
  title: z.string().min(1, "Permission title is required"),
  url: z.string().min(1, "Permission url is required"),
});
