import { useAuth } from "@/features/auth";
import { useFetchData } from "@/hooks/use-fetch-data";
import { getAllUserWalletsService } from "@/services/wallet-service";

export const useGetWallets = () => {
  const { user } = useAuth();

  const query = useFetchData(
    async () => await getAllUserWalletsService({ userId: user?.id || "" })
  );

  return { ...query, data: query.data ?? [] };
};
