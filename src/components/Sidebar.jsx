import { useApp } from "../context/AppContext";

const NAV = [
  { id: "dashboard", icon: "⬡", label: "Overview" },
  { id: "transactions", icon: "↕", label: "Transactions" },
  { id: "insights", icon: "◈", label: "Insights" },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, sidebarOpen, setSidebarOpen, balance } =
    useApp();

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 h-screen w-60 flex flex-col py-8 px-5
          border-r border-white/5 transition-transform duration-300
          md:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          background: "rgba(6,11,24,0.98)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-xl bg-gold flex items-center justify-center font-serif font-bold text-sm text-[#060b18]">
              F
            </div>
            <span className="font-serif text-xl text-white tracking-tight">
              FinLens
            </span>
          </div>
          <p className="text-xs text-white/25 ml-10 font-mono">
            Personal Finance
          </p>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-200 text-left w-full
                ${
                  activeTab === item.id
                    ? "bg-[rgba(245,200,66,0.1)] text-gold border border-[rgba(245,200,66,0.2)]"
                    : "text-white/40 hover:text-white/70 hover:bg-white/5 border border-transparent"
                }
              `}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />
              )}
            </button>
          ))}
        </nav>

        <div className="glass rounded-xl p-4 mt-4">
          <p className="text-xs text-white/30 mb-1 font-mono uppercase tracking-widest">
            Net Worth
          </p>
          <p className="font-serif text-xl text-gold">₹4.2L</p>
          <p className="text-xs text-green-400 mt-0.5">↑ 12.4% this month</p>
        </div>
      </aside>
    </>
  );
}
