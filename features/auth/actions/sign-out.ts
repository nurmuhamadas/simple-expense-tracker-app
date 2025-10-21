import { signOutService } from "@/services/auth-service";
import { Response } from "@/types/common";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";

export const signOutAction = async (): Promise<Response<boolean>> => {
  try {
    await signOutService();
    return getSuccessResponse(true, "Sign out successfully");
  } catch (error) {
    return getErrorResponse("Sign Out Error", error as Error);
  }
};
