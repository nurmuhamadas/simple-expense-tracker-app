import { useAuth } from "@/features/auth";
import { useFetchData } from "@/hooks/use-fetch-data";
import { getTransactionsService } from "@/services/transaction-service";

export const useRecentTransactions = () => {
  const { user } = useAuth();
  const query = useFetchData(
    async () => await getTransactionsService({ userId: user?.id || "" })
  );

  return { ...query, data: query.data ?? [] };
};
