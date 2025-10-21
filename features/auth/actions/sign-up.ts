import { UserEntityType } from "@/features/profiles/types";
import { signUpWithEmailService } from "@/services/auth-service";
import { createUserService } from "@/services/user-service";
import { Response } from "@/types/common";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { RegisterEntityType, registerSchema } from "../schema";

export const signUpAction = async (
  data: RegisterEntityType
): Promise<Response<UserEntityType>> => {
  try {
    const values = registerSchema.parse(data);

    const session = await signUpWithEmailService(values);

    const registeredUser = await createUserService({
      id: session.user.id,
      name: data.name,
      email: data.email,
    });

    const user: UserEntityType = {
      id: registeredUser.id,
      name: registeredUser.name,
      email: registeredUser.email,
      imageUrl: registeredUser.image_url || undefined,
    };

    return getSuccessResponse(user, "User created successfully");
  } catch (error) {
    return getErrorResponse("Register Error", error as Error);
  }
};
