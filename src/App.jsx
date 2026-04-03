import { useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./pages/InsightsPage";

function Layout() {
  const { activeTab, role } = useApp();

  return (
    <div
      className="min-h-screen dot-grid flex"
      style={{ background: "#060b18" }}
    >
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-60">
        <Topbar />

        {role === "viewer" && (
          <div
            className="mx-6 mt-4 px-4 py-3 rounded-xl text-xs font-mono flex items-center gap-2 animate-fade-in"
            style={{
              background: "rgba(245,200,66,0.08)",
              border: "1px solid rgba(245,200,66,0.2)",
              color: "#fde68a",
            }}
          >
            <span>👁</span>
            <span>
              Viewer mode — read only. Switch to Admin to add or edit
              transactions.
            </span>
          </div>
        )}

        <main className="flex-1 overflow-auto">
          {activeTab === "dashboard" && <DashboardPage />}
          {activeTab === "transactions" && <TransactionsPage />}
          {activeTab === "insights" && <InsightsPage />}
        </main>

        <footer className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs font-mono text-white/15">
            30 transactions · Static Demo
          </span>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return <Layout />;
}
