import { useFetchData } from "@/hooks/use-fetch-data";
import { getAllWalletQuery } from "@/services/wallet-service";

export const useGetWalletTotals = () => {
  const query = useFetchData(getAllWalletQuery);

  const getTotals = () => {
    return query?.data?.reduce(
      (a, b) => ({
        balance: a.balance + b.amount,
        expense: a.expense + b.total_expense,
        income: a.income + b.total_income,
      }),
      {
        balance: 0,
        expense: 0,
        income: 0,
      }
    );
  };

  return { ...query, data: getTotals() };
};
