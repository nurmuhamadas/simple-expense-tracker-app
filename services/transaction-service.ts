import { Response } from "@/types/common";
import {
  CreateTransactionDataType,
  TransactionDataType,
  UpdateTransactionDataType,
} from "@/types/data";
import {
  getErrorResponse,
  getSuccessResponse,
  SERVER_ERROR_RESPONSE,
} from "@/utils/services";
import { supabase } from "@/utils/supabase";
import { deleteImageByPublicUrl } from "./image-service";
import { updateWalletForNewTransaction } from "./wallet-service";

export const createTransaction = async (
  data: CreateTransactionDataType
): Promise<Response<null>> => {
  try {
    const currentWallet = await updateWalletForNewTransaction(
      data.wallet_id,
      data.amount,
      data.type
    );

    if (!currentWallet.success) {
      if (data.image_url) {
        deleteImageByPublicUrl(data.image_url);
      }

      return currentWallet;
    }

    const { error } = await supabase.from("transactions").insert({
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: data.date.toISOString(),
      description: data.description,
      wallet_id: data.wallet_id,
      user_id: currentWallet.data.user_id,
      image_url: data.image_url,
    });

    if (error) {
      if (data.image_url) {
        deleteImageByPublicUrl(data.image_url);
      }

      console.log("Error creating transaction", error);
      return getErrorResponse(error.message);
    }

    return getSuccessResponse(null, "Transaction created successfully");
  } catch (error) {
    if (data.image_url) {
      deleteImageByPublicUrl(data.image_url);
    }

    console.log("Error creating transaction", error);
    return SERVER_ERROR_RESPONSE;
  }
};

export const updateTransaction = async (
  data: UpdateTransactionDataType
): Promise<Response<null>> => {
  try {
    const currentTransaction = await checkTransactionOwnerAndReturn(data.id);

    if (!currentTransaction.success) {
      if (data.image_url) {
        deleteImageByPublicUrl(data.image_url);
      }

      return currentTransaction;
    }

    const shouldRevertOriginalWallet =
      currentTransaction.data.amount !== data.amount ||
      currentTransaction.data.type !== data.type ||
      currentTransaction.data.wallet_id !== data.wallet_id;

    if (shouldRevertOriginalWallet) {
      await updateWalletForNewTransaction(
        currentTransaction.data.wallet_id,
        -currentTransaction.data.amount,
        currentTransaction.data.type
      );
      await updateWalletForNewTransaction(
        data.wallet_id,
        data.amount,
        data.type
      );
    }

    const { error } = await supabase
      .from("transactions")
      .update({
        amount: data.amount,
        type: data.type,
        category: data.category,
        date: data.date.toISOString(),
        description: data.description,
        wallet_id: data.wallet_id,
        image_url: data.image_url,
      })
      .eq("id", data.id);

    if (
      currentTransaction.data.image_url &&
      data.image_url !== currentTransaction.data.image_url
    ) {
      await deleteImageByPublicUrl(currentTransaction.data.image_url);
    }

    if (error) {
      if (data.image_url) {
        deleteImageByPublicUrl(data.image_url);
      }

      console.log("Error updating transaction", error);
      return getErrorResponse(error.message);
    }

    return getSuccessResponse(null, "Transaction updated successfully");
  } catch (error) {
    if (data.image_url) {
      deleteImageByPublicUrl(data.image_url);
    }

    console.log("Error updating transaction", error);
    return SERVER_ERROR_RESPONSE;
  }
};

const checkTransactionOwnerAndReturn = async (
  transactionId: string
): Promise<Response<TransactionDataType>> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return getErrorResponse("You are not logged in");
    }

    const currentTransaction = await supabase
      .from("transactions")
      .select("*")
      .eq("id", transactionId)
      .single();

    if (!currentTransaction.data) {
      return getErrorResponse("Transaction not found");
    }

    if (currentTransaction.data.user_id !== user.id) {
      return getErrorResponse("You are not authorized to perform this action!");
    }

    return getSuccessResponse(currentTransaction.data, "Transaction found");
  } catch (error) {
    console.log("Error getting transaction", error);
    return SERVER_ERROR_RESPONSE;
  }
};

export const fetchWeeklyTransactions = async () => {
  try {
    const today = new Date();
    await supabase
      .from("transactions")
      .select("*")
      .gte("created_at", today.toISOString())
      .lte("created_at", new Date(today.getDate() - 7))
      .order("created_at", { ascending: false });
  } catch (error) {
    console.log("Error getting transactions", error);
  }
};

export const getLastTransactionsQuery = async () =>
  await supabase
    .from("transactions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);
