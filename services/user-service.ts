import { ServiceResponse } from "@/types/common";
import {
  CreateUserDataType,
  UpdateUserDataType,
  UserDataType,
} from "@/types/data";
import { ClientError, ServerError } from "@/utils/error";
import { supabase } from "@/utils/supabase";

export const createUserService = async (
  data: CreateUserDataType
): ServiceResponse<UserDataType> => {
  const { data: user, error } = await supabase
    .from("users")
    .insert(data)
    .select()
    .single();

  if (error || !user) throw new ClientError(error.message);

  return user;
};

export const getUserService = async (
  userId: string
): ServiceResponse<UserDataType> => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw new ServerError(error.message);

  if (!data) throw new ClientError("User not found");

  return data;
};

export const updateUserService = async (
  userId: string,
  updatedData: Partial<UpdateUserDataType>
): ServiceResponse<UserDataType> => {
  const { data, error } = await supabase
    .from("users")
    .update(updatedData)
    .eq("id", userId)
    .select()
    .single();

  if (error) throw new ClientError(error.message);

  return data;
};
