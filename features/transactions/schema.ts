import { z } from "zod";

export const createTransactionSchema = z
  .object({
    type: z.enum(["expense", "income"], "Type is required"),
    walletId: z.number().min(1, "Wallet is required"),
    category: z.string().optional(),
    date: z.date().default(() => new Date()),
    amount: z.number().min(1, "Amount is required"),
    description: z.string().optional(),
    receiptUri: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.type === "expense") {
        return !!data.category && data.category.length > 0;
      }
      return true;
    },
    {
      message: "Category is required for expenses",
      path: ["category"],
    }
  );

export type CreateTransactionEntityType = z.infer<
  typeof createTransactionSchema
>;

export type TransactionTypeType = CreateTransactionEntityType["type"];

export const updateTransactionSchema = createTransactionSchema.partial();

export type UpdateTransactionEntityType = z.infer<
  typeof updateTransactionSchema
>;
