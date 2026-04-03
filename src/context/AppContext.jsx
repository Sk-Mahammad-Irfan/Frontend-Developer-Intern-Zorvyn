import { createContext, useContext, useState, useMemo } from "react";
import { INITIAL_TRANSACTIONS } from "../data";

const AppCtx = createContext(null);

export function AppProvider({ children }) {
  const [role, setRole] = useState("admin");
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const addTransaction = (tx) =>
    setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);

  const editTransaction = (id, updates) =>
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    );

  const deleteTransaction = (id) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (filterType !== "all") list = list.filter((t) => t.type === filterType);
    if (filterCat !== "all")
      list = list.filter((t) => t.category === filterCat);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (t) =>
          t.desc.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q),
      );
    }
    if (sortBy === "date-desc")
      list.sort((a, b) => b.date.localeCompare(a.date));
    if (sortBy === "date-asc")
      list.sort((a, b) => a.date.localeCompare(b.date));
    if (sortBy === "amt-desc") list.sort((a, b) => b.amount - a.amount);
    if (sortBy === "amt-asc") list.sort((a, b) => a.amount - b.amount);
    return list;
  }, [transactions, filterType, filterCat, searchQuery, sortBy]);

  const totalIncome = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + t.amount, 0),
    [transactions],
  );
  const totalExpense = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((s, t) => s + t.amount, 0),
    [transactions],
  );
  const balance = totalIncome - totalExpense;

  return (
    <AppCtx.Provider
      value={{
        role,
        setRole,
        transactions,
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
        activeTab,
        setActiveTab,
        sidebarOpen,
        setSidebarOpen,
        totalIncome,
        totalExpense,
        balance,
      }}
    >
      {children}
    </AppCtx.Provider>
  );
}

export const useApp = () => useContext(AppCtx);
