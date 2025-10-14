import { Database } from "./supabase";

export type UserDataType = Database["public"]["Tables"]["users"]["Row"];
