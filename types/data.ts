import { Database } from "./supabase";

export type UserDataType = Database["public"]["Tables"]["users"]["Row"];

export type UpdateUserDataType = Pick<UserDataType, "name" | "image_url">;

export type WalletDataType = Database["public"]["Tables"]["wallets"]["Row"];

export type CreateWalletDataType = Pick<WalletDataType, "name" | "image_url">;
export type UpdateWalletDataType = Pick<
  WalletDataType,
  "id" | "name" | "image_url"
>;
