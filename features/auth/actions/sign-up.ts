import { UserEntityType } from "@/features/profiles/types";
import { signUpWithEmailService } from "@/services/auth-service";
import { createUserService } from "@/services/user-service";
import { Response } from "@/types/common";
import { ClientError } from "@/utils/error";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { RegisterEntityType } from "../types";

export const signUpAction = async (
  data: RegisterEntityType
): Promise<Response<UserEntityType>> => {
  try {
    validateSignUpData(data);

    const session = await signUpWithEmailService(data);

    const registeredUser = await createUserService({
      id: session.user.id,
      name: data.name,
      email: data.email,
    });

    const user: UserEntityType = {
      id: registeredUser.id,
      name: registeredUser.name,
      email: registeredUser.email,
      image_url: registeredUser.image_url || undefined,
    };

    return getSuccessResponse(user, "User created successfully");
  } catch (error) {
    return getErrorResponse("Register Error", error as Error);
  }
};

const validateSignUpData = (data: RegisterEntityType) => {
  if (!data.name) throw new ClientError("Name is required");
  if (!data.email) throw new ClientError("Email is required");
  if (!data.password) throw new ClientError("Password is required");

  if (!data.email.includes("@")) throw new ClientError("Invalid email");

  if (data.password.length < 6) {
    throw new ClientError("Password must be at least 6 characters");
  }

  return data;
};
