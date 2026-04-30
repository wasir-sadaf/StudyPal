import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { formatDate } from "../../utils/date";

export const TaskList = ({ tasks, onToggle, onDelete }) => (
  <div className="space-y-3">
    {tasks.map((task) => (
      <div key={task._id} className="surface flex items-start gap-4 p-4">
        <button className="mt-1 text-brand-600" onClick={() => onToggle(task)}>
          {task.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
        </button>
        <div className="flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className={`font-semibold ${task.completed ? "line-through opacity-60" : ""}`}>{task.title}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{task.description || "No description provided."}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize dark:bg-slate-800">{task.priority}</span>
              <button className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-500" onClick={() => onDelete(task._id)}>
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span>{task.category}</span>
            <span>Due {formatDate(task.dueDate)}</span>
          </div>
        </div>
      </div>
    ))}
  </div>
);
