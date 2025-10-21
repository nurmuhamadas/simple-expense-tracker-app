import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(3, "Name must be at least 3 characters"),
  imageUri: z.string().optional(),
});

export type UpdateUserEntityType = z.infer<typeof updateProfileSchema>;
