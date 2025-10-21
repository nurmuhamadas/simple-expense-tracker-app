import { z } from "zod";

export const createWalletSchema = z.object({
  name: z.string().min(1, "Name is required"),
  walletIconUri: z.string().min(1, "Wallet icon is required"),
});

export type CreateWalletEntityType = z.infer<typeof createWalletSchema>;

export const updateWalletSchema = createWalletSchema.partial();

export type UpdateWalletEntityType = z.infer<typeof updateWalletSchema>;
