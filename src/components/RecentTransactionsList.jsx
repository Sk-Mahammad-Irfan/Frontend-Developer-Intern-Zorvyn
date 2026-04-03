import { CAT_COLORS } from "../data";
import { fmtShort } from "../utils";

export default function RecentTransactionsList({ transactions }) {
  if (!transactions.length) {
    return (
      <div className="glass rounded-2xl p-10 text-center animate-fade-in">
        <div className="text-4xl opacity-20 mb-3">◎</div>
        <p className="text-white/30 font-serif text-lg">No transactions yet</p>
      </div>
    );
  }

  return (
    <div
      className="glass rounded-2xl p-6 animate-fade-up"
      style={{ animationDelay: "400ms", animationFillMode: "both" }}
    >
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-1">
        Latest
      </p>
      <p className="font-serif text-lg text-white mb-5">Recent Transactions</p>

      <div className="flex flex-col gap-1">
        {transactions.slice(0, 8).map((t, i) => (
          <div
            key={t.id}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all cursor-default animate-fade-up"
            style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold flex-shrink-0"
              style={{
                background: CAT_COLORS[t.category] + "22",
                color: CAT_COLORS[t.category],
              }}
            >
              {t.category[0]}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-white/80 truncate">{t.desc}</p>
              <p className="text-xs text-white/30 font-mono">{t.category}</p>
            </div>

            <div className="text-right flex-shrink-0">
              <p
                className={`text-sm font-mono font-medium ${t.type === "income" ? "text-green-400" : "text-red-400"}`}
              >
                {t.type === "income" ? "+" : "−"}
                {fmtShort(t.amount)}
              </p>
              <p className="text-xs text-white/25 font-mono">
                {t.date.slice(5)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
