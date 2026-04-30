import { formatDate } from "../../utils/date";

export const TaskSnapshot = ({ tasks }) => (
  <div className="space-y-3">
    {tasks.map((task) => (
      <div key={task._id} className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold">{task.title}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{task.category}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize dark:bg-slate-800">{task.priority}</span>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Due {formatDate(task.dueDate)}</p>
      </div>
    ))}
  </div>
);
