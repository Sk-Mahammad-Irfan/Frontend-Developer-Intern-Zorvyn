import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { CAT_COLORS } from "../data";
import { fmt, fmtShort } from "../utils";

function InsightCard({ label, value, sub, accent = "text-white", delay = 0 }) {
  return (
    <div
      className="glass rounded-2xl p-6 card-hover animate-fade-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">
        {label}
      </p>
      <p className={`font-serif text-2xl mb-2 ${accent}`}>{value}</p>
      <p className="text-xs text-white/40 font-mono leading-relaxed">{sub}</p>
    </div>
  );
}

export default function InsightsPage() {
  const { transactions } = useApp();

  const { catEntries, totalExpense, savingsRate, avgMonthlyExpense, monthArr } =
    useMemo(() => {
      const expByCat = {};
      transactions
        .filter((t) => t.type === "expense")
        .forEach((t) => {
          expByCat[t.category] = (expByCat[t.category] || 0) + t.amount;
        });

      const catEntries = Object.entries(expByCat).sort((a, b) => b[1] - a[1]);
      const totalExpense = catEntries.reduce((s, [, v]) => s + v, 0);
      const totalIncome = transactions
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + t.amount, 0);
      const savingsRate =
        totalIncome > 0
          ? ((totalIncome - totalExpense) / totalIncome) * 100
          : 0;

      const monthly = {};
      transactions.forEach((t) => {
        const mon = t.date.slice(0, 7);
        if (!monthly[mon]) monthly[mon] = { income: 0, expense: 0 };
        monthly[mon][t.type === "income" ? "income" : "expense"] += t.amount;
      });
      const monthArr = Object.entries(monthly)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .slice(-3);

      const avgMonthlyExpense = monthArr.length
        ? monthArr.reduce((s, [, d]) => s + d.expense, 0) / monthArr.length
        : 0;

      return {
        catEntries,
        totalExpense,
        totalIncome,
        savingsRate,
        avgMonthlyExpense,
        monthArr,
      };
    }, [transactions]);

  const topCat = catEntries[0];
  const maxCatVal = catEntries[0]?.[1] || 1;

  const savingsColor =
    savingsRate >= 30
      ? "text-green-400"
      : savingsRate >= 15
        ? "text-gold"
        : "text-red-400";

  const savingsLabel =
    savingsRate >= 30
      ? "🟢 Excellent — keep it up!"
      : savingsRate >= 15
        ? "🟡 Good — aim for 30%+"
        : "🔴 Needs attention";

  const observations = [
    topCat &&
      `${topCat[0]} is your largest spending category at ${fmt(topCat[1])}, accounting for ${((topCat[1] / totalExpense) * 100).toFixed(0)}% of total expenses.`,
    savingsRate > 0 &&
      `Your savings rate is ${savingsRate.toFixed(1)}%. ${savingsRate >= 30 ? "You're building a solid financial buffer — great discipline!" : savingsRate >= 15 ? "Decent progress. Reducing discretionary spending can push you past 30%." : "Consider reviewing your largest expense categories to improve this."}`,
    catEntries.length >= 2 &&
      `Your top 2 categories (${catEntries[0][0]} & ${catEntries[1][0]}) together represent ${(((catEntries[0][1] + catEntries[1][1]) / totalExpense) * 100).toFixed(0)}% of all expenses.`,
    monthArr.length >= 2 &&
      (() => {
        const last = monthArr[monthArr.length - 1][1];
        const prev = monthArr[monthArr.length - 2][1];
        const delta = last.expense - prev.expense;
        if (Math.abs(delta) < 500) return null;
        return delta > 0
          ? `Expenses rose by ${fmt(Math.abs(delta))} compared to the previous month — worth reviewing.`
          : `Expenses dropped by ${fmt(Math.abs(delta))} compared to the previous month — great job!`;
      })(),
  ].filter(Boolean);

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InsightCard
          label="Savings Rate"
          value={savingsRate.toFixed(1) + "%"}
          sub={savingsLabel}
          accent={savingsColor}
          delay={0}
        />
        <InsightCard
          label="Top Spending"
          value={topCat ? topCat[0].split(" ")[0] : "—"}
          sub={topCat ? `${fmt(topCat[1])} total` : "No expenses yet"}
          delay={80}
        />
        <InsightCard
          label="Avg Monthly Spend"
          value={fmtShort(avgMonthlyExpense)}
          sub="Based on recent months"
          delay={160}
        />
      </div>

      <div
        className="glass rounded-2xl p-6 animate-fade-up"
        style={{ animationDelay: "220ms", animationFillMode: "both" }}
      >
        <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-1">
          Breakdown
        </p>
        <p className="font-serif text-lg text-white mb-6">
          Spending by Category
        </p>

        {catEntries.length === 0 ? (
          <p className="text-white/30 text-sm text-center py-8">
            No expense data available
          </p>
        ) : (
          <div className="space-y-4">
            {catEntries.map(([cat, val], i) => (
              <div
                key={cat}
                className="animate-fade-up"
                style={{
                  animationDelay: `${300 + i * 60}ms`,
                  animationFillMode: "both",
                }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: CAT_COLORS[cat] || "#888" }}
                    />
                    <span className="text-sm text-white/70">{cat}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/30 font-mono">
                      {((val / totalExpense) * 100).toFixed(0)}%
                    </span>
                    <span className="text-xs font-mono text-white/60">
                      {fmt(val)}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(val / maxCatVal) * 100}%`,
                      background: CAT_COLORS[cat] || "#888",
                      boxShadow: `0 0 8px ${CAT_COLORS[cat]}55`,
                      transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        className="glass rounded-2xl p-6 animate-fade-up"
        style={{ animationDelay: "320ms", animationFillMode: "both" }}
      >
        <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-1">
          Comparison
        </p>
        <p className="font-serif text-lg text-white mb-5">Monthly Overview</p>

        {monthArr.length === 0 ? (
          <p className="text-white/30 text-sm text-center py-8">
            No monthly data available
          </p>
        ) : (
          <div className="space-y-4">
            {monthArr.map(([mon, data]) => {
              const net = data.income - data.expense;
              const label = new Date(mon + "-01").toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              });
              const incPct =
                data.income + data.expense > 0
                  ? (data.income / (data.income + data.expense)) * 100
                  : 50;

              return (
                <div
                  key={mon}
                  className="p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-white/70">
                      {label}
                    </span>
                    <span
                      className={`text-sm font-mono font-semibold ${net >= 0 ? "text-green-400" : "text-red-400"}`}
                    >
                      {net >= 0 ? "+" : ""}
                      {fmtShort(net)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-white/30 font-mono mb-0.5">
                        Income
                      </p>
                      <p className="text-sm font-mono text-green-400">
                        {fmt(data.income)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-white/30 font-mono mb-0.5">
                        Expenses
                      </p>
                      <p className="text-sm font-mono text-red-400">
                        {fmt(data.expense)}
                      </p>
                    </div>
                  </div>

                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(incPct, 100)}%`,
                        background: "linear-gradient(90deg, #4ade80, #22d3ee)",
                        transition: "width 1s ease",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div
        className="glass-gold rounded-2xl p-6 animate-fade-up"
        style={{ animationDelay: "420ms", animationFillMode: "both" }}
      >
        <p className="text-xs font-mono text-gold/60 uppercase tracking-widest mb-1">
          Analysis
        </p>
        <p className="font-serif text-lg text-white mb-5">Key Observations</p>

        {observations.length === 0 ? (
          <p className="text-white/30 text-sm">
            Add more transactions to unlock insights.
          </p>
        ) : (
          <div className="space-y-3">
            {observations.map((obs, i) => (
              <div
                key={i}
                className="flex gap-3 p-3.5 rounded-xl bg-white/[0.03] animate-fade-up"
                style={{
                  animationDelay: `${500 + i * 60}ms`,
                  animationFillMode: "both",
                }}
              >
                <span className="text-gold mt-0.5 flex-shrink-0 text-xs">
                  ◆
                </span>
                <p className="text-sm text-white/60 leading-relaxed">{obs}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
