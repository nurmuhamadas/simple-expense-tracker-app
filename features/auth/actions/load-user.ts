import { UserEntityType } from "@/features/profiles";
import { checkUserAuthService } from "@/services/auth-service";
import { getUserService } from "@/services/user-service";
import { Response } from "@/types/common";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";

export const loadUserAction = async (): Promise<Response<UserEntityType>> => {
  try {
    const auth = await checkUserAuthService();

    const userResult = await getUserService(auth.id);

    const user: UserEntityType = {
      id: userResult.id,
      name: userResult.name,
      email: userResult.email,
      image_url: userResult.image_url || undefined,
    };

    return getSuccessResponse(user, "User created successfully");
  } catch (error) {
    return getErrorResponse("Register Error", error as Error);
  }
};
