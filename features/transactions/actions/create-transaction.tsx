import { STORAGE_FOLDERS } from "@/constants/supabase";
import { checkUserAuthService } from "@/services/auth-service";
import { uploadImageService } from "@/services/image-service";
import { createTransactionService } from "@/services/transaction-service";
import {
  getWalletByIdService,
  updateWalletByTransaction,
} from "@/services/wallet-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import {
  CreateTransactionEntityType,
  createTransactionSchema,
} from "../schema";
import { TransactionEntityType } from "../types";
import { mapTransactionData } from "../utils/mapper";

export const createTransactionAction = async (
  data: CreateTransactionEntityType
): Promise<Response<TransactionEntityType>> => {
  try {
    let createData = createTransactionSchema.parse(data);

    const user = await checkUserAuthService();

    const wallet = await getWalletByIdService(createData.walletId);

    if (wallet.user_id !== user.id) {
      throw new ClientError("You are not the owner of this wallet");
    }

    if (createData.receiptUri) {
      createData["receiptUri"] = await uploadImageService(
        createData.receiptUri,
        STORAGE_FOLDERS.transactions
      );
    }

    const transaction = await createTransactionService({
      amount: createData.amount,
      type: createData.type,
      category: createData.category,
      date: createData.date.toISOString(),
      description: createData.description,
      wallet_id: createData.walletId,
      user_id: user.id,
      image_url: createData.receiptUri,
    });

    const resultData = mapTransactionData(transaction);

    await updateWalletByTransaction(
      transaction.wallet_id,
      transaction.amount,
      resultData.type
    );

    return getSuccessResponse(resultData, "Transaction created successfully");
  } catch (error) {
    return getErrorResponse("Create Transaction Error", error as Error);
  }
};
