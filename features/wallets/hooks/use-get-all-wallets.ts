import { useFetchData } from "@/hooks/use-fetch-data";
import { getAllWalletQuery } from "@/services/wallet-service";

export const useGetWallets = () => {
  return useFetchData(getAllWalletQuery);
};
