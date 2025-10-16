import { Response } from "@/types/common";
import { CreateWalletDataType } from "@/types/data";
import { supabase } from "@/utils/supabase";

export const createWallet = async (
  wallet: CreateWalletDataType
): Promise<Response<null>> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        success: false,
        message: "You are not logged in",
      };
    }

    const { data, error } = await supabase.from("wallets").insert({
      user_id: user.id,
      name: wallet.name,
      image_url: wallet.image_url,
    });

    if (error) {
      console.log("Error creating wallet", error);
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: true,
      data,
      message: "Wallet created successfully",
    };
  } catch (error) {
    console.log("Error creating wallet", error);
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};
