import { useApp } from "../context/AppContext";

const TITLES = {
  dashboard: "Overview",
  transactions: "Transactions",
  insights: "Insights",
};

export default function Topbar() {
  const { activeTab, setSidebarOpen, role, setRole } = useApp();

  return (
    <header
      className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0 z-30"
      style={{ background: "rgba(6,11,24,0.85)", backdropFilter: "blur(12px)" }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden text-white/50 hover:text-white text-xl p-1"
        >
          ☰
        </button>
        <div>
          <p className="text-xs text-white/30 font-mono uppercase tracking-widest leading-none mb-0.5">
            FinLens
          </p>
          <h1 className="font-serif text-xl text-white leading-none">
            {TITLES[activeTab]}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/30 uppercase tracking-widest font-mono hidden sm:inline">
            Role
          </span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="text-xs font-mono bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-gold cursor-pointer"
          >
            <option value="admin" style={{ background: "#0a1628" }}>
              Admin
            </option>
            <option value="viewer" style={{ background: "#0a1628" }}>
              Viewer
            </option>
          </select>
          <span
            className={`w-2 h-2 rounded-full animate-pulse ${role === "admin" ? "bg-green-400" : "bg-amber-400"}`}
          />
        </div>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xs font-bold text-[#060b18]">
          JD
        </div>
      </div>
    </header>
  );
}
