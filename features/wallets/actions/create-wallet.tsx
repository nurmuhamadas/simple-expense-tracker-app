import { STORAGE_FOLDERS } from "@/constants/supabase";
import { checkUserAuthService } from "@/services/auth-service";
import { uploadImageService } from "@/services/image-service";
import { createWalletService } from "@/services/wallet-service";
import { Response } from "@/types/common";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { CreateWalletEntityType, createWalletSchema } from "../schema";
import { WalletEntityType } from "../types";
import { mapWalletData } from "../utils/mapper";

export const createWalletAction = async (
  data: CreateWalletEntityType
): Promise<Response<WalletEntityType>> => {
  try {
    let createData = createWalletSchema.parse(data);

    const user = await checkUserAuthService();

    createData["walletIconUri"] = await uploadImageService(
      data.walletIconUri,
      STORAGE_FOLDERS.wallets
    );

    const wallet = await createWalletService({
      name: createData.name,
      image_url: createData.walletIconUri,
      amount: 0,
      total_expense: 0,
      total_income: 0,
      user_id: user.id,
    });

    return getSuccessResponse(
      mapWalletData(wallet),
      "Wallet created successfully"
    );
  } catch (error) {
    return getErrorResponse("Error creating wallet", error as Error);
  }
};
