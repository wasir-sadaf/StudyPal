import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Bar } from "react-chartjs-2";
import "../utils/charts";
import { habitService } from "../services/habitService";
import { formatDate } from "../utils/date";

const defaults = {
  date: "",
  waterIntake: 0,
  sleepHours: 0,
  studyHours: 0,
  workout: false
};

export const HabitsPage = () => {
  const [form, setForm] = useState(defaults);
  const [entries, setEntries] = useState([]);
  const [analytics, setAnalytics] = useState({ streak: 0, weeklyProgress: [] });

  const loadHabits = async () => {
    const [entriesRes, analyticsRes] = await Promise.all([habitService.list(), habitService.analytics()]);
    setEntries(entriesRes.data.data);
    setAnalytics(analyticsRes.data.data);
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await habitService.save({
      ...form,
      waterIntake: Number(form.waterIntake),
      sleepHours: Number(form.sleepHours),
      studyHours: Number(form.studyHours)
    });
    toast.success("Habit entry saved.");
    await loadHabits();
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="surface grid gap-4 p-5 md:grid-cols-2">
          <h3 className="md:col-span-2 text-lg font-semibold">Log Daily Health and Study Habits</h3>
          <input className="input" type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
          <input
            className="input"
            type="number"
            min="0"
            step="0.1"
            placeholder="Water intake (L)"
            value={form.waterIntake}
            onChange={(event) => setForm((current) => ({ ...current, waterIntake: event.target.value }))}
          />
          <input
            className="input"
            type="number"
            min="0"
            step="0.1"
            placeholder="Sleep hours"
            value={form.sleepHours}
            onChange={(event) => setForm((current) => ({ ...current, sleepHours: event.target.value }))}
          />
          <input
            className="input"
            type="number"
            min="0"
            step="0.1"
            placeholder="Study hours"
            value={form.studyHours}
            onChange={(event) => setForm((current) => ({ ...current, studyHours: event.target.value }))}
          />
          <label className="md:col-span-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-700">
            <input type="checkbox" checked={form.workout} onChange={(event) => setForm((current) => ({ ...current, workout: event.target.checked }))} />
            Workout completed
          </label>
          <button className="btn-primary md:col-span-2">Save Daily Entry</button>
        </form>

        <div className="surface p-5">
          <div className="mb-5 flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Current streak</p>
              <h3 className="mt-2 text-4xl font-bold">{analytics.streak} days</h3>
            </div>
          </div>
          <div className="h-72">
            <Bar
              data={{
                labels: analytics.weeklyProgress.map((entry) => formatDate(entry.date, { month: "short", day: "numeric" })),
                datasets: [
                  {
                    label: "Study Hours",
                    data: analytics.weeklyProgress.map((entry) => entry.studyHours || 0),
                    backgroundColor: "#6366f1",
                    borderRadius: 12
                  },
                  {
                    label: "Sleep Hours",
                    data: analytics.weeklyProgress.map((entry) => entry.sleepHours || 0),
                    backgroundColor: "#8b5cf6",
                    borderRadius: 12
                  }
                ]
              }}
              options={{ maintainAspectRatio: false }}
            />
          </div>
        </div>
      </div>

      <div className="surface p-5">
        <h3 className="text-lg font-semibold">Recent Entries</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {entries.map((entry) => (
            <div key={entry._id} className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
              <p className="font-semibold">{formatDate(entry.date)}</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Water: {entry.waterIntake}L</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Sleep: {entry.sleepHours}h</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Study: {entry.studyHours}h</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Workout: {entry.workout ? "Yes" : "No"}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
