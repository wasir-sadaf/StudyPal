import { Inbox } from "lucide-react";

export const EmptyState = ({ title, description, action }) => (
  <div className="surface flex min-h-[220px] flex-col items-center justify-center gap-4 p-8 text-center">
    <div className="rounded-2xl bg-brand-50 p-4 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
      <Inbox className="h-8 w-8" />
    </div>
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
    {action}
  </div>
);
