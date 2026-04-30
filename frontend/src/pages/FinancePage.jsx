import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Bar } from "react-chartjs-2";
import "../utils/charts";
import { ChartCard } from "../components/ui/ChartCard";
import { DashboardCard } from "../components/ui/DashboardCard";
import { financeService } from "../services/financeService";
import { formatDate } from "../utils/date";

const formDefaults = {
  amount: "",
  category: "Food",
  date: "",
  note: ""
};

export const FinancePage = () => {
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState({ totalSpend: 0, budget: 0, savings: 0, monthlySpend: [] });
  const [form, setForm] = useState(formDefaults);

  const loadFinance = async () => {
    const [expensesRes, analyticsRes] = await Promise.all([financeService.list(), financeService.analytics()]);
    setExpenses(expensesRes.data.data);
    setAnalytics(analyticsRes.data.data);
  };

  useEffect(() => {
    loadFinance();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await financeService.create({ ...form, amount: Number(form.amount) });
    toast.success("Expense added.");
    setForm(formDefaults);
    await loadFinance();
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={handleSubmit} className="surface space-y-4 p-5">
          <h3 className="text-lg font-semibold">Add Expense</h3>
          <input className="input" type="number" min="0" step="0.01" placeholder="Amount" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} />
          <input className="input" placeholder="Category" value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} />
          <input className="input" type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
          <textarea className="input" rows="3" placeholder="Note" value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
          <button className="btn-primary w-full">Save Expense</button>
        </form>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="stat-card">
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Spend</p>
            <p className="mt-3 text-3xl font-bold">${analytics.totalSpend.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <p className="text-sm text-slate-500 dark:text-slate-400">Monthly Budget</p>
            <p className="mt-3 text-3xl font-bold">${analytics.budget.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <p className="text-sm text-slate-500 dark:text-slate-400">Savings Left</p>
            <p className="mt-3 text-3xl font-bold">${analytics.savings.toFixed(2)}</p>
          </div>
          <div className="md:col-span-3">
            <ChartCard title="Monthly Spending" subtitle="Your expense history by month">
              <Bar
                data={{
                  labels: analytics.monthlySpend.map((entry) => entry.label),
                  datasets: [
                    {
                      label: "Spending",
                      data: analytics.monthlySpend.map((entry) => entry.value),
                      backgroundColor: "#8b5cf6",
                      borderRadius: 12
                    }
                  ]
                }}
                options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }}
              />
            </ChartCard>
          </div>
        </div>
      </div>

      <DashboardCard title="Recent Expenses">
        <div className="space-y-3">
          {expenses.map((expense) => (
            <div key={expense._id} className="flex items-center justify-between rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
              <div>
                <p className="font-semibold">{expense.category}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {expense.note || "No note"} on {formatDate(expense.date)}
                </p>
              </div>
              <p className="text-lg font-bold">${expense.amount.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
};
