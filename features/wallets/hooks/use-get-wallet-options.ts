import { useAuth } from "@/features/auth";
import { useFetchData } from "@/hooks/use-fetch-data";
import { getAllUserWalletsService } from "@/services/wallet-service";
import { formatMoney } from "@/utils/formatter";

export const useGetWalletOptions = () => {
  const { user } = useAuth();

  const query = useFetchData(
    async () => await getAllUserWalletsService({ userId: user?.id || "" })
  );

  const walletOptions =
    query?.data?.map((wallet) => ({
      label: `${wallet.name} (${formatMoney(wallet.amount, "en")})`,
      value: wallet.id,
    })) ?? [];

  return { ...query, data: walletOptions };
};
