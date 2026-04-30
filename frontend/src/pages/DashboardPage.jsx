import { useEffect, useState } from "react";
import { BookOpenCheck, CheckCircle2, PiggyBank, TimerReset } from "lucide-react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import "../utils/charts";
import { DashboardCard } from "../components/ui/DashboardCard";
import { ChartCard } from "../components/ui/ChartCard";
import { Loader } from "../components/ui/Loader";
import { QuickStats } from "../components/dashboard/QuickStats";
import { TaskSnapshot } from "../components/dashboard/TaskSnapshot";
import { RecentNotes } from "../components/dashboard/RecentNotes";
import { tasksService } from "../services/tasksService";
import { notesService } from "../services/notesService";
import { calendarService } from "../services/calendarService";
import { financeService } from "../services/financeService";
import { habitService } from "../services/habitService";
import { aiService } from "../services/aiService";
import { formatDate, isToday } from "../utils/date";

export const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      try {
        const [tasksRes, notesRes, eventsRes, financeRes, habitRes, suggestionRes] = await Promise.all([
          tasksService.list(),
          notesService.list(),
          calendarService.list(),
          financeService.analytics(),
          habitService.analytics(),
          aiService.suggestions()
        ]);

        setDashboard({
          tasks: tasksRes.data.data,
          notes: notesRes.data.data,
          events: eventsRes.data.data,
          finance: financeRes.data.data,
          habits: habitRes.data.data,
          suggestions: suggestionRes.data.data.suggestions
        });
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <Loader label="Loading your dashboard..." />;
  }

  const todayTasks = dashboard.tasks.filter((task) => !task.completed && isToday(task.dueDate));
  const upcomingTasks = dashboard.tasks.filter((task) => !task.completed).slice(0, 4);
  const recentNotes = dashboard.notes.slice(0, 3);
  const upcomingEvents = dashboard.events.slice(0, 4);
  const weeklyHabits = dashboard.habits.weeklyProgress || [];

  const stats = [
    {
      label: "Open Tasks",
      value: dashboard.tasks.filter((task) => !task.completed).length,
      caption: "active commitments",
      icon: <CheckCircle2 className="h-5 w-5" />
    },
    {
      label: "Study Hours",
      value: `${weeklyHabits.reduce((sum, entry) => sum + (entry.studyHours || 0), 0).toFixed(1)}h`,
      caption: "last 7 days",
      icon: <BookOpenCheck className="h-5 w-5" />
    },
    {
      label: "Budget Left",
      value: `$${dashboard.finance.savings.toFixed(0)}`,
      caption: "this cycle",
      icon: <PiggyBank className="h-5 w-5" />
    },
    {
      label: "Habit Streak",
      value: dashboard.habits.streak,
      caption: "days in motion",
      icon: <TimerReset className="h-5 w-5" />
    }
  ];

  return (
    <div className="space-y-6">
      <QuickStats items={stats} />

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <ChartCard title="Study Hours" subtitle="Daily focus blocks across the last week">
          <Line
            data={{
              labels: weeklyHabits.map((entry) => formatDate(entry.date, { month: "short", day: "numeric" })),
              datasets: [
                {
                  label: "Study hours",
                  data: weeklyHabits.map((entry) => entry.studyHours || 0),
                  borderColor: "#4f46e5",
                  backgroundColor: "rgba(79, 70, 229, 0.18)",
                  fill: true,
                  tension: 0.35
                }
              ]
            }}
            options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }}
          />
        </ChartCard>

        <DashboardCard title="Finance Summary">
          <div className="h-72">
            <Doughnut
              data={{
                labels: ["Spent", "Remaining"],
                datasets: [
                  {
                    data: [dashboard.finance.totalSpend, Math.max(dashboard.finance.budget - dashboard.finance.totalSpend, 0)],
                    backgroundColor: ["#8b5cf6", "#c7d2fe"],
                    borderWidth: 0
                  }
                ]
              }}
              options={{ maintainAspectRatio: false, cutout: "72%", plugins: { legend: { position: "bottom" } } }}
            />
          </div>
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <DashboardCard title="Today Tasks" className="xl:col-span-1">
          {todayTasks.length ? <TaskSnapshot tasks={todayTasks} /> : <p className="text-sm text-slate-500 dark:text-slate-400">No tasks due today.</p>}
        </DashboardCard>
        <DashboardCard title="Upcoming Deadlines">
          {upcomingTasks.length ? <TaskSnapshot tasks={upcomingTasks} /> : <p className="text-sm text-slate-500 dark:text-slate-400">Your queue is clear.</p>}
        </DashboardCard>
        <DashboardCard title="Calendar Preview">
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event._id} className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
                <p className="font-semibold">{event.title}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {event.category} on {formatDate(event.date)}
                </p>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <DashboardCard title="Recent Notes">
          {recentNotes.length ? <RecentNotes notes={recentNotes} /> : <p className="text-sm text-slate-500 dark:text-slate-400">Create your first note to see it here.</p>}
        </DashboardCard>
        <div className="space-y-6">
          <DashboardCard title="AI Productivity Suggestions">
            <div className="space-y-3">
              {dashboard.suggestions.map((suggestion) => (
                <div key={suggestion} className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 dark:bg-slate-800">
                  {suggestion}
                </div>
              ))}
            </div>
          </DashboardCard>
          <ChartCard title="Monthly Spend" subtitle="Expense totals by month">
            <Bar
              data={{
                labels: dashboard.finance.monthlySpend.map((entry) => entry.label),
                datasets: [
                  {
                    label: "Spend",
                    data: dashboard.finance.monthlySpend.map((entry) => entry.value),
                    backgroundColor: "#6366f1",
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
  );
};
