import { ServiceResponse } from "@/types/common";
import {
  CreateTransactionDataType,
  TransactionDataType,
  UpdateTransactionDataType,
} from "@/types/data";
import { ClientError } from "@/utils/error";
import { supabase } from "@/utils/supabase";

export const createTransactionService = async (
  data: CreateTransactionDataType
): ServiceResponse<TransactionDataType> => {
  const { data: transaction, error } = await supabase
    .from("transactions")
    .insert({
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: data.date,
      description: data.description,
      wallet_id: data.wallet_id,
      user_id: data.user_id,
      image_url: data.image_url,
    })
    .select()
    .single();

  if (error || !transaction) throw new ClientError(error.message);

  return transaction;
};

export const updateTransactionService = async (
  id: string,
  data: UpdateTransactionDataType
): ServiceResponse<TransactionDataType> => {
  const { data: transaction, error } = await supabase
    .from("transactions")
    .update({
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: data.date,
      description: data.description,
      wallet_id: data.wallet_id,
      image_url: data.image_url,
    })
    .eq("id", id)
    .select()
    .single();

  if (error || !transaction) throw new ClientError(error.message);

  return transaction;
};

export const deleteTransactionService = async (
  id: string
): ServiceResponse<string> => {
  const { data: transaction, error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .select("id")
    .single();

  if (error || !transaction) throw new ClientError(error.message);

  return transaction.id;
};

export const deleteTransactionsByWalletIdService = async (
  walletId: number
): ServiceResponse<string[]> => {
  const { data, error } = await supabase
    .from("transactions")
    .delete()
    .eq("wallet_id", walletId)
    .select("image_url");

  if (error || !data) throw new ClientError(error.message);

  return data
    .map((transaction) => transaction.image_url)
    .filter((url) => !!url) as string[];
};

export const getTransactionByIdService = async (
  id: string
): ServiceResponse<TransactionDataType> => {
  const { data: transaction, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !transaction) throw new ClientError(error.message);

  return transaction;
};

export const getTransactionsByTimeRangeService = async ({
  userId,
  startTime,
  endTime,
}: {
  userId: string;
  startTime: Date;
  endTime: Date;
}) => {
  console.log(startTime, endTime);
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .gte("date", startTime.toISOString())
    .lte("date", endTime.toISOString())
    .order("created_at", { ascending: false });

  if (error || !data) throw new ClientError(error.message);

  return data;
};

export const getTransactionsService = async ({
  userId,
  limit = 10,
  offset = 0,
}: {
  userId: string;
  limit?: number;
  offset?: number;
}) => {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .order("created_at", { ascending: false })
    .range(offset, offset + limit)
    .eq("user_id", userId);

  if (error || !data) throw new ClientError(error.message);

  return data;
};
