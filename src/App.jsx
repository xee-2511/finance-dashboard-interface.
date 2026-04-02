import { useState, useMemo, useEffect } from "react";

const TRANSACTIONS_DATA = [
  { id: 1, date: "2024-01-03", description: "Salary Deposit", category: "Income", amount: 85000, type: "income" },
  { id: 2, date: "2024-01-05", description: "Rent Payment", category: "Housing", amount: -22000, type: "expense" },
  { id: 3, date: "2024-01-07", description: "Grocery Store", category: "Food", amount: -3200, type: "expense" },
  { id: 4, date: "2024-01-09", description: "Netflix", category: "Entertainment", amount: -499, type: "expense" },
  { id: 5, date: "2024-01-12", description: "Freelance Project", category: "Income", amount: 18000, type: "income" },
  { id: 6, date: "2024-01-14", description: "Electricity Bill", category: "Utilities", amount: -2100, type: "expense" },
  { id: 7, date: "2024-01-16", description: "Restaurant Dinner", category: "Food", amount: -1800, type: "expense" },
  { id: 8, date: "2024-01-19", description: "Online Shopping", category: "Shopping", amount: -5400, type: "expense" },
  { id: 9, date: "2024-01-22", description: "Gym Membership", category: "Health", amount: -1200, type: "expense" },
  { id: 10, date: "2024-01-25", description: "Dividend Income", category: "Income", amount: 4500, type: "income" },
  { id: 11, date: "2024-02-01", description: "Salary Deposit", category: "Income", amount: 85000, type: "income" },
  { id: 12, date: "2024-02-03", description: "Rent Payment", category: "Housing", amount: -22000, type: "expense" },
  { id: 13, date: "2024-02-06", description: "Grocery Store", category: "Food", amount: -4100, type: "expense" },
  { id: 14, date: "2024-02-08", description: "Spotify", category: "Entertainment", amount: -219, type: "expense" },
  { id: 15, date: "2024-02-10", description: "Medical Checkup", category: "Health", amount: -3500, type: "expense" },
  { id: 16, date: "2024-02-13", description: "Internet Bill", category: "Utilities", amount: -1400, type: "expense" },
  { id: 17, date: "2024-02-16", description: "Clothing Store", category: "Shopping", amount: -8200, type: "expense" },
  { id: 18, date: "2024-02-19", description: "Freelance Project", category: "Income", amount: 24000, type: "income" },
  { id: 19, date: "2024-02-22", description: "Coffee Shop", category: "Food", amount: -680, type: "expense" },
  { id: 20, date: "2024-02-25", description: "Flight Tickets", category: "Travel", amount: -12000, type: "expense" },
  { id: 21, date: "2024-03-01", description: "Salary Deposit", category: "Income", amount: 85000, type: "income" },
  { id: 22, date: "2024-03-03", description: "Rent Payment", category: "Housing", amount: -22000, type: "expense" },
  { id: 23, date: "2024-03-07", description: "Grocery Store", category: "Food", amount: -2900, type: "expense" },
  { id: 24, date: "2024-03-10", description: "Amazon Purchase", category: "Shopping", amount: -3800, type: "expense" },
  { id: 25, date: "2024-03-14", description: "Electricity Bill", category: "Utilities", amount: -1900, type: "expense" },
  { id: 26, date: "2024-03-17", description: "Dividend Income", category: "Income", amount: 5200, type: "income" },
  { id: 27, date: "2024-03-20", description: "Movie Tickets", category: "Entertainment", amount: -1100, type: "expense" },
  { id: 28, date: "2024-03-23", description: "Gym Membership", category: "Health", amount: -1200, type: "expense" },
  { id: 29, date: "2024-03-26", description: "Freelance Project", category: "Income", amount: 31000, type: "income" },
  { id: 30, date: "2024-03-29", description: "Hotel Stay", category: "Travel", amount: -7500, type: "expense" },
];

