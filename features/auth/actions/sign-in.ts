import { UserEntityType } from "@/features/profiles/types";
import { signInWithEmailService } from "@/services/auth-service";
import { getUserService } from "@/services/user-service";
import { Response } from "@/types/common";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { LoginEntityType, loginSchema } from "../schema";

export const signInAction = async (
  data: LoginEntityType
): Promise<Response<UserEntityType>> => {
  try {
    const values = loginSchema.parse(data);

    const session = await signInWithEmailService(values);

    const userResult = await getUserService(session.user.id);

    const user: UserEntityType = {
      id: userResult.id,
      name: userResult.name,
      email: userResult.email,
      imageUrl: userResult.image_url || undefined,
    };

    return getSuccessResponse(user, "User created successfully");
  } catch (error) {
    return getErrorResponse("Register Error", error as Error);
  }
};
