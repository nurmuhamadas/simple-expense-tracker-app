import { TransactionTypeType } from "../transactions";

export type StatTypeType = "Last 7 Days" | "Last 30 Days" | "Last 12 Months";

export type StatsDataType = {
  /** Mon, Tue, ... or Jan, Feb, ... or 2023, 2024, ... */
  label: string;
  amount: number;
  type: TransactionTypeType;
};