const CATEGORY_COLORS = {
  Income: "#22c55e",
  Housing: "#6366f1",
  Food: "#f59e0b",
  Entertainment: "#ec4899",
  Utilities: "#64748b",
  Shopping: "#8b5cf6",
  Health: "#14b8a6",
  Travel: "#f97316",
};

const fmt = (n) => "₹" + Math.abs(n).toLocaleString("en-IN");

export default function App() {
  const [role, setRole] = useState("admin");
  const [transactions, setTransactions] = useState(TRANSACTIONS_DATA);
  const [filter, setFilter] = useState({ type: "all", category: "all", search: "" });
  const [sort, setSort] = useState({ key: "date", dir: "desc" });
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(null);
  const [newTx, setNewTx] = useState({ date: "", description: "", category: "Food", amount: "", type: "expense" });
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const totalIncome = useMemo(() => transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpense = useMemo(() => transactions.filter(t => t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0), [transactions]);
  const balance = totalIncome - totalExpense;

  const categoryTotals = useMemo(() => {
    const map = {};
    transactions.filter(t => t.type === "expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + Math.abs(t.amount);
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [transactions]);

  const monthlyData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar"];
    return months.map((m, i) => {
      const prefix = `2024-0${i + 1}`;
      const inc = transactions.filter(t => t.date.startsWith(prefix) && t.type === "income").reduce((s, t) => s + t.amount, 0);
      const exp = transactions.filter(t => t.date.startsWith(prefix) && t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0);
      return { month: m, income: inc, expense: exp, balance: inc - exp };
    });
  }, [transactions]);

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (filter.type !== "all") list = list.filter(t => t.type === filter.type);
    if (filter.category !== "all") list = list.filter(t => t.category === filter.category);
    if (filter.search) list = list.filter(t => t.description.toLowerCase().includes(filter.search.toLowerCase()));
    list.sort((a, b) => {
      let va = a[sort.key], vb = b[sort.key];
      if (sort.key === "amount") { va = Math.abs(va); vb = Math.abs(vb); }
      if (va < vb) return sort.dir === "asc" ? -1 : 1;
      if (va > vb) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [transactions, filter, sort]);

  const categories = [...new Set(transactions.map(t => t.category))];
  const highestSpend = categoryTotals[0];
  const maxBar = Math.max(...monthlyData.map(m => Math.max(m.income, m.expense)));

  const handleAddTx = () => {
    if (!newTx.date || !newTx.description || !newTx.amount) return;
    const amt = parseFloat(newTx.amount);
    setTransactions(prev => [...prev, {
      id: Date.now(),
      ...newTx,
      amount: newTx.type === "expense" ? -Math.abs(amt) : Math.abs(amt)
    }]);
    setNewTx({ date: "", description: "", category: "Food", amount: "", type: "expense" });
    setShowAddModal(false);
  };

  const handleEditTx = (tx) => {
    const amt = parseFloat(showEditModal.amount);
    setTransactions(prev => prev.map(t => t.id === tx.id ? {
      ...t, ...showEditModal,
      amount: showEditModal.type === "expense" ? -Math.abs(amt) : Math.abs(amt)
    } : t));
    setShowEditModal(null);
  };

  const handleDeleteTx = (id) => setTransactions(prev => prev.filter(t => t.id !== id));

  const toggleSort = (key) => setSort(s => ({ key, dir: s.key === key ? (s.dir === "asc" ? "desc" : "asc") : "desc" }));

  const s = getStyles(darkMode);

  return (
    <div style={s.app}>
      {/* Header */}
      <header style={s.header}>
        <div style={s.headerInner}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={s.logo}>₹</div>
            <span style={s.logoText}>FinanceOS</span>
          </div>
          <nav style={s.nav}>
            {["dashboard", "transactions", "insights"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ ...s.navBtn, ...(activeTab === tab ? s.navBtnActive : {}) }}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button onClick={() => setDarkMode(d => !d)} style={s.iconBtn}>{darkMode ? "☀" : "☾"}</button>
            <div style={s.roleWrap}>
              <span style={s.roleLabel}>Role:</span>
              <select value={role} onChange={e => setRole(e.target.value)} style={s.roleSelect}>
                <option value="admin">Admin</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <main style={s.main}>
        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div>
            <div style={s.pageTitle}>
              <h1 style={s.h1}>Financial Overview</h1>
              <span style={s.subtitle}>January – March 2024</span>
            </div>

            {/* Summary Cards */}
            <div style={s.cardGrid}>
              <SummaryCard label="Total Balance" value={fmt(balance)} sub={balance >= 0 ? "Surplus" : "Deficit"} color={balance >= 0 ? "#22c55e" : "#ef4444"} dark={darkMode} />
              <SummaryCard label="Total Income" value={fmt(totalIncome)} sub="All sources" color="#22c55e" dark={darkMode} />
              <SummaryCard label="Total Expenses" value={fmt(totalExpense)} sub="All categories" color="#ef4444" dark={darkMode} />
              <SummaryCard label="Transactions" value={transactions.length} sub="Recorded entries" color="#6366f1" dark={darkMode} />
            </div>

            {/* Charts */}
            <div style={s.chartsRow}>
              {/* Monthly Bar Chart */}
              <div style={s.chartCard}>
                <div style={s.chartHeader}>
                  <h2 style={s.h2}>Monthly Comparison</h2>
                  <div style={{ display: "flex", gap: "16px" }}>
                    <LegendDot color="#22c55e" label="Income" />
                    <LegendDot color="#ef4444" label="Expenses" />
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "24px", height: "200px", padding: "16px 0 0" }}>
                  {monthlyData.map(m => (
                    <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", height: "100%" }}>
                      <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end", gap: "4px" }}>
                        <div style={{ ...s.bar, height: `${(m.income / maxBar) * 100}%`, background: "#22c55e" }} title={fmt(m.income)} />
                        <div style={{ ...s.bar, height: `${(m.expense / maxBar) * 100}%`, background: "#ef4444" }} title={fmt(m.expense)} />
                      </div>
                      <span style={s.barLabel}>{m.month}</span>
                      <span style={{ ...s.barLabel, color: m.balance >= 0 ? "#22c55e" : "#ef4444", fontSize: "10px" }}>
                        {m.balance >= 0 ? "+" : ""}{fmt(m.balance)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Spending Breakdown */}
              <div style={s.chartCard}>
                <h2 style={s.h2}>Spending Breakdown</h2>
                <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {categoryTotals.map(([cat, amt]) => (
                    <div key={cat}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ fontSize: "13px", color: darkMode ? "#cbd5e1" : "#475569" }}>{cat}</span>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: darkMode ? "#f1f5f9" : "#0f172a" }}>{fmt(amt)}</span>
                      </div>
                      <div style={{ height: "6px", borderRadius: "3px", background: darkMode ? "#1e293b" : "#f1f5f9", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${(amt / categoryTotals[0][1]) * 100}%`, background: CATEGORY_COLORS[cat] || "#888", borderRadius: "3px", transition: "width 0.5s ease" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Balance Trend */}
            <div style={s.chartCard}>
              <h2 style={s.h2}>Balance Trend</h2>
              <BalanceTrendChart data={monthlyData} dark={darkMode} />
            </div>
          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === "transactions" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
              <div style={s.pageTitle}>
                <h1 style={s.h1}>Transactions</h1>
                <span style={s.subtitle}>{filtered.length} records</span>
              </div>
              {role === "admin" && (
                <button onClick={() => setShowAddModal(true)} style={s.addBtn}>+ Add Transaction</button>
              )}
            </div>

            {/* Filters */}
            <div style={s.filterRow}>
              <input
                placeholder="Search..."
                value={filter.search}
                onChange={e => setFilter(f => ({ ...f, search: e.target.value }))}
                style={s.input}
              />
              <select value={filter.type} onChange={e => setFilter(f => ({ ...f, type: e.target.value }))} style={s.select}>
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <select value={filter.category} onChange={e => setFilter(f => ({ ...f, category: e.target.value }))} style={s.select}>
                <option value="all">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Table */}
            <div style={s.tableWrap}>
              <table style={s.table}>
                <thead>
                  <tr>
                    {[["date", "Date"], ["description", "Description"], ["category", "Category"], ["amount", "Amount"], ["type", "Type"]].map(([key, label]) => (
                      <th key={key} onClick={() => toggleSort(key)} style={s.th}>
                        {label} {sort.key === key ? (sort.dir === "asc" ? "↑" : "↓") : "↕"}
                      </th>
                    ))}
                    {role === "admin" && <th style={s.th}>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={role === "admin" ? 6 : 5} style={{ textAlign: "center", padding: "48px", color: darkMode ? "#64748b" : "#94a3b8", fontSize: "14px" }}>No transactions found</td></tr>
                  ) : filtered.map(tx => (
                    <tr key={tx.id} style={s.tr}>
                      <td style={s.td}>{tx.date}</td>
                      <td style={s.td}>{tx.description}</td>
                      <td style={s.td}>
                        <span style={{ ...s.badge, background: CATEGORY_COLORS[tx.category] + "22", color: CATEGORY_COLORS[tx.category] || "#888" }}>
                          {tx.category}
                        </span>
                      </td>
                      <td style={{ ...s.td, color: tx.type === "income" ? "#22c55e" : "#ef4444", fontWeight: 600, fontFamily: "monospace" }}>
                        {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                      </td>
                      <td style={s.td}>
                        <span style={{ ...s.badge, background: tx.type === "income" ? "#22c55e22" : "#ef444422", color: tx.type === "income" ? "#22c55e" : "#ef4444" }}>
                          {tx.type}
                        </span>
                      </td>
                      {role === "admin" && (
                        <td style={s.td}>
                          <button onClick={() => setShowEditModal({ ...tx, amount: Math.abs(tx.amount) })} style={s.actionBtn}>Edit</button>
                          <button onClick={() => handleDeleteTx(tx.id)} style={{ ...s.actionBtn, color: "#ef4444" }}>Del</button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INSIGHTS TAB */}
        {activeTab === "insights" && (
          <div>
            <div style={s.pageTitle}>
              <h1 style={s.h1}>Insights</h1>
              <span style={s.subtitle}>Smart observations from your data</span>
            </div>

            <div style={s.insightGrid}>
              <InsightCard
                icon="🏆" title="Highest Spending Category"
                dark={darkMode}
                content={highestSpend ? `${highestSpend[0]} is your top expense category at ${fmt(highestSpend[1])}, accounting for ${Math.round((highestSpend[1] / totalExpense) * 100)}% of total spending.` : "No data"}
                color="#f59e0b"
              />
              <InsightCard
                icon="📈" title="Best Savings Month"
                dark={darkMode}
                content={`${monthlyData.sort((a, b) => b.balance - a.balance)[0]?.month} had the highest net savings of ${fmt(monthlyData.sort((a, b) => b.balance - a.balance)[0]?.balance)}.`}
                color="#22c55e"
              />
              <InsightCard
                icon="💡" title="Savings Rate"
                dark={darkMode}
                content={`Your average savings rate is ${Math.round((1 - totalExpense / totalIncome) * 100)}% over the period. Financial advisors recommend saving at least 20%.`}
                color="#6366f1"
              />
              <InsightCard
                icon="⚡" title="Most Active Month"
                dark={darkMode}
                content={(() => {
                  const counts = ["2024-01", "2024-02", "2024-03"].map(p => ({ p, c: transactions.filter(t => t.date.startsWith(p)).length }));
                  const m = counts.sort((a, b) => b.c - a.c)[0];
                  return `${["January", "February", "March"][parseInt(m.p.split("-")[1]) - 1]} had the most activity with ${m.c} transactions.`;
                })()}
                color="#ec4899"
              />
              <InsightCard
                icon="🍽️" title="Food & Dining"
                dark={darkMode}
                content={`You spent ${fmt(categoryTotals.find(c => c[0] === "Food")?.[1] || 0)} on food this quarter. Consider meal planning to reduce this expense.`}
                color="#f97316"
              />
              <InsightCard
                icon="📊" title="Income vs Expenses"
                dark={darkMode}
                content={`Income grew steadily across months, while expenses fluctuated. February had the highest expenditure due to travel and shopping spikes.`}
                color="#14b8a6"
              />
            </div>

            {/* Monthly Net Summary Table */}
            <div style={{ ...s.chartCard, marginTop: "24px" }}>
              <h2 style={s.h2}>Monthly Net Summary</h2>
              <div style={{ overflowX: "auto" }}>
                <table style={{ ...s.table, marginTop: "16px" }}>
                  <thead>
                    <tr>
                      {["Month", "Income", "Expenses", "Net Balance", "Savings %"].map(h => (
                        <th key={h} style={s.th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyData.map(m => (
                      <tr key={m.month} style={s.tr}>
                        <td style={{ ...s.td, fontWeight: 600 }}>{m.month} 2024</td>
                        <td style={{ ...s.td, color: "#22c55e" }}>{fmt(m.income)}</td>
                        <td style={{ ...s.td, color: "#ef4444" }}>{fmt(m.expense)}</td>
                        <td style={{ ...s.td, color: m.balance >= 0 ? "#22c55e" : "#ef4444", fontWeight: 600 }}>{m.balance >= 0 ? "+" : ""}{fmt(m.balance)}</td>
                        <td style={{ ...s.td, color: "#6366f1" }}>{Math.round((1 - m.expense / m.income) * 100)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add Transaction Modal */}
      {role === "admin" && showAddModal && (
        <Modal title="Add Transaction" onClose={() => setShowAddModal(false)} dark={darkMode}>
          <TxForm tx={newTx} setTx={setNewTx} categories={categories} dark={darkMode} s={s} />
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <button onClick={handleAddTx} style={s.addBtn}>Add</button>
            <button onClick={() => setShowAddModal(false)} style={s.cancelBtn}>Cancel</button>
          </div>
        </Modal>
      )}

      {/* Edit Transaction Modal */}
      {role === "admin" && showEditModal && (
        <Modal title="Edit Transaction" onClose={() => setShowEditModal(null)} dark={darkMode}>
          <TxForm tx={showEditModal} setTx={setShowEditModal} categories={categories} dark={darkMode} s={s} />
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <button onClick={() => handleEditTx(showEditModal)} style={s.addBtn}>Save</button>
            <button onClick={() => setShowEditModal(null)} style={s.cancelBtn}>Cancel</button>
          </div>
        </Modal>
      )}

      {/* Role Banner for Viewer */}
      {role === "viewer" && (
        <div style={s.viewerBanner}>
          👁 Viewer Mode — read-only access. Switch to Admin to edit transactions.
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, sub, color, dark }) {
  return (
    <div style={{
      background: dark ? "#0f172a" : "#fff",
      border: `1px solid ${dark ? "#1e293b" : "#e2e8f0"}`,
      borderRadius: "16px",
      padding: "20px 24px",
      borderLeft: `3px solid ${color}`,
    }}>
      <div style={{ fontSize: "12px", color: dark ? "#64748b" : "#94a3b8", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>{label}</div>
      <div style={{ fontSize: "28px", fontWeight: 700, color: color, fontFamily: "'Georgia', serif", marginBottom: "4px" }}>{value}</div>
      <div style={{ fontSize: "12px", color: dark ? "#475569" : "#94a3b8" }}>{sub}</div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#64748b" }}>
      <span style={{ width: "10px", height: "10px", borderRadius: "2px", background: color, flexShrink: 0 }} />
      {label}
    </span>
  );
}

function InsightCard({ icon, title, content, color, dark }) {
  return (
    <div style={{
      background: dark ? "#0f172a" : "#fff",
      border: `1px solid ${dark ? "#1e293b" : "#e2e8f0"}`,
      borderRadius: "16px",
      padding: "20px",
      borderTop: `3px solid ${color}`,
    }}>
      <div style={{ fontSize: "24px", marginBottom: "8px" }}>{icon}</div>
      <div style={{ fontSize: "14px", fontWeight: 700, color: dark ? "#f1f5f9" : "#0f172a", marginBottom: "8px" }}>{title}</div>
      <div style={{ fontSize: "13px", color: dark ? "#94a3b8" : "#64748b", lineHeight: 1.6 }}>{content}</div>
    </div>
  );
}

function BalanceTrendChart({ data, dark }) {
  const max = Math.max(...data.map(d => d.balance));
  const min = Math.min(...data.map(d => d.balance));
  const range = max - min || 1;
  const W = 600, H = 120, pad = 40;
  const pts = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (W - pad * 2);
    const y = H - pad - ((d.balance - min) / range) * (H - pad * 2);
    return [x, y];
  });
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const fill = `${path} L${pts[pts.length - 1][0]},${H - pad / 2} L${pts[0][0]},${H - pad / 2} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "130px", marginTop: "16px" }}>
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={fill} fill="url(#grad)" />
      <path d={path} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={5} fill="#6366f1" />
          <text x={x} y={H - 6} textAnchor="middle" fontSize="12" fill={dark ? "#64748b" : "#94a3b8"}>{data[i].month}</text>
          <text x={x} y={y - 10} textAnchor="middle" fontSize="11" fill="#6366f1" fontWeight="600">{fmt(data[i].balance)}</text>
        </g>
      ))}
    </svg>
  );
}

