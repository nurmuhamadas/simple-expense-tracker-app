import { useFetchData } from "@/hooks/use-fetch-data";
import { getTransactionsService } from "@/services/transaction-service";

export const useRecentTransactions = ({ userId }: { userId: string }) => {
  const query = useFetchData(
    async () => await getTransactionsService({ userId })
  );

  return { ...query, data: query.data ?? [] };
};
