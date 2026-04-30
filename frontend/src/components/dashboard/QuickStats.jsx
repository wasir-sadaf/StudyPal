export const QuickStats = ({ items }) => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {items.map((item) => (
      <div key={item.label} className="stat-card">
        <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <div>
            <p className="text-3xl font-bold">{item.value}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.caption}</p>
          </div>
          <div className="rounded-2xl bg-brand-50 p-3 text-brand-600 dark:bg-brand-950 dark:text-brand-300">{item.icon}</div>
        </div>
      </div>
    ))}
  </div>
);
