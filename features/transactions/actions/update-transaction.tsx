import { STORAGE_FOLDERS } from "@/constants/supabase";
import { checkUserAuthService } from "@/services/auth-service";
import {
  deleteImageByPublicUrl,
  uploadImageService,
} from "@/services/image-service";
import {
  getTransactionByIdService,
  updateTransactionService,
} from "@/services/transaction-service";
import { updateWalletByTransaction } from "@/services/wallet-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import {
  TransactionTypeType,
  UpdateTransactionEntityType,
  updateTransactionSchema,
} from "../schema";
import { TransactionEntityType } from "../types";
import { mapTransactionData } from "../utils/mapper";

export const updateTransactionAction = async (
  id: string,
  data: UpdateTransactionEntityType
): Promise<Response<TransactionEntityType>> => {
  try {
    let updatedData = updateTransactionSchema.parse(data);

    const user = await checkUserAuthService();

    const currentTransaction = await getTransactionByIdService(id);

    if (currentTransaction.user_id !== user.id) {
      throw new ClientError("You are not the owner of this transaction");
    }

    if (updatedData.receiptUri) {
      updatedData["receiptUri"] = await uploadImageService(
        updatedData.receiptUri,
        STORAGE_FOLDERS.transactions
      );

      if (currentTransaction.image_url) {
        await deleteImageByPublicUrl(currentTransaction.image_url);
      }
    }

    const transaction = await updateTransactionService(id, {
      amount: updatedData.amount,
      type: updatedData.type,
      category: updatedData.category,
      date: updatedData.date?.toISOString(),
      description: updatedData.description,
      wallet_id: updatedData.walletId,
      user_id: user.id,
      image_url: updatedData.receiptUri,
    });

    const resultData = mapTransactionData(transaction);

    const shouldUpdateWalletAmount =
      currentTransaction.wallet_id !== transaction.wallet_id ||
      currentTransaction.amount !== transaction.amount ||
      currentTransaction.type !== transaction.type;

    if (shouldUpdateWalletAmount) {
      await updateWalletByTransaction(
        currentTransaction.wallet_id,
        -currentTransaction.amount,
        currentTransaction.type as TransactionTypeType
      );
      await updateWalletByTransaction(
        resultData.walletId,
        resultData.amount,
        resultData.type
      );
    }

    return getSuccessResponse(resultData, "Transaction created successfully");
  } catch (error) {
    return getErrorResponse("Create Transaction Error", error as Error);
  }
};
