import { STORAGE_NAME } from "@/constants/supabase";
import { ServiceResponse } from "@/types/common";
import { ClientError } from "@/utils/error";
import { supabase } from "@/utils/supabase";

export const getProfileImage = (file?: any) => {
  return file ?? require("../assets/images/defaultAvatar.png");
};

export const getFilePath = (file?: any) => {
  return file ?? null;
};

export const uploadImageService = async (
  imageUri: string,
  folderName: string
): ServiceResponse<string> => {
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
    .from(STORAGE_NAME)
    .upload(fileName, formData, {
      cacheControl: "3600",
      upsert: false,
      contentType: contentType,
    });

  if (error) throw new ClientError(error.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(STORAGE_NAME).getPublicUrl(data.path);

  return publicUrl;
};

export const deleteImageByPublicUrl = async (
  url: string
): ServiceResponse<void> => {
  const filePath = url.split(`/${STORAGE_NAME}/`)?.[1];
  await supabase.storage.from(STORAGE_NAME).remove([filePath]);
};
