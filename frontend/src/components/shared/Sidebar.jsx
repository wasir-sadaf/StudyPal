import { BrainCircuit, CalendarDays, ChartColumn, CheckSquare, LayoutDashboard, NotebookPen, Wallet } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/notes", label: "Notes", icon: NotebookPen },
  { to: "/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/finance", label: "Finance", icon: Wallet },
  { to: "/habits", label: "Habits", icon: ChartColumn },
  { to: "/assistant", label: "AI Assistant", icon: BrainCircuit }
];

export const Sidebar = ({ open, onClose }) => (
  <>
    <div
      className={`fixed inset-0 z-30 bg-slate-950/40 transition md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      onClick={onClose}
    />
    <aside
      className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col border-r border-white/50 bg-slate-950 px-5 py-6 text-white transition md:static md:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-accent-600 p-5 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">StudyPal</p>
        <h1 className="mt-3 text-2xl font-bold">Student OS for deep work</h1>
        <p className="mt-2 text-sm text-white/80">Tasks, notes, schedules, habits, and AI support in one calm workspace.</p>
      </div>

      <nav className="mt-8 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
        <p className="font-semibold text-white">Focus Ritual</p>
        <p className="mt-1">Pick one academic priority before lunch, one admin task after.</p>
      </div>
    </aside>
  </>
);