function Modal({ title, onClose, children, dark }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "16px" }}>
      <div style={{ background: dark ? "#0f172a" : "#fff", border: `1px solid ${dark ? "#1e293b" : "#e2e8f0"}`, borderRadius: "20px", padding: "28px", width: "100%", maxWidth: "480px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: dark ? "#f1f5f9" : "#0f172a" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: dark ? "#64748b" : "#94a3b8" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function TxForm({ tx, setTx, categories, dark, s }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <input type="date" value={tx.date} onChange={e => setTx(t => ({ ...t, date: e.target.value }))} style={s.input} />
      <input placeholder="Description" value={tx.description} onChange={e => setTx(t => ({ ...t, description: e.target.value }))} style={s.input} />
      <input type="number" placeholder="Amount" value={tx.amount} onChange={e => setTx(t => ({ ...t, amount: e.target.value }))} style={s.input} />
      <select value={tx.category} onChange={e => setTx(t => ({ ...t, category: e.target.value }))} style={s.select}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={tx.type} onChange={e => setTx(t => ({ ...t, type: e.target.value }))} style={s.select}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
}

function getStyles(dark) {
  const bg = dark ? "#020817" : "#f8fafc";
  const surface = dark ? "#0f172a" : "#ffffff";
  const border = dark ? "#1e293b" : "#e2e8f0";
  const text = dark ? "#f1f5f9" : "#0f172a";
  const muted = dark ? "#64748b" : "#94a3b8";
  const hover = dark ? "#1e293b" : "#f1f5f9";

  return {
    app: { minHeight: "100vh", background: bg, color: text, fontFamily: "'Segoe UI', sans-serif", transition: "background 0.3s, color 0.3s" },
    header: { background: surface, borderBottom: `1px solid ${border}`, position: "sticky", top: 0, zIndex: 100 },
    headerInner: { maxWidth: "1280px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" },
    logo: { width: "36px", height: "36px", borderRadius: "10px", background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "18px" },
    logoText: { fontWeight: 800, fontSize: "18px", letterSpacing: "-0.03em", color: text },
    nav: { display: "flex", gap: "4px" },
    navBtn: { background: "none", border: "none", cursor: "pointer", padding: "8px 16px", borderRadius: "8px", fontSize: "14px", color: muted, fontWeight: 500, transition: "all 0.15s" },
    navBtnActive: { background: dark ? "#1e293b" : "#f1f5f9", color: text },
    iconBtn: { background: "none", border: `1px solid ${border}`, cursor: "pointer", width: "36px", height: "36px", borderRadius: "8px", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: text },
    roleWrap: { display: "flex", alignItems: "center", gap: "8px" },
    roleLabel: { fontSize: "13px", color: muted },
    roleSelect: { background: surface, border: `1px solid ${border}`, borderRadius: "8px", padding: "6px 10px", color: text, fontSize: "13px", cursor: "pointer" },
    main: { maxWidth: "1280px", margin: "0 auto", padding: "32px 24px" },
    pageTitle: { marginBottom: "24px" },
    h1: { fontSize: "28px", fontWeight: 800, margin: "0 0 4px", letterSpacing: "-0.03em", color: text },
    h2: { fontSize: "16px", fontWeight: 700, margin: 0, color: text },
    subtitle: { fontSize: "14px", color: muted },
    cardGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" },
    chartsRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px", marginBottom: "16px" },
    chartCard: { background: surface, border: `1px solid ${border}`, borderRadius: "16px", padding: "20px 24px" },
    chartHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" },
    bar: { flex: 1, borderRadius: "4px 4px 0 0", minHeight: "4px", transition: "height 0.5s ease", cursor: "pointer" },
    barLabel: { fontSize: "12px", color: muted, textAlign: "center" },
    filterRow: { display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" },
    input: { background: surface, border: `1px solid ${border}`, borderRadius: "10px", padding: "10px 14px", color: text, fontSize: "14px", outline: "none", minWidth: "160px", flex: 1 },
    select: { background: surface, border: `1px solid ${border}`, borderRadius: "10px", padding: "10px 14px", color: text, fontSize: "14px", cursor: "pointer", minWidth: "140px" },
    tableWrap: { background: surface, border: `1px solid ${border}`, borderRadius: "16px", overflow: "auto" },
    table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
    th: { padding: "14px 16px", textAlign: "left", color: muted, fontWeight: 600, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: `1px solid ${border}`, cursor: "pointer", whiteSpace: "nowrap" },
    tr: { borderBottom: `1px solid ${border}` },
    td: { padding: "14px 16px", color: text, verticalAlign: "middle" },
    badge: { display: "inline-block", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 },
    actionBtn: { background: "none", border: `1px solid ${border}`, borderRadius: "6px", padding: "4px 10px", cursor: "pointer", fontSize: "12px", color: text, marginRight: "6px" },
    addBtn: { background: "#6366f1", border: "none", borderRadius: "10px", padding: "10px 20px", color: "#fff", fontWeight: 600, fontSize: "14px", cursor: "pointer" },
    cancelBtn: { background: "none", border: `1px solid ${border}`, borderRadius: "10px", padding: "10px 20px", color: text, fontWeight: 600, fontSize: "14px", cursor: "pointer" },
    insightGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" },
    viewerBanner: { position: "fixed", bottom: "20px", left: "50%", transform: "translateX(-50%)", background: "#6366f1", color: "#fff", padding: "12px 24px", borderRadius: "100px", fontSize: "13px", fontWeight: 600, zIndex: 200, boxShadow: "0 4px 20px rgba(99,102,241,0.4)" },
  };
}
