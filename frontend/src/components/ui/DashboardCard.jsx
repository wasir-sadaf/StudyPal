export const DashboardCard = ({ title, action, children, className = "" }) => (
  <section className={`surface p-5 ${className}`}>
    <div className="mb-4 flex items-start justify-between gap-4">
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{title}</h3>
      {action}
    </div>
    {children}
  </section>
);
