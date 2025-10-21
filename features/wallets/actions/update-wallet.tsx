import { STORAGE_FOLDERS } from "@/constants/supabase";
import { checkUserAuthService } from "@/services/auth-service";
import {
  deleteImageByPublicUrl,
  uploadImageService,
} from "@/services/image-service";
import {
  getWalletByIdService,
  updateWalletService,
} from "@/services/wallet-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { UpdateWalletEntityType, updateWalletSchema } from "../schema";
import { WalletEntityType } from "../types";
import { mapWalletData } from "../utils/mapper";

export const updateWalletAction = async (
  id: number,
  data: UpdateWalletEntityType
): Promise<Response<WalletEntityType>> => {
  try {
    let updatedData = updateWalletSchema.parse(data);

    const user = await checkUserAuthService();

    const currentWallet = await getWalletByIdService(id);

    if (currentWallet.user_id !== user.id) {
      throw new ClientError("You are not the owner of this wallet");
    }

    if (data.walletIconUri) {
      updatedData["walletIconUri"] = await uploadImageService(
        data.walletIconUri,
        STORAGE_FOLDERS.wallets
      );
      deleteImageByPublicUrl(currentWallet.image_url);
    }

    const wallet = await updateWalletService(id, {
      name: updatedData.name,
      image_url: updatedData.walletIconUri,
    });

    return getSuccessResponse(
      mapWalletData(wallet),
      "Wallet updated successfully"
    );
  } catch (error) {
    return getErrorResponse("Error updating wallet", error as Error);
  }
};
