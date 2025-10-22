import { TransactionDataType } from "@/types/data";
import { StatsDataType } from "./types";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const generateLast7DaysLabels = () => {
  const today = new Date();
  const labels = Array.from({ length: 7 }, (_, i) => {
    const dayIndex = today.getDay() - i;
    const day = dayIndex < 0 ? dayIndex + 7 : dayIndex;
    return days[day];
  });

  return labels.reverse();
};

export const mapLast7DaysData = (
  data: TransactionDataType[]
): StatsDataType[] => {
  const labels = generateLast7DaysLabels();

  const mappedData: Record<string, { expenses: number; incomes: number }> = {};

  for (let i = 0; i < data.length; i++) {
    const transaction = data[i];
    const day = days[new Date(transaction.date).getDay()];
    if (!mappedData[day]) {
      mappedData[day] = { expenses: 0, incomes: 0 };
    }

    if (transaction.type === "expense") {
      mappedData[day].expenses += transaction.amount;
    } else {
      mappedData[day].incomes += transaction.amount;
    }
  }

  const fixData: StatsDataType[] = [];
  labels.forEach((label) => {
    fixData.push({
      label: label,
      amount: mappedData[label]?.expenses ?? 0,
      type: "expense",
    });
    fixData.push({
      label: label,
      amount: mappedData[label]?.incomes ?? 0,
      type: "income",
    });
  });

  return fixData;
};

const generate30DaysLabels = () => {
  const today = new Date();
  const labels = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  });

  return labels.reverse();
};

export const mapLast30DaysData = (
  data: TransactionDataType[]
): StatsDataType[] => {
  const labels = generate30DaysLabels();

  const mappedData: Record<string, { expenses: number; incomes: number }> = {};

  for (let i = 0; i < data.length; i++) {
    const transaction = data[i];
    const day = new Date(transaction.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (!mappedData[day]) {
      mappedData[day] = { expenses: 0, incomes: 0 };
    }

    if (transaction.type === "expense") {
      mappedData[day].expenses += transaction.amount;
    } else {
      mappedData[day].incomes += transaction.amount;
    }
  }

  const fixData: StatsDataType[] = [];
  labels.forEach((label) => {
    fixData.push({
      label: label,
      amount: mappedData[label]?.expenses ?? 0,
      type: "expense",
    });
    fixData.push({
      label: label,
      amount: mappedData[label]?.incomes ?? 0,
      type: "income",
    });
  });

  return fixData;
};

const generateLast12MonthsLabels = () => {
  const today = new Date();
  const labels = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(today.getTime() - i * 30 * 24 * 60 * 60 * 1000);
    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
  });

  return labels.reverse();
};

export const mapLast12MonthsData = (
  data: TransactionDataType[]
): StatsDataType[] => {
  const labels = generateLast12MonthsLabels();

  const mappedData: Record<string, { expenses: number; incomes: number }> = {};

  for (let i = 0; i < data.length; i++) {
    const transaction = data[i];
    const month = new Date(transaction.date).toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
    if (!mappedData[month]) {
      mappedData[month] = { expenses: 0, incomes: 0 };
    }

    if (transaction.type === "expense") {
      mappedData[month].expenses += transaction.amount;
    } else {
      mappedData[month].incomes += transaction.amount;
    }
  }

  const fixData: StatsDataType[] = [];
  labels.forEach((label) => {
    fixData.push({
      label: label,
      amount: mappedData[label]?.expenses ?? 0,
      type: "expense",
    });
    fixData.push({
      label: label,
      amount: mappedData[label]?.incomes ?? 0,
      type: "income",
    });
  });

  return fixData;
};
