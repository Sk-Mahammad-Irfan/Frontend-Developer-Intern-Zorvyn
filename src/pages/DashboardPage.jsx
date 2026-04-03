import { useApp } from "../context/AppContext";
import StatCard from "../components/StatCard";
import BalanceTrendChart from "../components/BalanceTrendChart";
import SpendingDonut from "../components/SpendingDonut";
import RecentTransactionsList from "../components/RecentTransactionsList";

export default function DashboardPage() {
  const { totalIncome, totalExpense, balance, transactions } = useApp();

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Balance"
          value={balance}
          sub="↑ Updated live"
          subColor="text-gold/60"
          accent="text-gold"
          delay={0}
        />
        <StatCard
          label="Total Income"
          value={totalIncome}
          sub={`${transactions.filter((t) => t.type === "income").length} transactions`}
          subColor="text-green-400/60"
          accent="text-green-400"
          delay={80}
        />
        <StatCard
          label="Total Expenses"
          value={totalExpense}
          sub={`${transactions.filter((t) => t.type === "expense").length} transactions`}
          subColor="text-red-400/60"
          accent="text-red-400"
          delay={160}
        />
      </div>

      <BalanceTrendChart />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SpendingDonut transactions={transactions} />
        <RecentTransactionsList transactions={transactions} />
      </div>
    </div>
  );
}
