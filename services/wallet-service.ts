import { TransactionTypeType } from "@/features/transactions";
import { ServiceResponse } from "@/types/common";
import {
  CreateWalletDataType,
  UpdateWalletDataType,
  WalletDataType,
} from "@/types/data";
import { ClientError } from "@/utils/error";
import { supabase } from "@/utils/supabase";

export const createWalletService = async (
  data: CreateWalletDataType
): Promise<ServiceResponse<WalletDataType>> => {
  const { data: wallet, error } = await supabase
    .from("wallets")
    .insert({
      name: data.name,
      user_id: data.user_id,
      amount: data.amount,
      image_url: data.image_url,
      total_expense: data.total_expense,
      total_income: data.total_income,
    })
    .select()
    .single();

  if (error || !wallet) throw new ClientError(error.message);

  return wallet;
};

export const updateWalletService = async (
  id: number,
  data: UpdateWalletDataType
): Promise<ServiceResponse<WalletDataType>> => {
  const { data: wallet, error } = await supabase
    .from("wallets")
    .update({
      name: data.name,
      user_id: data.user_id,
      amount: data.amount,
      image_url: data.image_url,
      total_expense: data.total_expense,
      total_income: data.total_income,
    })
    .eq("id", id)
    .select()
    .single();

  if (error || !wallet) throw new ClientError(error.message);

  return wallet;
};

export const deleteWalletService = async (
  id: number
): Promise<ServiceResponse<number>> => {
  const { data: wallet, error } = await supabase
    .from("wallets")
    .delete()
    .eq("id", id)
    .select("id")
    .single();

  if (error || !wallet) throw new ClientError(error.message);

  return wallet.id;
};

export const updateWalletByTransaction = async (
  walletId: number,
  amount: number,
  type: TransactionTypeType
): Promise<ServiceResponse<WalletDataType>> => {
  const wallet = await getWalletByIdService(walletId);

  const expense = type === "expense" ? amount : 0;
  const income = type === "income" ? amount : 0;

  const { data: newWallet, error } = await supabase
    .from("wallets")
    .update({
      amount: wallet.amount - expense + income,
      total_expense: wallet.total_expense + expense,
      total_income: wallet.total_income + income,
    })
    .eq("id", walletId)
    .select("*")
    .single();

  if (error || !newWallet) throw new ClientError(error.message);

  return newWallet;
};

export const getWalletByIdService = async (
  id: number
): Promise<ServiceResponse<WalletDataType>> => {
  const currentWallet = await supabase
    .from("wallets")
    .select("*")
    .eq("id", id)
    .single();

  if (!currentWallet.data) throw new ClientError("Wallet not found");

  return currentWallet.data;
};

export const getAllUserWalletsService = async ({
  userId,
}: {
  userId: string;
}): Promise<ServiceResponse<WalletDataType[]>> => {
  const { data } = await supabase
    .from("wallets")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (!data) return [];

  return data;
};

export const getUserWalletsService = async ({
  userId,
  limit = 10,
  offset = 0,
}: {
  userId: string;
  limit?: number;
  offset?: number;
}): Promise<ServiceResponse<WalletDataType[]>> => {
  const { data } = await supabase
    .from("wallets")
    .select("*")
    .range(offset, offset + limit)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (!data) return [];

  return data;
};

// export const updateWalletForNewTransaction = async (
//   walletId: number,
//   amount: number,
//   type: string
// ): Promise<Response<WalletDataType>> => {
//   try {
//     const { data: user } = await checkUserAuthService();

//     const { data: currentWallet } = await checkWalletOwner(user.id, walletId);

//     let currentBalance = currentWallet.amount;
//     let currentIncome = currentWallet.total_income;
//     let currentExpense = currentWallet.total_expense;

//     if (type === "expense") {
//       if (currentBalance < amount) {
//         throw new ClientError("Insufficient balance");
//       }

//       currentBalance -= amount;
//       currentExpense += amount;
//     } else {
//       currentBalance += amount;
//       currentIncome += amount;
//     }

//     const { error } = await supabase
//       .from("wallets")
//       .update({
//         amount: currentBalance,
//         total_income: currentIncome,
//         total_expense: currentExpense,
//       })
//       .eq("id", walletId);

//     if (error) throw new ClientError(error.message);

//     return getSuccessResponse(
//       {
//         ...currentWallet,
//         amount: currentBalance,
//         total_income: currentIncome,
//         total_expense: currentExpense,
//       },
//       "Wallet updated successfully"
//     );
//   } catch (error) {
//     return getErrorResponse(
//       "Error updating wallet for transaction",
//       error as Error
//     );
//   }
// };
