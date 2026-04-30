import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { TaskForm } from "../components/tasks/TaskForm";
import { TaskList } from "../components/tasks/TaskList";
import { EmptyState } from "../components/ui/EmptyState";
import { Loader } from "../components/ui/Loader";
import { tasksService } from "../services/tasksService";

const initialForm = {
  title: "",
  description: "",
  dueDate: "",
  priority: "medium",
  category: "Study"
};

export const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initialForm);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const params = filter === "all" ? {} : { completed: filter === "completed" };
      const { data } = await tasksService.list(params);
      setTasks(data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const handleCreate = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await tasksService.create(form);
      setForm(initialForm);
      toast.success("Task added.");
      await loadTasks();
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (task) => {
    await tasksService.update(task._id, { ...task, completed: !task.completed });
    await loadTasks();
  };

  const handleDelete = async (id) => {
    await tasksService.remove(id);
    toast.success("Task deleted.");
    await loadTasks();
  };

  return (
    <div className="space-y-6">
      <TaskForm form={form} onChange={(key, value) => setForm((current) => ({ ...current, [key]: value }))} onSubmit={handleCreate} loading={saving} />

      <div className="flex gap-2">
        {["pending", "completed", "all"].map((item) => (
          <button
            key={item}
            className={`btn-secondary capitalize ${filter === item ? "border-brand-500 text-brand-600" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader label="Loading tasks..." />
      ) : tasks.length ? (
        <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
      ) : (
        <EmptyState title="No tasks here yet" description="Create a task to start structuring your study plan." />
      )}
    </div>
  );
};
