import { UserEntityType } from "@/features/profiles/types";
import { signInWithEmailService } from "@/services/auth-service";
import { getUserService } from "@/services/user-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { LoginEntityType } from "../types";

export const signInAction = async (
  data: LoginEntityType
): Promise<Response<UserEntityType>> => {
  try {
    validateLoginData(data);

    const session = await signInWithEmailService(data);

    const userResult = await getUserService(session.user.id);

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

const validateLoginData = (data: LoginEntityType) => {
  if (!data.email) throw new ClientError("Email is required");
  if (!data.password) throw new ClientError("Password is required");

  return data;
};
