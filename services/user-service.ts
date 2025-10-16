import { Response } from "@/types/common";
import { UpdateUserDataType } from "@/types/data";
import { supabase } from "@/utils/supabase";

export const updateUser = async (
  updatedData: Partial<UpdateUserDataType>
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

    const { data } = await supabase
      .from("users")
      .update(updatedData)
      .eq("id", user.id);

    return {
      success: true,
      data,
      message: "User updated successfully",
    };
  } catch (error) {
    console.log("Error updating user: ", error);

    return {
      success: false,
      message: "Error updating user",
    };
  }
};
