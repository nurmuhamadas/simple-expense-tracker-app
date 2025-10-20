import { Response } from "@/types/common";
import {
  CreateWalletDataType,
  UpdateWalletDataType,
  WalletDataType,
} from "@/types/data";
import {
  getErrorResponse,
  getSuccessResponse,
  SERVER_ERROR_RESPONSE,
} from "@/utils/services";
import { supabase } from "@/utils/supabase";
import { deleteImageByPublicUrl } from "./image-service";

export const createWallet = async (
  wallet: CreateWalletDataType
): Promise<Response<null>> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return getErrorResponse("You are not logged in");
    }

    const { data, error } = await supabase.from("wallets").insert({
      user_id: user.id,
      name: wallet.name,
      image_url: wallet.image_url,
    });

    if (error) {
      console.log("Error creating wallet", error);
      return getErrorResponse(error.message);
    }

    return getSuccessResponse(data, "Wallet created successfully");
  } catch (error) {
    console.log("Error creating wallet", error);
    return SERVER_ERROR_RESPONSE;
  }
};

export const updateWallet = async (
  wallet: UpdateWalletDataType
): Promise<Response<null>> => {
  try {
    const currentWallet = await checkWalletOwnerAndReturn(wallet.id);

    if (!currentWallet.success) {
      return currentWallet;
    }

    const { data, error } = await supabase
      .from("wallets")
      .update({
        name: wallet.name,
        image_url: wallet.image_url,
      })
      .eq("id", wallet.id);

    if (error) {
      console.log("Error updating wallet", error);
      return getErrorResponse(error.message);
    }

    if (
      currentWallet.data.image_url &&
      wallet.image_url !== currentWallet.data.image_url
    ) {
      await deleteImageByPublicUrl(currentWallet.data.image_url);
    }

    return getSuccessResponse(data, "Wallet updated successfully");
  } catch (error) {
    console.log("Error updating wallet", error);
    return SERVER_ERROR_RESPONSE;
  }
};

export const deleteWallet = async (id: number): Promise<Response<null>> => {
  try {
    const currentWallet = await checkWalletOwnerAndReturn(id);

    if (!currentWallet.success) {
      return currentWallet;
    }

    // TODO: Delete all related transactions

    const { data, error } = await supabase
      .from("wallets")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("Error deleting wallet", error);
      return getErrorResponse(error.message);
    }

    if (currentWallet.data.image_url) {
      await deleteImageByPublicUrl(currentWallet.data.image_url);
    }

    return getSuccessResponse(data, "Wallet deleted successfully");
  } catch (error) {
    console.log("Error deleting wallet", error);
    return SERVER_ERROR_RESPONSE;
  }
};

const checkWalletOwnerAndReturn = async (
  walletId: number
): Promise<Response<WalletDataType>> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return getErrorResponse("You are not logged in");
    }

    const currentWallet = await supabase
      .from("wallets")
      .select("*")
      .eq("id", walletId)
      .single();

    if (!currentWallet.data) {
      return getErrorResponse("Wallet not found");
    }

    if (currentWallet.data.user_id !== user.id) {
      return getErrorResponse("You are not authorized to perform this action!");
    }

    return getSuccessResponse(currentWallet.data, "Wallet found");
  } catch (error) {
    console.log("Error getting wallet", error);
    return SERVER_ERROR_RESPONSE;
  }
};

export const updateWalletForNewTransaction = async (
  walletId: number,
  amount: number,
  type: string
): Promise<Response<WalletDataType>> => {
  try {
    const currentWallet = await checkWalletOwnerAndReturn(walletId);

    if (!currentWallet.success) {
      return currentWallet;
    }

    let currentBalance = currentWallet.data.amount;
    let currentIncome = currentWallet.data.total_income;
    let currentExpense = currentWallet.data.total_expense;

    if (type === "expense") {
      if (currentBalance < amount) {
        return getErrorResponse("Insufficient balance");
      }

      currentBalance -= amount;
      currentExpense += amount;
    } else {
      currentBalance += amount;
      currentIncome += amount;
    }

    const { error } = await supabase
      .from("wallets")
      .update({
        amount: currentBalance,
        total_income: currentIncome,
        total_expense: currentExpense,
      })
      .eq("id", walletId);

    if (error) {
      console.log("Error updating wallet for transaction", error);
      return getErrorResponse(error.message);
    }

    return getSuccessResponse(
      {
        ...currentWallet.data,
        amount: currentBalance,
        total_income: currentIncome,
        total_expense: currentExpense,
      },
      "Wallet updated successfully"
    );
  } catch (error) {
    console.log("Error updating wallet for transaction", error);
    return SERVER_ERROR_RESPONSE;
  }
};

export const getAllWalletQuery = async () =>
  await supabase
    .from("wallets")
    .select("*")
    .order("created_at", { ascending: false });

export const getWalletOptionsQuery = async () =>
  await supabase
    .from("wallets")
    .select("id, name, amount")
    .order("created_at", { ascending: false });
