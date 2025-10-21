import { Icon } from "phosphor-react-native";
import { Database } from "./supabase";

export type UserDataType = Database["public"]["Tables"]["users"]["Row"];

export type CreateUserDataType =
  Database["public"]["Tables"]["users"]["Insert"];

export type UpdateUserDataType =
  Database["public"]["Tables"]["users"]["Update"];

export type WalletDataType = Database["public"]["Tables"]["wallets"]["Row"];
export type CreateWalletDataType =
  Database["public"]["Tables"]["wallets"]["Insert"];
export type UpdateWalletDataType =
  Database["public"]["Tables"]["wallets"]["Update"];

export type TransactionDataType =
  Database["public"]["Tables"]["transactions"]["Row"];
export type CreateTransactionDataType =
  Database["public"]["Tables"]["transactions"]["Insert"];
export type UpdateTransactionDataType =
  Database["public"]["Tables"]["transactions"]["Update"];

export type CategoryType = {
  label: string;
  value: string;
  icon: Icon;
  bgColor: string;
};
export type ExpenseCategoriesType = {
  [key: string]: CategoryType;
};
