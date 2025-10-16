import { Response } from "@/types/common";
import { supabase } from "@/utils/supabase";

export const getProfileImage = (file?: any) => {
  if (file && typeof file === "string") {
    return file;
  }

  if (file && typeof file === "object") {
    return file.uri;
  }

  return require("../assets/images/defaultAvatar.png");
};

export const getFilePath = (file?: any) => {
  if (file && typeof file === "string") {
    return file;
  }

  if (file && typeof file === "object") {
    return file.uri;
  }

  return null;
};

export const uploadImage = async (
  imageUri: string,
  folderName: string
): Promise<Response<string>> => {
  try {
    const fileExtension = imageUri.split(".").pop();
    const contentType = `image/${fileExtension}`;
    const fileName = `${folderName}/${Date.now()}.${fileExtension}`;

    const formData = new FormData();
    formData.append("files", {
      uri: imageUri,
      name: fileName,
      type: contentType,
    } as any);

    const { data, error } = await supabase.storage
      .from("expense-tracker")
      .upload(fileName, formData, {
        cacheControl: "3600",
        upsert: false,
        contentType: contentType,
      });

    if (error) {
      console.log("Error uploading image", error);
      return {
        success: false,
        message: error.message,
      };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("expense-tracker").getPublicUrl(data.path);

    return {
      success: true,
      data: publicUrl,
      message: "Image uploaded successfully",
    };
  } catch (error) {
    console.log("Error uploading image", error);
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};
