import { checkUserAuthService } from "@/services/auth-service";
import { deleteImageByPublicUrl } from "@/services/image-service";
import { deleteTransactionsByWalletIdService } from "@/services/transaction-service";
import {
  deleteWalletService,
  getWalletByIdService,
} from "@/services/wallet-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";

export const deleteWalletAction = async (
  id: number
): Promise<Response<number>> => {
  try {
    const user = await checkUserAuthService();

    const currentWallet = await getWalletByIdService(id);

    if (currentWallet.user_id !== user.id) {
      throw new ClientError("You are not the owner of this wallet");
    }

    const imageUrls = await deleteTransactionsByWalletIdService(id);

    for (const imageUrl of imageUrls) {
      await deleteImageByPublicUrl(imageUrl);
    }

    await deleteWalletService(id);

    await deleteImageByPublicUrl(currentWallet.image_url);

    return getSuccessResponse(id, "Wallet deleted successfully");
  } catch (error) {
    return getErrorResponse("Error deleting wallet", error as Error);
  }
};
