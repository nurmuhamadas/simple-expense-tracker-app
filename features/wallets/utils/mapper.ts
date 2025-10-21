import { WalletDataType } from "@/types/data";
import { WalletEntityType } from "../types";

export const mapWalletData = (data: WalletDataType): WalletEntityType => ({
  id: data.id,
  name: data.name,
  amount: data.amount,
  totalExpense: data.total_expense,
  totalIncome: data.total_income,
  imageUrl: data.image_url,
  userId: data.user_id,
});
