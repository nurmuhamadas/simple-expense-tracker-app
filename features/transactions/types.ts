import { TransactionTypeType } from "./schema";

export type TransactionEntityType = {
  id: string;
  amount: number;
  type: TransactionTypeType;
  category?: string;
  date: Date;
  description?: string;
  walletId: number;
  userId: string;
  imageUrl?: string;
};

export type TransactionModalParams = {
  amount: string;
  category?: string;
  created_at: string;
  date: string;
  description?: string;
  id: string;
  image_url?: string;
  type: string;
  user_id: string;
  wallet_id: string;
};
