import { useFetchData } from "@/hooks/use-fetch-data";
import { getLastTransactionsQuery } from "@/services/transaction-service";

export const useRecentTransactions = () => {
  return useFetchData(getLastTransactionsQuery);
};
