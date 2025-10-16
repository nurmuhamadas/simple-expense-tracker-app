import { Database } from "./supabase";

export type UserDataType = Database["public"]["Tables"]["users"]["Row"];

export type UpdateUserDataType = Pick<UserDataType, "name" | "image_url">;
