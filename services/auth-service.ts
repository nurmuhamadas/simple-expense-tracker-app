import { ServiceResponse } from "@/types/common";
import { ClientError } from "@/utils/error";
import { supabase } from "@/utils/supabase";
import {
  Session,
  SignInWithPasswordCredentials,
  SignUpWithPasswordCredentials,
  User,
} from "@supabase/supabase-js";

export const signInWithEmailService = async (
  signInData: SignInWithPasswordCredentials
): ServiceResponse<Session> => {
  const { data, error } = await supabase.auth.signInWithPassword(signInData);

  if (error) throw new ClientError(error.message);

  return data.session;
};

export const signUpWithEmailService = async (
  signUpData: SignUpWithPasswordCredentials
): ServiceResponse<Session> => {
  const { data, error } = await supabase.auth.signInWithPassword(signUpData);

  if (error) throw new ClientError(error.message);

  return data.session;
};

export const signOutService = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut();

  if (error) throw new ClientError(error.message);
};

export const checkUserAuthService = async (): Promise<
  ServiceResponse<User>
> => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new ClientError("You are not logged in");

  return user;
};
