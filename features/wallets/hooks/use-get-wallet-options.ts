import { useFetchData } from "@/hooks/use-fetch-data";
import { getWalletOptionsQuery } from "@/services/wallet-service";

export const useGetWalletOptions = () => {
  const query = useFetchData(getWalletOptionsQuery);

  const walletOptions = query?.data?.map((wallet) => ({
    label: `${wallet.name} ($${wallet.amount})`,
    value: wallet.id,
  }));

  return { ...query, data: walletOptions };
};
