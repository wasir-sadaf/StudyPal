export const TaskForm = ({ form, onChange, onSubmit, loading }) => (
  <form onSubmit={onSubmit} className="surface grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-5">
    <input className="input xl:col-span-2" placeholder="Task title" value={form.title} onChange={(event) => onChange("title", event.target.value)} />
    <input className="input" type="date" value={form.dueDate} onChange={(event) => onChange("dueDate", event.target.value)} />
    <select className="input" value={form.priority} onChange={(event) => onChange("priority", event.target.value)}>
      <option value="low">Low priority</option>
      <option value="medium">Medium priority</option>
      <option value="high">High priority</option>
    </select>
    <input className="input" placeholder="Category" value={form.category} onChange={(event) => onChange("category", event.target.value)} />
    <textarea
      className="input md:col-span-2 xl:col-span-4"
      rows="3"
      placeholder="Description"
      value={form.description}
      onChange={(event) => onChange("description", event.target.value)}
    />
    <button className="btn-primary h-fit xl:self-end" disabled={loading}>
      {loading ? "Saving..." : "Add Task"}
    </button>
  </form>
);
