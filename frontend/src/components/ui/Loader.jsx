export const Loader = ({ label = "Loading..." }) => (
  <div className="flex min-h-[180px] items-center justify-center">
    <div className="flex items-center gap-3 rounded-2xl bg-white/70 px-5 py-4 text-sm font-medium text-slate-600 shadow-soft dark:bg-slate-900/70 dark:text-slate-300">
      <span className="h-3 w-3 animate-pulse rounded-full bg-brand-500" />
      {label}
    </div>
  </div>
);
