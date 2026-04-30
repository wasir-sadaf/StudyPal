import { DashboardCard } from "./DashboardCard";

export const ChartCard = ({ title, subtitle, children }) => (
  <DashboardCard title={title}>
    {subtitle ? <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p> : null}
    <div className="h-72">{children}</div>
  </DashboardCard>
);
