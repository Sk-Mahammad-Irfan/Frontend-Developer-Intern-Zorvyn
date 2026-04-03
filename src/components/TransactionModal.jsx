import { useState } from "react";
import { CATEGORIES } from "../data";

const TODAY = new Date().toISOString().slice(0, 10);

const DEFAULT_FORM = {
  desc: "",
  category: "Food & Dining",
  amount: "",
  type: "expense",
  date: TODAY,
};

export default function TransactionModal({ tx, onClose, onSave }) {
  const [form, setForm] = useState(tx || DEFAULT_FORM);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.desc.trim() || !form.amount) return;
    onSave({ ...form, amount: Number(form.amount) });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="glass rounded-2xl p-6 w-full max-w-md relative z-10 animate-fade-up"
        style={{
          border: "1px solid rgba(245,200,66,0.2)",
          animationFillMode: "both",
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-xl text-white">
            {tx ? "Edit Transaction" : "New Transaction"}
          </h2>
          <button
            onClick={onClose}
            className="text-white/30 hover:text-white text-2xl leading-none transition-colors"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
              Description
            </label>
            <input
              value={form.desc}
              onChange={(e) => set("desc", e.target.value)}
              placeholder="What was this for?"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => set("amount", e.target.value)}
                placeholder="0"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-mono transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
                Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-mono transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white transition-colors"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} style={{ background: "#0a1628" }}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-white/40 uppercase tracking-widest mb-2">
              Type
            </label>
            <div className="flex gap-2">
              {["income", "expense"].map((t) => (
                <button
                  key={t}
                  onClick={() => set("type", t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                    form.type === t
                      ? t === "income"
                        ? "bg-green-400/20 text-green-400 border border-green-400/30"
                        : "bg-red-400/20 text-red-400 border border-red-400/30"
                      : "bg-white/5 text-white/40 border border-white/10 hover:text-white/60"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl text-sm text-white/50 border border-white/10 hover:bg-white/5 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!form.desc.trim() || !form.amount}
            className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "#f5c842", color: "#060b18" }}
          >
            {tx ? "Update" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
