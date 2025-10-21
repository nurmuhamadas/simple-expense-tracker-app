import { TransactionDataType } from "@/types/data";
import { CreateTransactionEntityType } from "../schema";
import { TransactionEntityType, TransactionModalParams } from "../types";

export const mapTransactionData = (
  data: TransactionDataType
): TransactionEntityType => ({
  id: data.id,
  amount: data.amount,
  type: data.type === "expense" ? "expense" : "income",
  category: data.category || undefined,
  date: new Date(data.date),
  description: data.description || undefined,
  walletId: data.wallet_id,
  userId: data.user_id,
  imageUrl: data.image_url || undefined,
});

export const mapTransactionParamsToTransactionEntity = (
  data: TransactionModalParams
): CreateTransactionEntityType => ({
  amount: Number(data.amount),
  type: data.type === "expense" ? "expense" : "income",
  category: data.category || undefined,
  date: new Date(data.date),
  description: data.description || undefined,
  walletId: Number(data.wallet_id),
  receiptUri: data.image_url || undefined,
});
