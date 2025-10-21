import { checkUserAuthService } from "@/services/auth-service";
import { deleteImageByPublicUrl } from "@/services/image-service";
import {
  deleteTransactionService,
  getTransactionByIdService,
} from "@/services/transaction-service";
import { updateWalletByTransaction } from "@/services/wallet-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { TransactionTypeType } from "../schema";

export const deleteTransactionAction = async (
  id: string
): Promise<Response<string>> => {
  try {
    const user = await checkUserAuthService();

    const currentTransaction = await getTransactionByIdService(id);

    if (currentTransaction.user_id !== user.id) {
      throw new ClientError("You are not the owner of this transaction");
    }

    await deleteTransactionService(id);

    if (currentTransaction.image_url) {
      await deleteImageByPublicUrl(currentTransaction.image_url);
    }

    await updateWalletByTransaction(
      currentTransaction.wallet_id,
      -currentTransaction.amount,
      currentTransaction.type as TransactionTypeType
    );

    return getSuccessResponse(id, "Transaction deleted successfully");
  } catch (error) {
    return getErrorResponse("Delete Error", error as Error);
  }
};
