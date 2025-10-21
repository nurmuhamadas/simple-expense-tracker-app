import { STORAGE_FOLDERS } from "@/constants/supabase";
import { checkUserAuthService } from "@/services/auth-service";
import { uploadImageService } from "@/services/image-service";
import { updateUserService } from "@/services/user-service";
import { Response } from "@/types/common";
import { getErrorResponse, getSuccessResponse } from "@/utils/services";
import { updateProfileSchema, UpdateUserEntityType } from "../schema";
import { UserEntityType } from "../types";

export const updateUserAction = async (
  data: Partial<UpdateUserEntityType>
): Promise<Response<UserEntityType>> => {
  try {
    let updatedData = updateProfileSchema.parse(data);

    const auth = await checkUserAuthService();

    if (data.imageUri) {
      updatedData["imageUri"] = await uploadImageService(
        data.imageUri,
        STORAGE_FOLDERS.profile
      );
    }

    const user = await updateUserService(auth.id, {
      name: updatedData.name,
      image_url: updatedData.imageUri,
    });

    const newUser: UserEntityType = {
      id: user.id,
      name: user.name,
      email: user.email,
      imageUrl: user.image_url || undefined,
    };

    return getSuccessResponse(newUser, "User updated successfully");
  } catch (error) {
    return getErrorResponse("Error updating user", error as Error);
  }
};
