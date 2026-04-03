import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, CAT_COLORS } from "../data";
import { fmt, exportCSV } from "../utils";
import TransactionModal from "../components/TransactionModal";

export default function TransactionsPage() {
  const {
    role,
    filtered,
    addTransaction,
    editTransaction,
    deleteTransaction,
    filterType,
    setFilterType,
    filterCat,
    setFilterCat,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = useApp();

  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const handleExport = () => {
    exportCSV(
      [
        ["Date", "Description", "Category", "Type", "Amount (₹)"],
        ...filtered.map((t) => [t.date, t.desc, t.category, t.type, t.amount]),
      ],
      "finlens-transactions.csv",
    );
  };

  return (
    <div className="p-6 space-y-5">
      <div
        className="glass rounded-2xl p-4 animate-fade-up"
        style={{ animationFillMode: "both" }}
      >
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1" style={{ minWidth: "160px" }}>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">
              ⌕
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions…"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-sm text-white placeholder-white/20 transition-colors"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/60 transition-colors"
          >
            <option value="all" style={{ background: "#0a1628" }}>
              All Types
            </option>
            <option value="income" style={{ background: "#0a1628" }}>
              Income
            </option>
            <option value="expense" style={{ background: "#0a1628" }}>
              Expense
            </option>
          </select>

          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/60 transition-colors"
          >
            <option value="all" style={{ background: "#0a1628" }}>
              All Categories
            </option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c} style={{ background: "#0a1628" }}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/60 transition-colors"
          >
            <option value="date-desc" style={{ background: "#0a1628" }}>
              Newest First
            </option>
            <option value="date-asc" style={{ background: "#0a1628" }}>
              Oldest First
            </option>
            <option value="amt-desc" style={{ background: "#0a1628" }}>
              Highest Amount
            </option>
            <option value="amt-asc" style={{ background: "#0a1628" }}>
              Lowest Amount
            </option>
          </select>

          <button
            onClick={handleExport}
            className="px-4 py-2.5 rounded-xl text-sm border border-white/10 text-white/50 hover:text-white hover:border-white/20 transition-all"
          >
            ↓ CSV
          </button>

          {role === "admin" && (
            <button
              onClick={() => setModal("add")}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={{ background: "#f5c842", color: "#060b18" }}
            >
              + Add
            </button>
          )}
        </div>
      </div>

      <p className="text-xs font-mono text-white/30 px-1">
        {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center animate-fade-in">
          <div className="text-5xl opacity-20 mb-4">◎</div>
          <p className="text-white/30 font-serif text-xl">
            No transactions found
          </p>
          <p className="text-white/20 text-sm mt-2">
            Try adjusting your filters or search query
          </p>
        </div>
      ) : (
        <div
          className="glass rounded-2xl overflow-hidden animate-fade-up"
          style={{ animationDelay: "100ms", animationFillMode: "both" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {["Date", "Description", "Category", "Type", "Amount"].map(
                    (h) => (
                      <th
                        key={h}
                        className={`text-left px-5 py-4 text-xs font-mono text-white/30 uppercase tracking-widest
                        ${h === "Category" ? "hidden md:table-cell" : ""}
                        ${h === "Type" ? "hidden sm:table-cell" : ""}
                        ${h === "Amount" ? "text-right" : ""}
                      `}
                      >
                        {h}
                      </th>
                    ),
                  )}
                  {role === "admin" && <th className="px-5 py-4" />}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr
                    key={t.id}
                    className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors group animate-fade-up"
                    style={{
                      animationDelay: `${i * 30}ms`,
                      animationFillMode: "both",
                    }}
                  >
                    <td className="px-5 py-3.5 text-white/40 font-mono text-xs whitespace-nowrap">
                      {t.date}
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-lg hidden sm:flex items-center justify-center text-xs font-mono font-bold flex-shrink-0"
                          style={{
                            background: CAT_COLORS[t.category] + "22",
                            color: CAT_COLORS[t.category],
                          }}
                        >
                          {t.category[0]}
                        </div>
                        <span className="text-white/80">{t.desc}</span>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full"
                        style={{
                          background: CAT_COLORS[t.category] + "20",
                          color: CAT_COLORS[t.category],
                        }}
                      >
                        {t.category}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-mono ${
                          t.type === "income"
                            ? "bg-green-400/10 text-green-400"
                            : "bg-red-400/10 text-red-400"
                        }`}
                      >
                        {t.type}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <span
                        className={`font-mono font-medium ${t.type === "income" ? "text-green-400" : "text-red-400"}`}
                      >
                        {t.type === "income" ? "+" : "−"}
                        {fmt(t.amount)}
                      </span>
                    </td>

                    {role === "admin" && (
                      <td className="px-5 py-3.5">
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                          <button
                            onClick={() => setModal(t)}
                            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white flex items-center justify-center text-xs transition-all"
                            title="Edit"
                          >
                            ✎
                          </button>
                          <button
                            onClick={() => setConfirm(t.id)}
                            className="w-7 h-7 rounded-lg bg-red-400/10 hover:bg-red-400/20 text-red-400 flex items-center justify-center text-xs transition-all"
                            title="Delete"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modal === "add" && (
        <TransactionModal
          onClose={() => setModal(null)}
          onSave={addTransaction}
        />
      )}

      {modal && modal !== "add" && (
        <TransactionModal
          tx={modal}
          onClose={() => setModal(null)}
          onSave={(updates) => editTransaction(modal.id, updates)}
        />
      )}

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setConfirm(null)}
          />
          <div
            className="glass rounded-2xl p-6 max-w-sm w-full relative z-10 animate-fade-up"
            style={{
              border: "1px solid rgba(248,113,113,0.25)",
              animationFillMode: "both",
            }}
          >
            <h3 className="font-serif text-lg text-white mb-2">
              Delete Transaction?
            </h3>
            <p className="text-sm text-white/40 mb-6">
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirm(null)}
                className="flex-1 py-2.5 rounded-xl text-sm border border-white/10 text-white/50 hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteTransaction(confirm);
                  setConfirm(null);
                }}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-red-400/15 text-red-400 border border-red-400/25 hover:bg-red-400/25 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
