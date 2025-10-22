import { useFetchData } from "@/hooks/use-fetch-data";
import { getTransactionsByTimeRangeService } from "@/services/transaction-service";
import { StatsDataType, StatTypeType } from "../types";
import {
  mapLast12MonthsData,
  mapLast30DaysData,
  mapLast7DaysData,
} from "../utils";

export const useGetTransactionStats = (
  userId: string,
  type: StatTypeType = "Last 7 Days"
) => {
  const endDate = new Date();
  let startDate = new Date();

  if (type === "Last 7 Days") {
    startDate.setDate(endDate.getDate() - 7);
  } else if (type === "Last 30 Days") {
    startDate.setMonth(endDate.getMonth() - 1);
  } else if (type === "Last 12 Months") {
    startDate.setFullYear(endDate.getFullYear() - 1);
  }

  const query = useFetchData(() =>
    getTransactionsByTimeRangeService({
      userId,
      startTime: new Date(startDate),
      endTime: new Date(endDate),
    })
  );

  let data: StatsDataType[] = [];
  if (type === "Last 7 Days") {
    data = mapLast7DaysData(query.data ?? []);
  } else if (type === "Last 30 Days") {
    data = mapLast30DaysData(query.data ?? []);
  } else if (type === "Last 12 Months") {
    data = mapLast12MonthsData(query.data ?? []);
  }

  return { ...query, data: data, transactions: query.data ?? [] };
};
