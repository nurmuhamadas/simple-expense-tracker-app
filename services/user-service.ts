import { Response } from "@/types/common";
import { UpdateUserDataType } from "@/types/data";
import {
  getErrorResponse,
  getSuccessResponse,
  SERVER_ERROR_RESPONSE,
} from "@/utils/services";
import { supabase } from "@/utils/supabase";

export const updateUser = async (
  updatedData: Partial<UpdateUserDataType>
): Promise<Response<null>> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return getErrorResponse("You are not logged in");
    }

    const { data } = await supabase
      .from("users")
      .update(updatedData)
      .eq("id", user.id);

    return getSuccessResponse(data, "User updated successfully");
  } catch (error) {
    console.log("Error updating user: ", error);
    return SERVER_ERROR_RESPONSE;
  }
};
