import { useRecentTransactions } from "../hooks/use-recent-transactions";
import { TransactionList } from "./transaction-list";

interface RecentTransactionsProps {
  userId?: string;
}

const RecentTransactions = ({ userId = "" }: RecentTransactionsProps) => {
  const { loading, data } = useRecentTransactions({ userId });

  return (
    <TransactionList
      data={data}
      title="Recent Transactions"
      loading={loading}
      emptyListMessage="No transaction added."
    />
  );
};

export default RecentTransactions;
