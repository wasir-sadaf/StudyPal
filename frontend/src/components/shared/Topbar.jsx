import { LogOut, Menu, Search } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useAuth } from "../../context/AuthContext";

export const Topbar = ({ onMenuClick, title, subtitle }) => {
  const { user, logout } = useAuth();

  return (
    <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-3">
        <button className="btn-secondary p-3 md:hidden" onClick={onMenuClick}>
          <Menu className="h-4 w-4" />
        </button>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-400 shadow-soft dark:border-slate-700 dark:bg-slate-900 lg:flex">
          <Search className="h-4 w-4" />
          Search your workspace
        </div>
        <ThemeToggle />
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-100 text-sm font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
            {user?.name?.slice(0, 1) || "S"}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">{user?.name || "Student"}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
          <button className="btn-secondary p-2" onClick={logout}>
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
